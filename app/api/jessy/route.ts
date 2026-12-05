import Anthropic from "@anthropic-ai/sdk";
import { JESSY_SYSTEM } from "@/lib/jessy";

// Jessy-chat: streamt het antwoord van Claude als platte tekst terug.
// De API-sleutel staat alleen op de server (ANTHROPIC_API_KEY in .env.local / Vercel).

export const runtime = "nodejs";

const client = new Anthropic();

const MAX_MESSAGES = 20; // laatste 10 vragen + antwoorden
const MAX_CHARS = 1000; // per bericht
const RATE_LIMIT = 20; // vragen per IP ...
const RATE_WINDOW_MS = 10 * 60 * 1000; // ... per 10 minuten

// Eenvoudige rate limit in het geheugen. Op Vercel geldt dit per serverinstantie;
// voor strengere limieten later een gedeelde opslag gebruiken.
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT;
}

type ChatMessage = { role: "user" | "assistant"; content: string };

function validate(body: unknown): ChatMessage[] | null {
  if (!body || typeof body !== "object" || !Array.isArray((body as { messages?: unknown }).messages)) return null;
  const raw = (body as { messages: unknown[] }).messages.slice(-MAX_MESSAGES);
  const out: ChatMessage[] = [];
  for (const m of raw) {
    if (!m || typeof m !== "object") return null;
    const { role, content } = m as { role?: unknown; content?: unknown };
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    const text = content.trim().slice(0, MAX_CHARS);
    if (!text) continue;
    out.push({ role, content: text });
  }
  // Moet met een gebruiker beginnen en eindigen
  while (out.length && out[0].role !== "user") out.shift();
  if (!out.length || out[out.length - 1].role !== "user") return null;
  return out;
}

const FALLBACK_TEXT =
  "Daar kan ik je helaas niet mee helpen. Heb je een vraag over Codeclan, onze diensten of vacatures? Dan help ik je graag. Je kunt ook mailen naar info@codeclan.nl.";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "onbekend";
  if (rateLimited(ip)) {
    return new Response("Je hebt veel vragen gesteld. Probeer het over een paar minuten opnieuw, of mail naar info@codeclan.nl.", {
      status: 429,
    });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return new Response("Ongeldig verzoek.", { status: 400 });
  }
  const messages = validate(body);
  if (!messages) return new Response("Ongeldig verzoek.", { status: 400 });

  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let sentText = false;
      try {
        const s = client.messages.stream({
          // Haiku 5.5: snel en voordelig, ruim voldoende voor vragen over de site
          model: "claude-haiku-5-5",
          max_tokens: 2000,
          // Chat: lage effort houdt antwoorden snel en goedkoop
          output_config: { effort: "low" },
          // Vaste systeemprompt cachen: scheelt kosten bij elke volgende vraag
          system: [{ type: "text", text: JESSY_SYSTEM, cache_control: { type: "ephemeral" } }],
          messages,
        });

        for await (const event of s) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            sentText = true;
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }

        const final = await s.finalMessage();
        if (final.stop_reason === "refusal" && !sentText) {
          controller.enqueue(encoder.encode(FALLBACK_TEXT));
        } else if (final.stop_reason === "max_tokens") {
          controller.enqueue(encoder.encode("…"));
        }
      } catch (err) {
        if (err instanceof Anthropic.RateLimitError) {
          console.error("Jessy: rate limit bij Anthropic", err.message);
        } else if (err instanceof Anthropic.AuthenticationError) {
          console.error("Jessy: ongeldige of ontbrekende ANTHROPIC_API_KEY");
        } else if (err instanceof Anthropic.APIError) {
          console.error(`Jessy: API-fout ${err.status}`, err.message);
        } else {
          console.error("Jessy: onbekende fout", err);
        }
        controller.enqueue(
          encoder.encode(
            sentText
              ? "\n\n(De verbinding viel even weg. Probeer het nog eens.)"
              : "Sorry, ik ben even niet bereikbaar. Probeer het later opnieuw of mail naar info@codeclan.nl."
          )
        );
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}

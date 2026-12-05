"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, Send } from "lucide-react";
import JessyRobot from "./JessyRobot";

type Msg = { from: "bot" | "user"; text: string };

const quick = ["Ik zoek een developer", "Wat is Team as a Service?", "Kunnen jullie software bouwen?", "Welke vacatures hebben jullie?"];

/** Zet [tekst](/pad) en **vet** uit Jessy's antwoord om in veilige elementen (geen HTML-injectie). */
function renderText(text: string) {
  const parts: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[1]) {
      const href = m[2];
      const safe = href.startsWith("/") || href.startsWith("https://") || href.startsWith("mailto:");
      parts.push(
        safe ? (
          <a key={m.index} href={href} className="font-medium text-orange underline underline-offset-2 hover:text-orange-2">
            {m[1]}
          </a>
        ) : (
          m[1]
        )
      );
    } else if (m[3]) {
      parts.push(<strong key={m.index}>{m[3]}</strong>);
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "bot", text: "Hoi! Ik ben Jessy, de robot van Codeclan. Waar kan ik je mee helpen?" },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [hello, setHello] = useState(false);
  const [hover, setHover] = useState(false);

  // Andere onderdelen (zoals de contactpagina) kunnen de chat openen
  useEffect(() => {
    const onOpen = () => {
      setHello(false);
      setOpen(true);
    };
    window.addEventListener("jessy:open", onOpen);
    return () => window.removeEventListener("jessy:open", onOpen);
  }, []);

  // Na een paar seconden zegt Jessy één keer gedag
  useEffect(() => {
    const t = setTimeout(() => setHello(true), 4000);
    const t2 = setTimeout(() => setHello(false), 12000);
    return () => {
      clearTimeout(t);
      clearTimeout(t2);
    };
  }, []);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  const busy = useRef(false);

  const send = async (text: string) => {
    if (!text.trim() || busy.current) return;
    busy.current = true;
    const history = [...msgs, { from: "user" as const, text: text.trim() }];
    setMsgs(history);
    setInput("");
    setTyping(true);

    try {
      // De openingsgroet sturen we niet mee: het gesprek moet met de bezoeker beginnen.
      const res = await fetch("/api/jessy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history.slice(1).map((m) => ({ role: m.from === "user" ? "user" : "assistant", content: m.text })),
        }),
      });
      if (!res.ok || !res.body) {
        const msg = res.status === 429 ? await res.text() : "Sorry, ik ben even niet bereikbaar. Probeer het later opnieuw of mail naar info@codeclan.nl.";
        setTyping(false);
        setMsgs((m) => [...m, { from: "bot", text: msg }]);
        return;
      }
      // Antwoord woord voor woord tonen terwijl het binnenkomt
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      let started = false;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        if (!started) {
          started = true;
          setTyping(false);
          setMsgs((m) => [...m, { from: "bot", text: acc }]);
        } else {
          setMsgs((m) => [...m.slice(0, -1), { from: "bot", text: acc }]);
        }
      }
      if (!started) {
        setTyping(false);
        setMsgs((m) => [...m, { from: "bot", text: "Sorry, daar ging iets mis. Probeer het nog eens." }]);
      }
    } catch {
      setTyping(false);
      setMsgs((m) => [...m, { from: "bot", text: "Sorry, ik ben even niet bereikbaar. Probeer het later opnieuw." }]);
    } finally {
      busy.current = false;
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[60]" data-lenis-prevent>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="mb-4 flex h-[520px] max-h-[75vh] w-[calc(100vw-2.5rem)] max-w-sm origin-bottom-right flex-col overflow-hidden rounded-3xl border border-line bg-deep/95 shadow-2xl shadow-black/50 backdrop-blur-xl"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-ink/70">
                  <JessyRobot size={32} />
                </span>
                <div>
                  <p className="text-sm font-semibold">Jessy</p>
                  <p className="flex items-center gap-1.5 text-xs text-muted">
                    <span className="h-1.5 w-1.5 rounded-full bg-teal" /> AI-assistent van Codeclan
                  </p>
                </div>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Chat sluiten" className="rounded-full p-1.5 hover:bg-line">
                <X size={18} />
              </button>
            </div>

            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto p-5">
              {msgs.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    m.from === "bot" ? "bg-ink/70 text-text" : "ml-auto bg-orange text-ink"
                  }`}
                >
                  <span className="whitespace-pre-wrap">{m.from === "bot" ? renderText(m.text) : m.text}</span>
                </motion.div>
              ))}
              {msgs.length === 1 && (
                <p className="px-1 text-[11px] leading-snug text-muted">
                  Jessy is een AI-assistent en kan fouten maken. Deel geen persoonlijke of vertrouwelijke gegevens in de chat.
                </p>
              )}
              {typing && (
                <div className="flex w-16 gap-1 rounded-2xl bg-ink/70 px-4 py-3">
                  {[0, 1, 2].map((d) => (
                    <motion.span
                      key={d}
                      className="h-1.5 w-1.5 rounded-full bg-muted"
                      animate={{ y: [0, -4, 0] }}
                      transition={{ repeat: Infinity, duration: 0.8, delay: d * 0.15 }}
                    />
                  ))}
                </div>
              )}
              {msgs.length === 1 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {quick.map((q) => (
                    <button
                      key={q}
                      onClick={() => send(q)}
                      className="rounded-full border border-line px-3 py-1.5 text-xs text-text/80 transition-colors hover:border-orange hover:text-orange"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-line p-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Stel je vraag…"
                maxLength={1000}
                className="flex-1 rounded-full bg-ink/60 px-4 py-2.5 text-sm outline-none focus:ring-1 focus:ring-orange"
              />
              <button type="submit" aria-label="Verstuur" className="grid h-10 w-10 place-items-center rounded-full bg-orange text-ink">
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {hello && !open && (
          <motion.button
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8 }}
            onClick={() => {
              setHello(false);
              setOpen(true);
            }}
            className="mb-3 ml-auto block rounded-2xl rounded-br-sm border border-line bg-deep/95 px-4 py-2.5 text-left text-sm shadow-xl backdrop-blur"
          >
            Hoi, ik ben <span className="font-semibold text-orange">Jessy</span>. Kan ik helpen?
          </motion.button>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => {
          setHello(false);
          setOpen((o) => !o);
        }}
        onHoverStart={() => setHover(true)}
        onHoverEnd={() => setHover(false)}
        animate={{ y: [0, -4, 0] }}
        transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut" }}
        aria-label={open ? "Chat met Jessy sluiten" : "Chat met Jessy openen"}
        className="relative ml-auto grid h-16 w-16 place-items-center rounded-full border border-line bg-deep/90 shadow-xl shadow-black/40 backdrop-blur transition-colors hover:border-orange/50"
      >
        {open ? <X className="text-text" /> : <JessyRobot size={50} wave={hover} />}
      </motion.button>
    </div>
  );
}

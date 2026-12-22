import "server-only";

/** Haalt een tekstveld op, ingekort zodat niemand de CRM vol kan schrijven */
export const veld = (form: FormData, key: string, max = 2000) =>
  String(form.get(key) ?? "")
    .trim()
    .slice(0, max);

export const geldigeEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

// Eenvoudige rem tegen spam: per adres hooguit 5 formulieren per 10 minuten (per server-instantie)
const hits = new Map<string, number[]>();
export function teVaak(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "onbekend";
  const nu = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => nu - t < 10 * 60_000);
  recent.push(nu);
  hits.set(ip, recent);
  return recent.length > 5;
}

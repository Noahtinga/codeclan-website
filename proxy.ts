import { NextResponse, type NextRequest } from "next/server";

/**
 * Zolang de site niet live is:
 * - krijgt elke pagina een noindex-header, zodat zoekmachines hem overslaan;
 * - vraagt de site om een wachtwoord als PREVIEW_PASSWORD is ingesteld (in Vercel).
 *   De gebruikersnaam maakt niet uit.
 */
export function proxy(request: NextRequest) {
  if (process.env.NEXT_PUBLIC_SITE_LIVE === "true") {
    // Live: het vercel.app-adres doorsturen naar codeclan.nl, zodat Google geen dubbele site ziet
    const host = request.headers.get("host") ?? "";
    // en www.codeclan.nl naar codeclan.nl: één adres voor Google
    if (host.endsWith(".vercel.app") || host.startsWith("www.")) {
      const site = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://codeclan.nl").replace(/\/$/, "");
      return NextResponse.redirect(`${site}${request.nextUrl.pathname}${request.nextUrl.search}`, 308);
    }
    return NextResponse.next();
  }

  const password = process.env.PREVIEW_PASSWORD;
  if (password) {
    const auth = request.headers.get("authorization") ?? "";
    const [scheme, encoded] = auth.split(" ");
    let given = "";
    try {
      given = scheme === "Basic" && encoded ? atob(encoded).split(":").slice(1).join(":") : "";
    } catch {}
    if (given !== password) {
      return new NextResponse("Deze preview van codeclan.nl is beveiligd.", {
        status: 401,
        headers: {
          "WWW-Authenticate": 'Basic realm="Codeclan preview", charset="UTF-8"',
          "X-Robots-Tag": "noindex, nofollow",
        },
      });
    }
  }

  const res = NextResponse.next();
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}

export const config = {
  // niet voor de interne bestanden van Next.js
  matcher: ["/((?!_next/static|_next/image).*)"],
};

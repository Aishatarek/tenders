import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE, LOCALE_COOKIE_MAX_AGE, resolveLocaleRoute } from "@/i18n/routing";

export function proxy(request: NextRequest) {
  const route = resolveLocaleRoute(
    request.nextUrl.pathname,
    request.cookies.get(LOCALE_COOKIE)?.value,
  );
  const url = request.nextUrl.clone();
  url.pathname = route.pathname;

  if (route.type === "rewrite") return NextResponse.rewrite(url);

  const response = NextResponse.redirect(url);
  response.cookies.set(LOCALE_COOKIE, route.locale, {
    path: "/",
    maxAge: LOCALE_COOKIE_MAX_AGE,
    sameSite: "lax",
    secure: request.nextUrl.protocol === "https:",
  });
  return response;
}

export const config = {
  // Pages only: not the API, Next internals, or files such as favicon.ico.
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};

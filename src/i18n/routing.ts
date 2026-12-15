import { DEFAULT_LOCALE, isLocale, type Locale } from "@/i18n/config";

export const LOCALE_COOKIE = "locale";
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export type LocaleRoute =
  | { type: "redirect"; pathname: string; locale: Locale }
  | { type: "rewrite"; pathname: string; locale: Locale };

export function resolveLocaleRoute(pathname: string, cookieValue: string | undefined): LocaleRoute {
  const [, firstSegment = "", ...rest] = pathname.split("/");
  if (isLocale(firstSegment)) {
    // Collapse repeated slashes so `/en//example.com` can never become a protocol-relative URL.
    const cleanPath = `/${rest.join("/")}`.replace(/[\\/]+/g, "/");
    return { type: "redirect", pathname: cleanPath, locale: firstSegment };
  }
  const locale = isLocale(cookieValue) ? cookieValue : DEFAULT_LOCALE;
  return { type: "rewrite", pathname: `/${locale}${pathname === "/" ? "" : pathname}`, locale };
}

export function serializeLocaleCookie(locale: Locale): string {
  const secure = typeof location !== "undefined" && location.protocol === "https:" ? "; Secure" : "";
  return `${LOCALE_COOKIE}=${locale}; Path=/; Max-Age=${LOCALE_COOKIE_MAX_AGE}; SameSite=Lax${secure}`;
}

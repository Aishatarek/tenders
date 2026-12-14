import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import { DEFAULT_LOCALE, LOCALE_DIRECTION } from "@/i18n/config";
import { AppShell } from "@/components/layout/app-shell";
import { StoreProvider } from "@/store/store-provider";
import "@/app/globals.css";

// One family covers both Arabic and Latin glyphs, so the two languages
// share a consistent typographic voice.
const plexSansArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-plex",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "مستكشف المناقصات | Tender Explorer",
  description: "ابحث في المنافسات الحكومية وتابعها — Search and track public tenders.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  // Server HTML is always the default locale; the locale slice syncs
  // `lang` and `dir` with the user's saved choice after hydration.
  return (
    <html
      lang={DEFAULT_LOCALE}
      dir={LOCALE_DIRECTION[DEFAULT_LOCALE]}
      className={`${plexSansArabic.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <StoreProvider>
          <AppShell>{children}</AppShell>
        </StoreProvider>
      </body>
    </html>
  );
}

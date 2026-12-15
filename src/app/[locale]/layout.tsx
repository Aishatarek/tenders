import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import { AppShell } from "@/components/layout/app-shell";
import { LocaleProvider } from "@/features/locale";
import { LOCALES } from "@/i18n/config";
import { getTranslator } from "@/i18n/server";
import { SITE_URL } from "@/lib/site";
import { StoreProvider } from "@/store/store-provider";
import "@/app/globals.css";

const plexSansArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-plex",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getTranslator();
  return {
    metadataBase: SITE_URL ? new URL(SITE_URL) : undefined,
    title: { default: t("meta.title"), template: `%s | ${t("meta.title")}` },
    description: t("meta.description"),
    openGraph: {
      type: "website",
      siteName: t("meta.title"),
      title: t("meta.title"),
      description: t("meta.description"),
      locale: locale === "ar" ? "ar_SA" : "en_US",
    },
    twitter: { card: "summary", title: t("meta.title"), description: t("meta.description") },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: LayoutProps<"/[locale]">) {
  const { locale, dir } = await getTranslator();

  return (
    <html lang={locale} dir={dir} className={`${plexSansArabic.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <LocaleProvider locale={locale}>
          <StoreProvider>
            <AppShell>{children}</AppShell>
          </StoreProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}

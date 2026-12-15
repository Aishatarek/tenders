"use client";

import { useEffect } from "react";
import { translate } from "@/i18n/translate";
import "@/app/globals.css";

export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="ar" dir="rtl">
      <body className="flex min-h-dvh items-center justify-center p-6">
        <title>{`${translate("ar", "errorPage.title")} | ${translate("en", "errorPage.title")}`}</title>
        <main className="max-w-md rounded-xl bg-white p-8 text-center shadow-card">
          <h1 className="text-xl font-bold">{translate("ar", "errorPage.title")}</h1>
          <p lang="en" dir="ltr" className="mt-1 text-muted">
            {translate("en", "errorPage.title")}
          </p>
          <button
            type="button"
            onClick={retry}
            className="mt-6 inline-flex min-h-11 items-center justify-center rounded-lg bg-brand px-5 text-sm font-semibold text-white hover:bg-brand-dark"
          >
            {translate("ar", "states.error.retry")} · <span lang="en">{translate("en", "states.error.retry")}</span>
          </button>
        </main>
      </body>
    </html>
  );
}

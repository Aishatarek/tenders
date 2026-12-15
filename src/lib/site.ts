const configured = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");

export const SITE_URL =
  configured ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

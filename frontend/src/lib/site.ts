/** Canonical site origin, no trailing slash. Set NEXT_PUBLIC_SITE_URL at build time to change it
 *  (the deploy workflow sets it explicitly). */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://dustinalandzes.github.io").replace(/\/$/, "");

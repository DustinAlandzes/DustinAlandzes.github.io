/** Site origin, no trailing slash. Set NEXT_PUBLIC_SITE_URL at build time to change it
 *  (the deploy workflow sets it explicitly). */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://dustinalandzes.github.io").replace(/\/$/, "");

export const EMAIL = "dustin@alandzes.com";
export const LINKEDIN = "https://linkedin.com/in/dustinalandzes";
export const GITHUB = "https://github.com/DustinAlandzes";

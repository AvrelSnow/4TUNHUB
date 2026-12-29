/**
 * Where the pictures and 3D models are served from.
 *
 * NEXT_PUBLIC_ASSETS_URL unset: from this site, as always. Set, for example
 * to "https://files.4tunhub.com": from the copy that scripts/assets-site.mjs
 * builds on Cloudflare Pages, whose downloads are free. It is written into
 * the pages when they are built, so a change needs a new deploy.
 *
 * Films stay on this site: Cloudflare Pages ignores the partial requests
 * that Safari needs to play a video. So do the logos in the root of public/.
 *
 * No import belongs in this file: `next.config.ts` and the browser read it.
 */
export const ASSETS_URL = process.env.NEXT_PUBLIC_ASSETS_URL?.trim() ?? "";

/** `/images/…` or `/3d/…`, as a path in public/. */
export const asset = (path: string) => ASSETS_URL + path;

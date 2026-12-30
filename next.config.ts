import type { NextConfig } from "next";
import withBundleAnalyzer from "@next/bundle-analyzer";
import { analyticsConfig } from "./src/lib/analytics";
import { ASSETS_URL } from "./src/lib/assets";
import { BOT_CHECK_ORIGIN, SITE_KEY } from "./src/lib/bot-check";

const isProd = process.env.NODE_ENV === "production";

/** `ANALYZE=true npm run build` opens an interactive bundle treemap. */
const bundleAnalyzer = withBundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

/**
 * Security headers — applied to every route.
 * The CSP is production-only because Next dev mode needs eval/inline for HMR.
 * script-src keeps 'unsafe-inline' on purpose: nonces would make every page
 * dynamically rendered, and the experimental SRI mode does not cover the
 * inline scripts Next and the theme resolver emit. SECURITY.md has the
 * trade-off and what would change it.
 *
 * Two third-party scripts are allowed, and only when the host has configured
 * them: analytics (src/lib/analytics.ts) and the forms' bot check
 * (src/lib/bot-check.ts). Otherwise the policy below stays first-party.
 */
const analytics = analyticsConfig();
const botCheck = SITE_KEY ? ` ${BOT_CHECK_ORIGIN}` : "";
const analyticsOrigin = analytics ? ` ${analytics.origin}` : "";
// Where the script posts its hits; for some providers not where it loads from.
const analyticsEndpoint = analytics ? ` ${analytics.endpoint}` : "";

// Pictures and 3D models, when they are served from their own address. A
// mistyped address would break every picture, so it stops the build instead.
if (ASSETS_URL && (!URL.canParse(ASSETS_URL) || new URL(ASSETS_URL).origin !== ASSETS_URL)) {
  throw new Error(`NEXT_PUBLIC_ASSETS_URL must look like https://files.example.com, not "${ASSETS_URL}"`);
}
const assetsOrigin = ASSETS_URL ? ` ${ASSETS_URL}` : "";

/**
 * `wasm` adds 'wasm-unsafe-eval' for the 3D pages alone: the model's
 * decompressor is WebAssembly. It does not allow eval of JavaScript.
 */
const securityHeaders = (wasm = false) => [
  // Never let browsers guess MIME types.
  { key: "X-Content-Type-Options", value: "nosniff" },
  // The site must never be framed (clickjacking).
  { key: "X-Frame-Options", value: "DENY" },
  // Send only the origin cross-site; full URL same-origin.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // We use none of these browser capabilities — say so explicitly.
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  // Force HTTPS for 2 years once live (ignored over plain HTTP in dev).
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  ...(isProd
    ? [
        {
          key: "Content-Security-Policy",
          value: [
            "default-src 'self'",
            `script-src 'self' 'unsafe-inline'${wasm ? " 'wasm-unsafe-eval'" : ""}${analyticsOrigin}${botCheck}`,
            "style-src 'self' 'unsafe-inline'",
            `img-src 'self' data:${assetsOrigin}`,
            "font-src 'self'",
            `connect-src 'self'${analyticsEndpoint}${assetsOrigin}`,
            // The LS-DYNA library's player, loaded only when someone presses
            // play (src/components/VideoPlayer.tsx), from YouTube's
            // no-cookie domain.
            `frame-src https://www.youtube-nocookie.com${botCheck}`,
            "frame-ancestors 'none'",
            "base-uri 'self'",
            "form-action 'self'",
            "object-src 'none'",
            "upgrade-insecure-requests",
          ].join("; "),
        },
      ]
    : []),
];

const nextConfig: NextConfig = {
  poweredByHeader: false, // don't advertise the framework
  // The library moved from /academy/ls-dyna to /academy/youtube when it
  // stopped being only about LS-DYNA. Links already shared (video
  // descriptions, posts) keep working, with or without a language prefix.
  async redirects() {
    return [
      // Project pages left the founder section on 2026-12-14.
      { source: "/about/founder/projects/:path*", destination: "/projects/:path*", permanent: true },
      { source: "/:locale(en|fr)/about/founder/projects/:path*", destination: "/:locale/projects/:path*", permanent: true },
      { source: "/academy/ls-dyna", destination: "/academy/youtube", permanent: true },
      { source: "/academy/ls-dyna/:path*", destination: "/academy/youtube/:path*", permanent: true },
      { source: "/:locale(en|fr)/academy/ls-dyna", destination: "/:locale/academy/youtube", permanent: true },
      { source: "/:locale(en|fr)/academy/ls-dyna/:path*", destination: "/:locale/academy/youtube/:path*", permanent: true },
      // Closed on 2026-12-30: the railway page (its short mention is on the
      // founder's page) and the CVs, until new ones are ready.
      { source: "/about/founder/camrail", destination: "/about/founder", permanent: false },
      { source: "/:locale(en|fr)/about/founder/camrail", destination: "/:locale/about/founder", permanent: false },
      { source: "/resume/:file*", destination: "/about/founder", permanent: false },
      // Cohort 0 left the site on 2026-12-16. Temporary, so the address can be
      // used again if a new bootcamp opens.
      { source: "/academy/cohort-0/:path*", destination: "/academy", permanent: false },
      { source: "/:locale(en|fr)/academy/cohort-0/:path*", destination: "/:locale/academy", permanent: false },
      // The catalog replaced the hidden store page on 2026-12-16.
      { source: "/store", destination: "/catalog", permanent: true },
      { source: "/:locale(en|fr)/store", destination: "/:locale/catalog", permanent: true },
      // The library (once the Engineer's Shelf) and the free places are out of
      // the Academy since 2026-12-28. Temporary: an ebook page will open later.
      { source: "/academy/:page(shelf|library|free-resources)", destination: "/academy", permanent: false },
      { source: "/:locale(en|fr)/academy/:page(shelf|library|free-resources)", destination: "/:locale/academy", permanent: false },
    ];
  },
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders() },
      { source: "/:locale/projects/:slug/3d", headers: securityHeaders(true) },
    ];
  },
};

export default process.env.ANALYZE === "true"
  ? bundleAnalyzer(nextConfig)
  : nextConfig;

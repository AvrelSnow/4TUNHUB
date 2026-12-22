"use client";

import { useSyncExternalStore } from "react";

type Phone = "ios" | "android" | "none";

const never = () => () => {};
const server = (): Phone => "none";
function phone(): Phone {
  if (document.createElement("a").relList?.supports?.("ar")) return "ios";
  return /android/i.test(navigator.userAgent) ? "android" : "none";
}

/**
 * "See it in your room". iPhone opens the USDZ in Quick Look and Android the
 * GLB in Scene Viewer, both at real size. A computer has no camera to point,
 * so there the same button leads to the QR code (`fallback`).
 */
export function ArLink({
  glb,
  usdz,
  title,
  fallback,
  className,
  children,
}: {
  glb: string;
  usdz: string;
  title: string;
  fallback: string;
  className?: string;
  children: React.ReactNode;
}) {
  const on = useSyncExternalStore(never, phone, server);

  if (on === "ios") {
    return (
      <a rel="ar" href={usdz} className={className}>
        {/* Quick Look asks for an image as the link's first child. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" width={1} height={1} src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=" className="-mr-2" />
        {children}
      </a>
    );
  }
  const href =
    on === "android"
      ? `intent://arvr.google.com/scene-viewer/1.0?file=${encodeURIComponent(new URL(glb, location.href).href)}&mode=ar_preferred&title=${encodeURIComponent(title)}#Intent;scheme=https;package=com.google.android.googlequicksearchbox;action=android.intent.action.VIEW;S.browser_fallback_url=${encodeURIComponent(new URL(fallback, location.href).href)};end;`
      : fallback;
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

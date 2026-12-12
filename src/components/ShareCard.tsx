"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { useProgress } from "@/lib/path-progress";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

/**
 * At the end of a unit: a picture to share, made on this device. The server
 * drew it (lib/share-card.ts); this writes the name in and makes the PNG.
 * The name is not saved and not sent. Shown only once every step of the
 * unit is done.
 */
export function ShareCard({
  steps,
  svg,
  slot,
  file,
  t,
}: {
  steps: string[];
  svg: string;
  /** What to replace with the name. */
  slot: string;
  file: string;
  t: Dictionary["path"]["share"];
}) {
  const { seen } = useProgress();
  const [name, setName] = useState("");
  const [failed, setFailed] = useState(false);
  if (!steps.every((id) => seen[id])) return null;

  const safe = name.trim().replace(/[&<>]/g, (c) => `&#${c.charCodeAt(0)};`);
  const src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.replace(slot, () => safe))}`;
  const empty = new File([], file, { type: "image/png" });
  const canShare = navigator.canShare?.({ files: [empty] }) ?? false;

  const make = async (share: boolean) => {
    setFailed(false);
    try {
      const img = new Image();
      img.src = src;
      await img.decode();
      const canvas = document.createElement("canvas");
      canvas.width = 1080;
      canvas.height = 1350;
      canvas.getContext("2d")!.drawImage(img, 0, 0, 1080, 1350);
      const blob = await new Promise<Blob>((ok, no) => canvas.toBlob((b) => (b ? ok(b) : no()), "image/png"));
      if (share) return await navigator.share({ files: [new File([blob], file, { type: "image/png" })] });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = file;
      a.click();
      // Some phones start the download after this tick.
      setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
    } catch (e) {
      // Closing the share sheet is a choice, not a failure.
      if ((e as Error | undefined)?.name !== "AbortError") setFailed(true);
    }
  };

  return (
    <section aria-labelledby="share-card" className="share-card mt-10 grid items-center gap-6 rounded-3xl bg-surface p-6 sm:grid-cols-[14rem_1fr] sm:gap-8 sm:p-8">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={t.alt} width={1080} height={1350} className="mx-auto h-auto w-full max-w-56 rounded-lg" />
      <div>
        <h2 id="share-card" className="text-xl font-semibold tracking-tight text-foreground">
          {t.title}
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted">{t.body}</p>
        <label className="mt-4 block text-sm font-semibold text-foreground">
          {t.name}
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={32}
            autoComplete="name"
            className="mt-2 h-12 w-full rounded-xl border border-field bg-surface-2 px-4 text-base font-normal text-foreground"
          />
        </label>
        <div className="mt-4 flex flex-wrap gap-3">
          {canShare && (
            <Button type="button" onClick={() => make(true)}>
              {t.share}
            </Button>
          )}
          <Button type="button" variant={canShare ? "raised" : "primary"} onClick={() => make(false)}>
            {t.save}
          </Button>
        </div>
        <p role="status" className="mt-3 text-sm text-muted">
          {failed && t.failed}
        </p>
      </div>
    </section>
  );
}

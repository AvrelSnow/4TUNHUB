"use client";

import { useEffect, useRef } from "react";
import { BOT_CHECK_ORIGIN, SITE_KEY, TOKEN_FIELD, type FormAction } from "@/lib/bot-check";

/**
 * Cloudflare Turnstile inside a form (src/lib/bot-check.ts turns it on).
 *
 * Nothing is asked of Cloudflare until someone uses the form: the script
 * loads on the first focus or typing in it (a browser can fill a form in
 * without focusing it). Most people never see the check; it only
 * appears when Cloudflare wants a click. If the script is blocked the form
 * still sends, and the server decides (`blockedAsBot`).
 */
type Turnstile = {
  render: (el: HTMLElement, options: Record<string, unknown>) => string | undefined;
  reset: (id: string) => void;
  remove: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

let loading: Promise<Turnstile> | undefined;

function load(): Promise<Turnstile> {
  loading ??= new Promise<Turnstile>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `${BOT_CHECK_ORIGIN}/turnstile/v0/api.js?render=explicit`;
    script.async = true;
    script.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error("no turnstile")));
    script.onerror = () => {
      script.remove();
      loading = undefined; // the next form, or the next visit, may try again
      reject(new Error("blocked"));
    };
    document.head.append(script);
  });
  return loading;
}

export function BotCheck({ action, answer }: { action: FormAction; answer: unknown }) {
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef<string>(undefined);
  const first = useRef(answer);

  useEffect(() => {
    const el = box.current;
    const form = el?.closest("form");
    if (!SITE_KEY || !el || !form) return;
    let gone = false;
    const mark = (busy: boolean) => el.toggleAttribute("data-busy", busy);

    const start = async () => {
      stopListening();
      mark(true);
      try {
        const turnstile = await load();
        if (gone) return;
        widget.current = turnstile.render(el, {
          sitekey: SITE_KEY,
          action,
          appearance: "interaction-only",
          theme: "light",
          size: "flexible",
          language: document.documentElement.lang || "auto",
          // Room around the box only when there is a box to see.
          "before-interactive-callback": () => el.toggleAttribute("data-open", true),
          "after-interactive-callback": () => el.toggleAttribute("data-open", false),
          callback: () => mark(false),
          "expired-callback": () => mark(true),
          "error-callback": () => mark(false),
        });
      } catch {
        mark(false);
      }
    };
    const stopListening = () => {
      form.removeEventListener("focusin", start);
      form.removeEventListener("input", start);
    };
    form.addEventListener("focusin", start);
    form.addEventListener("input", start);
    return () => {
      gone = true;
      stopListening();
      if (widget.current) window.turnstile?.remove(widget.current);
      widget.current = undefined;
    };
  }, [action]);

  // A token works once: after every answer the form needs a new one.
  useEffect(() => {
    if (answer === first.current) return;
    first.current = answer;
    if (!widget.current) return;
    box.current?.toggleAttribute("data-busy", true);
    window.turnstile?.reset(widget.current);
  }, [answer]);

  return SITE_KEY ? <div ref={box} data-bot-check="" className="data-open:my-4" /> : null;
}

const WAIT_MS = 5000;

/**
 * Someone quick can press send before the check has finished. Waits for it,
 * a few seconds at most, and puts the token in the data about to be sent.
 */
export async function addToken(form: HTMLFormElement | null, data: FormData): Promise<void> {
  const box = form?.querySelector("[data-bot-check]");
  if (!box) return;
  const until = Date.now() + WAIT_MS;
  while (box.hasAttribute("data-busy") && Date.now() < until) await new Promise((r) => setTimeout(r, 100));
  const token = box.querySelector<HTMLInputElement>(`[name="${TOKEN_FIELD}"]`)?.value;
  if (token) data.set(TOKEN_FIELD, token);
}

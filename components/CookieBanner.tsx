"use client";

import { useEffect, useState } from "react";

export const COOKIE_CONSENT_STORAGE_KEY = "baypw-cookie-consent";

const COOKIE_SETTINGS_EVENT = "baypw-open-cookie-settings";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || typeof window === "undefined") return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    const stored = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    if (!stored) {
      timer = setTimeout(() => setVisible(true), 2000);
    }

    const handleOpenSettings = () => setVisible(true);
    window.addEventListener(COOKIE_SETTINGS_EVENT, handleOpenSettings);
    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener(COOKIE_SETTINGS_EVENT, handleOpenSettings);
    };
  }, [mounted]);

  function accept() {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, "accepted");
    }
    setVisible(false);
  }

  if (!mounted || !visible) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border/80 bg-white/98 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] backdrop-blur-sm"
      role="dialog"
      aria-label="Cookie-Hinweis"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-3 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:py-4">
        <p>
          Wir verwenden technisch notwendige Cookies, damit diese Seite zuverlässig
          funktioniert. Es werden keine Tracking-Profile erstellt. Ihre Auswahl
          speichern wir in Ihrem Browser.
        </p>
        <button
          type="button"
          onClick={accept}
          className="shrink-0 inline-flex items-center justify-center rounded-full bg-brand-primary px-4 py-2 text-xs font-semibold text-white hover:bg-brand-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-primary"
        >
          Verstanden
        </button>
      </div>
    </div>
  );
}

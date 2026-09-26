"use client";

import { useState } from "react";
import { siteUrl } from "@/content/site";

export function CopyPageLink() {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(siteUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copyLink}
      className="inline-flex min-h-[44px] items-center rounded-full border border-white/30 px-3 py-2 text-xs font-semibold text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
    >
      {copied ? "Link wurde kopiert" : "Link der Seite kopieren"}
    </button>
  );
}

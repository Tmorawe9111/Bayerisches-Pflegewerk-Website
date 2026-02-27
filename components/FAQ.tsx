"use client";

import { useState } from "react";
import { faqItems } from "@/content/landing";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mt-8 space-y-3">
      {faqItems.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={item.question}
            className="rounded-[var(--radius)] border border-border bg-surface"
          >
            <button
              type="button"
              className="flex w-full items-center justify-between px-4 py-3 text-left text-sm sm:text-base"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : index)}
            >
              <span className="pr-4 font-medium text-text">{item.question}</span>
              <span className="text-muted">{isOpen ? "–" : "+"}</span>
            </button>
            {isOpen && (
              <div className="px-4 pb-4 text-sm text-muted sm:text-base">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}


"use client";

import { FormEvent, useState } from "react";

type FormState = {
  name: string;
  phone: string;
  message: string;
  privacyAccepted: boolean;
};

const initialState: FormState = {
  name: "",
  phone: "",
  message: "",
  privacyAccepted: false,
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!form.name || !form.phone || !form.message) {
      setError("Bitte füllen Sie alle Pflichtfelder aus.");
      return;
    }
    if (!form.privacyAccepted) {
      setError("Bitte bestätigen Sie den Hinweis zum Datenschutz.");
      return;
    }

    const subject = "Neue Kontaktanfrage über die Website";
    const body = `Name: ${form.name}
Telefon: ${form.phone}

Nachricht:
${form.message}`;
    const mailto = `mailto:info@baypw.de?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    if (typeof window !== "undefined") {
      window.location.href = mailto;
    }

    setSubmitted(true);
    setForm(initialState);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-[var(--radius)] bg-surface p-5 sm:p-6 shadow-[var(--shadow)]/40 border border-border/80"
    >
      <div>
        <label className="block text-sm font-medium text-text">
          Name *
          <input
            type="text"
            className="mt-1 block w-full rounded-lg border border-border bg-surface-subtle px-3 py-2 text-sm sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          />
        </label>
      </div>
      <div>
        <label className="block text-sm font-medium text-text">
          Telefon *
          <input
            type="tel"
            className="mt-1 block w-full rounded-lg border border-border bg-surface-subtle px-3 py-2 text-sm sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
            value={form.phone}
            onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
          />
        </label>
      </div>
      <div>
        <label className="block text-sm font-medium text-text">
          Nachricht *
          <textarea
            rows={4}
            className="mt-1 block w-full rounded-lg border border-border bg-surface-subtle px-3 py-2 text-sm sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
            value={form.message}
            onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
          />
        </label>
      </div>

      <label className="flex items-start gap-2 text-xs sm:text-sm text-muted">
        <input
          type="checkbox"
          className="mt-1 h-4 w-4 rounded border-border text-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
          checked={form.privacyAccepted}
          onChange={(e) =>
            setForm((f) => ({ ...f, privacyAccepted: e.target.checked }))
          }
        />
        <span>
          Ich habe den Datenschutzhinweis gelesen und bin damit einverstanden, dass
          meine Angaben zur Kontaktaufnahme genutzt werden.
        </span>
      </label>

      {error && <p className="text-sm text-red-500">{error}</p>}
      {submitted && !error && (
        <p className="text-sm text-emerald-600">
          Vielen Dank! Ihre Nachricht wurde für den Versand vorbereitet. Ihr E-Mail-Programm öffnet sich mit der Nachricht an info@baypw.de.
        </p>
      )}

      <button
        type="submit"
        className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-brand-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
      >
        Nachricht senden
      </button>
    </form>
  );
}


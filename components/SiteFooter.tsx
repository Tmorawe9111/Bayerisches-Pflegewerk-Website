import Image from "next/image";
import Link from "next/link";
import { Container } from "./Container";
import { CookieSettingsTrigger } from "./CookieSettingsTrigger";
import { contact } from "@/content/landing";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-[#004D7A] text-white mt-16">
      <Container className="py-10 sm:py-12">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 pb-8 border-b border-border/40">
          <Image
            src="/logo.png"
            alt="Bayerisches Pflegewerk"
            width={64}
            height={64}
            className="h-16 w-16 shrink-0 object-contain"
          />
          <div className="text-center sm:text-left">
            <p className="font-semibold text-white">Bayerisches Pflegewerk</p>
            <p className="text-sm  text-white/80 mt-0.5">Verlässliche Qualität. Menschlich getragen.</p>
          </div>
        </div>
        <div className="grid gap-8 text-sm  text-white/80 sm:grid-cols-3 mt-8">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-white">
              Leistungen
            </h3>
            <div className="mt-3 flex flex-col gap-1.5">
              <Link href="/#leistungen">Leistungen</Link>
              <Link href="/#ablauf">Ablauf</Link>
              <Link href="/#pflegegrad">Pflegegrad & Kosten</Link>
              <Link href="/#faq">FAQ</Link>
            </div>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-white">
              Kontakt
            </h3>
            <div className="mt-3 space-y-1.5">
              <p>
                Telefon:{" "}
                <a href={`tel:${contact.phone}`} className="text-white">
                  {contact.phone}
                </a>
              </p>
              <p>
                E-Mail:{" "}
                <a href={`mailto:${contact.email}`} className="text-white">
                  {contact.email}
                </a>
              </p>
            </div>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-white">
              Rechtliches
            </h3>
            <div className="mt-3 flex flex-col gap-1.5">
              <Link href="/impressum">Impressum</Link>
              <Link href="/datenschutz">Datenschutz</Link>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-border/40 pt-4 text-xs  text-white/80 flex items-center justify-between gap-4 flex-wrap">
          <span>© {new Date().getFullYear()} Bayerisches Pflegewerk GmbH. Alle Rechte vorbehalten.</span>
          <CookieSettingsTrigger />
        </div>
      </Container>
    </footer>
  );
}


"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Container } from "./Container";
import { contact } from "@/content/landing";

const links = [
  { href: "/#leistungen", label: "Leistungen" },
  { href: "/#ablauf", label: "Ablauf" },
  { href: "/#pflegegrad", label: "Pflegegrad" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#kontakt", label: "Kontakt" },
];

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [spacerHeight, setSpacerHeight] = useState(280);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const y = window.scrollY;
          setIsScrolled((prev) => (y > 50 ? true : y < 20 ? false : prev));
          ticking = false;
        });
        ticking = true;
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!headerRef.current) return;
    const ro = new ResizeObserver(() => {
      if (headerRef.current) setSpacerHeight(headerRef.current.offsetHeight);
    });
    ro.observe(headerRef.current);
    return () => ro.disconnect();
  }, [isScrolled]);

  return (
    <>
      <div
        ref={headerRef}
        className="fixed top-0 left-0 right-0 z-30 bg-[#004D7A] text-white"
      >
        {/* Obere Zeile: Logo + Slogan + Kontakt – wird beim Scrollen kleiner */}
        <div className="border-b border-white/10 transition-[padding,gap] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]">
          <Container
            className={
              isScrolled
                ? "flex flex-row items-center justify-between gap-3 py-2 sm:py-2.5 sm:relative transition-[padding,gap] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"
                : "flex flex-col sm:flex-row items-center justify-between sm:justify-center gap-4 py-5 sm:py-6 sm:relative transition-[padding,gap] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"
            }
          >
            <Link
              href="/"
              className={
                isScrolled
                  ? "flex items-center gap-2 text-sm font-semibold order-1 transition-[font-size,gap] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"
                  : "flex flex-col items-center text-center order-1 sm:order-none transition-[font-size,gap] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"
              }
            >
              <span
                className="relative block shrink-0 transition-[width,height] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"
                style={{
                  width: isScrolled ? 44 : 112,
                  height: isScrolled ? 44 : 112,
                }}
              >
                <Image
                  src="/logo.png"
                  alt="Bayerisches Pflegewerk – Logo"
                  width={120}
                  height={120}
                  className="h-full w-full object-contain"
                  style={{ width: "100%", height: "100%" }}
                />
              </span>
              {isScrolled ? (
                <span className="whitespace-nowrap">Bayerisches Pflegewerk</span>
              ) : (
                <>
                  <span className="mt-3 text-base sm:text-lg md:text-xl font-semibold">
                    Bayerisches Pflegewerk
                  </span>
                  <span className="mt-1 block text-[11px] sm:text-xs md:text-sm font-medium uppercase tracking-[0.12em] text-white/90">
                    VERLÄSSLICHE QUALITÄT.
                  </span>
                  <span className="block text-[11px] sm:text-xs md:text-sm font-medium uppercase tracking-[0.12em] text-white/90">
                    MENSCHLICH GETRAGEN.
                  </span>
                </>
              )}
            </Link>
            <div
              className={
                isScrolled
                  ? "flex flex-col items-end gap-0.5 text-xs font-bold order-2 transition-[font-size,gap] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"
                  : "flex flex-col items-center sm:items-end gap-1.5 text-sm sm:text-base font-bold order-2 sm:absolute sm:right-0 sm:top-1/2 sm:-translate-y-1/2 transition-[font-size,gap] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"
              }
            >
              <p className={isScrolled ? "text-[10px] font-normal text-white/85 leading-tight" : "text-xs font-normal text-white/90 leading-tight sm:text-right"}>
                {isScrolled ? "Lindenplatz 10, 83707 Bad Wiessee" : "Bayerisches Pflegewerk Tegernsee · Lindenplatz 10, 83707 Bad Wiessee"}
              </p>
              <a href={`tel:${contact.phone}`} className="hover:underline">
                {contact.phone}
              </a>
              <a href="tel:+49 173 2152403" className="hover:underline">
                +49 173 2152403
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="text-white/90 hover:text-white hover:underline"
              >
                {contact.email}
              </a>
            </div>
          </Container>
        </div>
        {/* Menüzeile – immer darunter, fix */}
        <div className="border-b border-white/10 bg-[#004D7A] backdrop-blur">
          <Container className="flex h-14 items-center justify-between gap-4">
            {/* Hamburger – nur mobil */}
            <button
              type="button"
              className="sm:hidden flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#004D7A]"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Menü schließen" : "Menü öffnen"}
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              {mobileMenuOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
            <nav className="hidden items-center gap-6 text-xs sm:text-sm text-white/80 sm:flex">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="hover:text-white focus-visible:outline-none focus-visible:underline"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-3">
              <Link
                href="/#kontakt"
                className="hidden sm:inline-flex items-center rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#004D7A] hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#004D7A]"
              >
                Beratung anfragen
              </Link>
              <Link
                href="/#kontakt"
                className="inline-flex items-center rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white sm:hidden"
              >
                Kontakt
              </Link>
            </div>
          </Container>
        </div>
      </div>

      {/* Mobile Menü Overlay */}
      {mobileMenuOpen && (
        <>
          <button
            type="button"
            className="fixed inset-0 z-40 bg-black/40 sm:hidden"
            aria-label="Menü schließen"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div
            className="fixed left-0 right-0 z-50 overflow-y-auto border-t border-white/10 bg-[#004D7A] shadow-lg sm:hidden"
            style={{ top: spacerHeight, maxHeight: `calc(100vh - ${spacerHeight}px)` }}
            role="dialog"
            aria-label="Navigation"
          >
            <nav className="flex flex-col py-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="min-h-[48px] flex items-center px-6 text-base font-medium text-white hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </>
      )}
      {/* Spacer damit Inhalt nicht unter fixem Header verschwindet */}
      <div
        style={{
          height: spacerHeight,
          transition: "height 0.45s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
        aria-hidden
      />
    </>
  );
}


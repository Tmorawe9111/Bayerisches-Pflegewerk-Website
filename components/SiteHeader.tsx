"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Container } from "./Container";
import { contact } from "@/content/landing";

const links = [
  { href: "#leistungen", label: "Leistungen" },
  { href: "#ablauf", label: "Ablauf" },
  { href: "#pflegegrad", label: "Pflegegrad" },
  { href: "#faq", label: "FAQ" },
  { href: "#kontakt", label: "Kontakt" },
];

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [spacerHeight, setSpacerHeight] = useState(280);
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
              href="#top"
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
            <nav className="hidden items-center gap-6 text-xs sm:text-sm text-white/80 sm:flex">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-white focus-visible:outline-none focus-visible:underline"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-3">
              <a
                href="#kontakt"
                className="hidden sm:inline-flex items-center rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#004D7A] hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#004D7A]"
              >
                Beratung anfragen
              </a>
              <a
                href="#kontakt"
                className="inline-flex items-center rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white sm:hidden"
              >
                Kontakt
              </a>
            </div>
          </Container>
        </div>
      </div>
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


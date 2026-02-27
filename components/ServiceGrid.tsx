import Image from "next/image";
import { services } from "@/content/landing";

const serviceIcons: Record<string, React.ReactNode> = {
  grundpflege: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
      <path d="M12 11v6M9 14h6" />
    </svg>
  ),
  "aerztliche-pflege": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  ),
  beratung: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  ),
  hauswirtschaft: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  ),
};

export function ServiceGrid() {
  return (
    <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 max-w-4xl mx-auto items-stretch">
      {services.map((service) => (
        <div
          key={service.id}
          className="flex flex-col overflow-hidden rounded-xl bg-surface-subtle shadow-sm h-full"
        >
          {/* Bild – wird unten durch den Streifen unterbrochen */}
          <div className="relative w-full h-40 sm:h-44 md:h-48">
            <Image
              src={service.image}
              alt={service.imageAlt ?? service.title}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-black/25" />
          </div>
          {/* Unterbrechung: Streifen mit Titel links, Icon rechts */}
          <div className="flex items-center justify-between gap-2 px-3 py-2.5 bg-[#2d3748] text-white">
            <h3 className="text-sm font-semibold truncate">
              {service.title}
            </h3>
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#5c6b3c] text-white">
              {serviceIcons[service.id] ?? null}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

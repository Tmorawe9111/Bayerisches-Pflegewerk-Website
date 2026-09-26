import { CopyPageLink } from "@/components/CopyPageLink";
import { facebookUrl, siteTitle, siteUrl } from "@/content/site";

const shareMessage = `${siteTitle} ${siteUrl}`;

const shareLinks = [
  {
    label: "Per WhatsApp teilen",
    href: `https://wa.me/?text=${encodeURIComponent(shareMessage)}`,
  },
  {
    label: "Auf Facebook teilen",
    href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(siteUrl)}`,
  },
  {
    label: "Auf LinkedIn teilen",
    href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(siteUrl)}`,
  },
  {
    label: "Auf Xing teilen",
    href: `https://www.xing.com/spi/shares/new?url=${encodeURIComponent(siteUrl)}`,
  },
  {
    label: "Auf X teilen",
    href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(siteUrl)}&text=${encodeURIComponent(siteTitle)}`,
  },
  {
    label: "Per E-Mail weiterleiten",
    href: `mailto:?subject=${encodeURIComponent(siteTitle)}&body=${encodeURIComponent(`${shareMessage}\n`)}`,
  },
];

const linkClass =
  "inline-flex min-h-[44px] items-center rounded-full border border-white/30 px-3 py-2 text-xs font-semibold text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white";

export function ShareBar() {
  return (
    <div className="mt-8 border-t border-white/15 pt-6">
      <h2 className="text-xs font-semibold uppercase tracking-wide text-white">
        Seite teilen
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-white/80">
        Empfehlen Sie den Pflegedienst Angehörigen oder Nachbarn. Die Schaltflächen öffnen erst beim Klick den jeweiligen Dienst, ohne Plugin auf dieser Website.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {shareLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className={linkClass}
            {...(link.href.startsWith("mailto:")
              ? {}
              : { target: "_blank", rel: "noopener noreferrer" })}
          >
            {link.label}
          </a>
        ))}
        <CopyPageLink />
        <a
          href={facebookUrl}
          className={linkClass}
          target="_blank"
          rel="noopener noreferrer"
        >
          Facebook-Seite des Pflegewerks
        </a>
      </div>
    </div>
  );
}

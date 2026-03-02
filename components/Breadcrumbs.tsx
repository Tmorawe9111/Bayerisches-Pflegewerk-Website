import Link from "next/link";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://baypw.de";

export type BreadcrumbItem = {
  label: string;
  href: string;
};

type BreadcrumbsProps = {
  items: BreadcrumbItem[];
};

function toAbsoluteUrl(href: string): string {
  const base = siteUrl.replace(/\/$/, "");
  return href.startsWith("/") ? `${base}${href}` : `${base}/${href}`;
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  const breadcrumbList = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: toAbsoluteUrl(item.href),
    })),
  };

  return (
    <>
      <nav
        aria-label="Breadcrumb"
        className="mb-6 text-sm text-muted"
      >
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {items.map((item, index) => (
            <li key={item.href} className="flex items-center gap-x-2">
              {index > 0 && (
                <span className="text-muted/70" aria-hidden>
                  ›
                </span>
              )}
              {index === items.length - 1 ? (
                <span className="font-medium text-text" aria-current="page">
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="hover:text-brand-primary hover:underline focus-visible:outline-none focus-visible:underline"
                >
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbList) }}
      />
    </>
  );
}

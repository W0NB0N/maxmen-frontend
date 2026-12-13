// The legal pages' addresses and labels, kept apart from their (long) text so client components
// such as the footer and nav can import them without shipping every policy in their JavaScript.

export const legalLinks = [
  { href: "/terms", label: "Terms and conditions" },
  { href: "/privacy", label: "Privacy policy" },
  { href: "/refunds", label: "Cancellation and refunds" },
  { href: "/consent", label: "Therapy consent" },
  { href: "/medical-disclaimer", label: "Medical disclaimer" },
  { href: "/shipping", label: "Shipping and delivery" },
  { href: "/grievance", label: "Grievance redressal" },
  { href: "/contact", label: "Contact us" },
] as const;

export type LegalHref = (typeof legalLinks)[number]["href"];

/** Legal pages have no homepage sections, so "#faq" there must point at "/#faq". */
export function sectionHref(hash: string, pathname: string | null): string {
  return hash.startsWith("#") && legalLinks.some((l) => l.href === pathname) ? `/${hash}` : hash;
}

// Footer and closing copy that is not in site.ts (owned by the footer). Sentence case, no dashes.
export const footerExtra = {
  tagline: { before: "Private, doctor-led care for men in", em: "India." },
  home: "maxmen, home",
  columns: [
    {
      title: "Programs",
      links: [
        { label: "Sexual health", href: "/sexual-health" },
        { label: "Weight loss", href: "/weight-loss" },
      ],
    },
    {
      title: "Care",
      links: [
        { label: "How it works", href: "#how-it-works" },
        { label: "Our doctors", href: "#experts" },
        { label: "FAQ", href: "#faq" },
      ],
    },
  ],
  help: { title: "Help", book: "Book a consultation" },
  legalTitle: "Legal",
  backToTop: "Back to top",
} as const;

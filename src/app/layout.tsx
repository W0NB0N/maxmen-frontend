import type { Metadata, Viewport } from "next";
import { fontClasses } from "./fonts";
import "./globals.css";
import { site } from "@/content/site";
import { company } from "@/content/legal/company";
import { Intro, introScript } from "@/components/intro/Intro";
import { BookingProvider } from "@/components/booking/BookingProvider";
import { NavBar } from "@/components/layout/NavBar";
import { MobileBookBar } from "@/components/layout/MobileBookBar";
import { Footer } from "@/components/layout/Footer";
import { MotionRoot } from "@/components/motion/MotionRoot";
import { SiteAnalytics } from "@/components/layout/SiteAnalytics";

// Privacy-safe metadata: no condition names in the title, description or share image.
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s · maxmen" },
  description: site.description,
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: "maxmen", title: site.shareTitle, description: site.shareDescription, locale: "en_IN" },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#F5F7F5",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  name: "maxmen",
  legalName: company.legalName,
  url: site.url,
  email: company.email.care,
  address: { "@type": "PostalAddress", streetAddress: `${company.address.lines[0]}, ${company.address.lines[1]}`, addressLocality: "New Delhi", addressRegion: "Delhi", postalCode: "110058", addressCountry: "IN" },
  description: site.description,
  medicalSpecialty: ["Urologic", "PrimaryCare", "Psychiatric", "DietNutrition"],
  areaServed: { "@type": "Country", name: "India" },
  priceRange: "₹69",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={fontClasses} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <Intro />
                <a className="skip-link" href="#main">Skip to content</a>
        <BookingProvider>
          <NavBar />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer />
          <MobileBookBar />
        </BookingProvider>
        <MotionRoot />
        <SiteAnalytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}

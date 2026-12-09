import type { Metadata, Viewport } from "next";
import { fontClasses } from "./fonts";
import { FontSwitch, fontScript } from "@/components/dev/FontSwitch";
import { AccentSwitch, accentScript } from "@/components/dev/AccentSwitch";
import "./globals.css";
import { site } from "@/content/site";
import { Intro, introScript } from "@/components/intro/Intro";
import { BookingProvider } from "@/components/booking/BookingProvider";
import { NavBar } from "@/components/layout/NavBar";
import { MobileBookBar } from "@/components/layout/MobileBookBar";
import { Footer } from "@/components/layout/Footer";
import { MotionRoot } from "@/components/motion/MotionRoot";

// Privacy-safe metadata: no condition names in the title, description or share image.
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s · maxmen" },
  description: site.description,
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: "maxmen", title: site.title, description: site.description, locale: "en_IN" },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#F5F7F5",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// [placeholder] Fill legal name, address and registration before launch.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  name: "maxmen",
  url: site.url,
  description: site.description,
  medicalSpecialty: ["Urologic", "PrimaryCare", "Psychiatric", "DietNutrition"],
  areaServed: { "@type": "Country", name: "India" },
  priceRange: "₹69",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={fontClasses} data-font="swiss" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <script dangerouslySetInnerHTML={{ __html: fontScript }} />
        <script dangerouslySetInnerHTML={{ __html: accentScript }} />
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
        <FontSwitch />
        <AccentSwitch />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}

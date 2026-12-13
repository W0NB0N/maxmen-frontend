"use client";
// Vercel Web Analytics (cookieless page views). Only the path is sent: query strings and hashes are
// dropped, so nothing a customer carries in a link (booking, payment, intake state) reaches analytics.
import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

const pathOnly = (event: BeforeSendEvent): BeforeSendEvent => {
  const url = new URL(event.url);
  return { ...event, url: url.origin + url.pathname };
};

export function SiteAnalytics() {
  return <Analytics beforeSend={pathOnly} />;
}

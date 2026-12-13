import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { medicalDisclaimer as doc } from "@/content/legal";

export const metadata: Metadata = {
  title: doc.metaTitle,
  description: doc.description,
  alternates: { canonical: doc.href },
};

export default function Page() {
  return <LegalPage doc={doc} />;
}

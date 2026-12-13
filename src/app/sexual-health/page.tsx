import type { Metadata } from "next";
import { Curtains } from "@/components/motion/Curtains";
import { Hero } from "@/components/home/Hero";
import { ProgramIntro } from "@/components/intro/ProgramIntro";
import { Lifeline } from "@/components/home/Lifeline";
import { Experts } from "@/components/home/Experts";
import { Faq } from "@/components/home/Faq";
import { Closing } from "@/components/home/Closing";
import { SayIt } from "@/components/pages/SayIt";
import { InsightScene } from "@/components/pages/InsightScene";
import { SexualHealthBento } from "@/components/pages/ProgramBento";
import { shMeta, shHero, rootCauses, shLifeline, shFaq, shClosing } from "@/content/sexual-health";

// Public marketing page: the program name may be in the URL and title (see CLAUDE.md); share
// previews stay neutral.
export const metadata: Metadata = {
  title: shMeta.title,
  description: shMeta.description,
  alternates: { canonical: "/sexual-health" },
  openGraph: { title: shMeta.shareTitle, description: shMeta.shareDescription },
};

export default function SexualHealth() {
  return (
    <>
      <Hero data={shHero} />
      <ProgramIntro />
      <SexualHealthBento />
      <InsightScene id="causes" data={rootCauses} />
      <Lifeline data={shLifeline} archFrom="#0A1F22" />
      <SayIt />
      <Experts />
      <Faq data={shFaq} />
      <Closing data={shClosing} />
      <Curtains />
    </>
  );
}

import type { Metadata } from "next";
import { Curtains } from "@/components/motion/Curtains";
import { Hero } from "@/components/home/Hero";
import { ProgramIntro } from "@/components/intro/ProgramIntro";
import { Lifeline } from "@/components/home/Lifeline";
import { Statement } from "@/components/home/Statement";
import { Experts } from "@/components/home/Experts";
import { Faq } from "@/components/home/Faq";
import { Closing } from "@/components/home/Closing";
import { BodyCheck } from "@/components/pages/BodyCheck";
import { InsightScene } from "@/components/pages/InsightScene";
import { Plate } from "@/components/pages/Plate";
import { WeightLossBento } from "@/components/pages/ProgramBento";
import { wlMeta, wlHero, notJustYou, wlLifeline, wlStatementSteps, wlFaq, wlClosing } from "@/content/weight-loss";

export const metadata: Metadata = {
  title: wlMeta.title,
  description: wlMeta.description,
  alternates: { canonical: "/weight-loss" },
  openGraph: { title: wlMeta.shareTitle, description: wlMeta.shareDescription },
};

export default function WeightLoss() {
  return (
    <>
      <Hero data={wlHero} />
      <ProgramIntro />
      <BodyCheck />
      <InsightScene id="not-just-you" data={notJustYou} />
      <Lifeline data={wlLifeline} archFrom="#0A1F22" />
      <WeightLossBento />
      <Plate />
      <Statement steps={wlStatementSteps} />
      <Experts />
      <Faq data={wlFaq} />
      <Closing data={wlClosing} />
      <Curtains />
    </>
  );
}

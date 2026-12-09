import { Curtains } from "@/components/motion/Curtains";
import { FitsLife } from "@/components/home/FitsLife";
import { Faq } from "@/components/home/Faq";
import { Closing } from "@/components/home/Closing";
import { Experts } from "@/components/home/Experts";
import { Statement } from "@/components/home/Statement";
import { Pocket } from "@/components/home/Pocket";
import { Lifeline } from "@/components/home/Lifeline";
import { Hero } from "@/components/home/Hero";
import { IconStrip } from "@/components/home/IconStrip";
import { NightQuestions } from "@/components/home/NightQuestions";
import { Programs } from "@/components/home/Programs";
import { ConnectedCare } from "@/components/home/ConnectedCare";

// Homepage. Sections are added one at a time (see claude/homepage-structure.md).
export default function Home() {
  return (
    <>
      <Hero />
      <IconStrip />
      <NightQuestions />
      <Programs />
      <FitsLife />
      <ConnectedCare />
      <Lifeline />
      <Pocket />
      <Statement />
      <Experts />
      <Faq />
      <Closing />
      <Curtains />
    </>
  );
}

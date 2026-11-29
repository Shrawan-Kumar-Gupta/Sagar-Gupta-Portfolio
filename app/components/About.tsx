import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading id="about-title" title="About Me" />
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal className="relative mx-auto w-full max-w-xs lg:mx-0">
            <div className="absolute -top-4 -left-4 h-full w-full border border-gold" aria-hidden="true" />
            <div className="relative aspect-[3/4] overflow-hidden bg-offwhite">
              <Image src="/images/profile/profile-placeholder.png" alt="Sagar Kumar Gupta (placeholder photo, to be replaced)" fill sizes="(min-width: 1024px) 340px, 70vw" className="object-cover" />
            </div>
          </Reveal>
          <div className="max-w-prose space-y-6 text-lg leading-[1.8] text-navy/90">
            <Reveal>
              <p>I completed my Basic Level and Secondary Education examinations at Rastriya Vibhuti Samudayik Shiksha Sadan, finishing SEE in 2082 B.S. Today I am a Grade 11 student at Khwopa Secondary School in the Management stream, and I am studying there on a scholarship.</p>
            </Reveal>
            <Reveal delay={0.1}>
              <p>Accounting, finance and business interest me most. I also chose Computer as a subject because technology is part of how modern business works, and I want to understand both sides.</p>
            </Reveal>
            <Reveal delay={0.2}>
              <p>My goal is to become an ACCA professional. I take that goal one stage at a time: do well in Grade 11, choose the right further education, and keep learning along the way.</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

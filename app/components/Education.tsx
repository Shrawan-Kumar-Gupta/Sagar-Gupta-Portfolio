"use client";
import { motion, useScroll, useTransform } from "motion/react";
import { GraduationCap, School } from "lucide-react";
import { useRef } from "react";
import { education } from "@/data/education";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Education() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="education" aria-labelledby="education-title" className="bg-offwhite py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <SectionHeading id="education-title" title="Education">My educational journey so far.</SectionHeading>
        <ol ref={ref} className="relative space-y-14 pl-12 md:pl-16">
          <span className="absolute top-2 bottom-2 left-[19px] w-px bg-navy/15 md:left-[27px]" aria-hidden="true" />
          <motion.span className="absolute top-2 bottom-2 left-[19px] w-px origin-top bg-gold md:left-[27px]" style={{ scaleY }} aria-hidden="true" />
          {education.map((e, i) => {
            const Icon = e.icon === "school" ? School : GraduationCap;
            const current = e.status === "Current";
            return (
              <li key={e.school} className="relative">
                <span className={`absolute top-0 -left-12 grid h-10 w-10 place-items-center border md:-left-16 md:h-14 md:w-14 ${current ? "border-navy bg-navy text-gold" : "border-gold bg-white text-navy"}`}>
                  <Icon aria-hidden="true" size={22} />
                </span>
                <Reveal delay={i * 0.1}>
                  <p className={`mb-1 text-sm ${current ? "font-semibold text-gold" : "text-slate"}`}>{e.status}</p>
                  <h3 className="font-serif text-2xl text-navy md:text-3xl">{e.school}</h3>
                  <ul className="mt-4 space-y-2 text-slate">
                    {e.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span className="mt-2.5 h-px w-4 shrink-0 bg-gold" aria-hidden="true" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  {e.gpas.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-4">
                      {e.gpas.map((g) => (
                        <div key={g.label} className="border border-navy/15 bg-white px-6 py-4">
                          <p className="font-serif text-4xl text-navy">{g.value.toFixed(2)}</p>
                          <p className="mt-1 text-sm text-slate">{g.label}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

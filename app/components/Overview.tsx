import { ArrowDown } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";

const rows = [
  { title: "Education", text: "Basic Level and Secondary Education completed at Rastriya Vibhuti Samudayik Shiksha Sadan.", href: "#education" },
  { title: "Academic Achievements", text: "BLE GPA 3.66, SEE GPA 3.32, and a scholarship place at Khwopa Secondary School.", href: "#achievements" },
  { title: "Current Studies", text: "Grade 11, Management stream, with Computer as a selected subject.", href: "#education" },
  { title: "Career Ambition", text: "To become an ACCA-qualified professional in accounting and finance.", href: "#goals" },
  { title: "Personal Life", text: "A gallery of everyday moments, school memories, friends and travel.", href: "#moments" },
];

export function Overview() {
  return (
    <section aria-labelledby="overview-title" className="bg-offwhite py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <h2 id="overview-title" className="max-w-xl font-serif text-3xl text-navy md:text-4xl">
            The short version
          </h2>
        </Reveal>
        <dl className="mt-10 border-t border-navy/15">
          {rows.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.06}>
              <a href={r.href} className="group grid gap-2 border-b border-navy/15 py-6 transition-colors hover:bg-white md:grid-cols-[18rem_1fr_auto] md:items-center md:gap-8 md:px-4">
                <dt className="font-serif text-xl text-navy">{r.title}</dt>
                <dd className="text-slate">{r.text}</dd>
                <ArrowDown aria-hidden="true" size={18} className="hidden text-gold transition-transform duration-300 group-hover:translate-y-1 md:block" />
              </a>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

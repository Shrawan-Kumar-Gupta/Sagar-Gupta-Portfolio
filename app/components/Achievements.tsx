import { CountUp } from "@/components/animations/CountUp";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certificates } from "@/data/certificates";

export function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading id="achievements-title" title="Academic Achievements" />
        <div className="grid border-y border-navy/15 md:grid-cols-3 md:divide-x md:divide-navy/15">
          <Reveal className="py-10 md:px-8 md:first:pl-0">
            <p className="font-serif text-7xl text-navy md:text-8xl"><CountUp to={3.66} /></p>
            <p className="mt-3 text-slate">BLE GPA</p>
          </Reveal>
          <Reveal delay={0.1} className="border-t border-navy/15 py-10 md:border-t-0 md:px-8">
            <p className="font-serif text-7xl text-navy md:text-8xl"><CountUp to={3.32} /></p>
            <p className="mt-3 text-slate">SEE GPA, completed in 2082 B.S.</p>
          </Reveal>
          <Reveal delay={0.2} className="border-t border-navy/15 py-10 md:border-t-0 md:px-8">
            <p className="font-serif text-4xl leading-tight text-navy md:pt-3 md:text-5xl">Scholarship student</p>
            <p className="mt-3 text-slate">Khwopa Secondary School, Grade 11</p>
          </Reveal>
        </div>
        <Reveal className="mt-12">
          <h3 className="font-serif text-2xl text-navy">Certificates and documents</h3>
          {certificates.length === 0 ? (
            <p className="mt-3 max-w-xl text-slate">Certificates and academic documents will be added here. To add one, list it in data/certificates.ts.</p>
          ) : (
            <ul className="mt-4 space-y-2">
              {certificates.map((c) => (
                <li key={c.file}>
                  <a href={c.file} target="_blank" rel="noopener noreferrer" className="text-navy underline decoration-gold underline-offset-4 hover:text-gold">{c.title}</a>
                </li>
              ))}
            </ul>
          )}
        </Reveal>
      </div>
    </section>
  );
}

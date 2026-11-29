import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const stages = [
  { title: "Grade 11", text: "Management stream with Computer. Studying on a scholarship.", state: "Now" },
  { title: "Further education", text: "Choosing the right path after school.", state: "Planned" },
  { title: "ACCA qualification", text: "Working towards the ACCA qualification.", state: "Goal" },
  { title: "Professional career", text: "Accounting and finance as an ACCA professional.", state: "Goal" },
];

export function CareerGoals() {
  return (
    <section id="goals" aria-labelledby="goals-title" className="bg-navy py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading id="goals-title" title="Dream Big. Learn Continuously. Achieve More." light>
          I want to become an ACCA professional. Nothing here is claimed yet: the first stage is the one I am in today.
        </SectionHeading>
        <div className="mb-16 grid gap-8 text-offwhite/85 md:grid-cols-2">
          <Reveal><p className="max-w-prose text-lg leading-relaxed">My interest in accounting and finance comes from my Management studies, where I see how businesses plan, measure and decide.</p></Reveal>
          <Reveal delay={0.1}><p className="max-w-prose text-lg leading-relaxed">I also study Computer, because technology and business are closely linked. My long-term goal is to become an ACCA-qualified professional.</p></Reveal>
        </div>
        <ol className="grid gap-10 md:grid-cols-4 md:gap-6">
          {stages.map((s, i) => {
            const now = s.state === "Now";
            return (
              <li key={s.title} className="relative md:pt-8">
                <span className="absolute top-0 left-0 hidden h-px w-full bg-offwhite/20 md:block" aria-hidden="true" />
                <span className={`absolute top-[-6px] left-0 hidden h-3 w-3 rounded-full border md:block ${now ? "border-gold bg-gold" : "border-offwhite/50 bg-navy"}`} aria-hidden="true" />
                <Reveal delay={i * 0.12}>
                  <p className={`mb-2 text-sm ${now ? "font-semibold text-gold" : "text-offwhite/60"}`}>{s.state}</p>
                  <h3 className={`font-serif text-2xl ${now ? "text-offwhite" : "text-offwhite/80"}`}>{s.title}</h3>
                  <p className="mt-2 text-offwhite/70">{s.text}</p>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

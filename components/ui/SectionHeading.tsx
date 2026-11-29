import type { ReactNode } from "react";

export function SectionHeading({ id, title, children, light = false }: { id: string; title: string; children?: ReactNode; light?: boolean }) {
  return (
    <div className="mb-12 max-w-2xl md:mb-16">
      <h2 id={id} className={`font-serif text-4xl leading-tight md:text-5xl ${light ? "text-offwhite" : "text-navy"}`}>
        {title}
      </h2>
      <span className="mt-5 block h-px w-16 bg-gold" aria-hidden="true" />
      {children && <p className={`mt-5 text-lg leading-relaxed ${light ? "text-offwhite/80" : "text-slate"}`}>{children}</p>}
    </div>
  );
}

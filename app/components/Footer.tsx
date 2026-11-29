import { navLinks, personal } from "@/data/personalInfo";

export function Footer() {
  return (
    <footer className="bg-navy text-offwhite/80">
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <p className="font-serif text-2xl text-offwhite">{personal.name}</p>
            <a href={`mailto:${personal.email}`} className="mt-3 inline-block break-all hover:text-gold">{personal.email}</a>
          </div>
          <nav aria-label="Footer navigation">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
              {navLinks.map((l) => (<li key={l.id}><a href={`#${l.id}`} className="hover:text-gold">{l.label}</a></li>))}
            </ul>
          </nav>
          {personal.socials.length > 0 && (
            <ul className="space-y-2">
              {personal.socials.map((s) => (<li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-gold">{s.label}</a></li>))}
            </ul>
          )}
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-offwhite/15 pt-6 text-sm md:flex-row md:justify-between">
          <p>&copy; {new Date().getFullYear()} {personal.name}. All rights reserved.</p>
          <p>
            Made with care by{" "}
            <a href={personal.developer.url} target="_blank" rel="noopener noreferrer" className="text-gold underline underline-offset-4 hover:text-offwhite">{personal.developer.name}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

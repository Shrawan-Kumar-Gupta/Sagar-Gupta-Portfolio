"use client";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { categories, moments } from "@/data/gallery";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function PersonalLife() {
  const [filter, setFilter] = useState<string>("All");
  const [index, setIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const visible = filter === "All" ? moments : moments.filter((m) => m.category === filter);
  const tabs = ["All", ...categories.filter((c) => moments.some((m) => m.category === c))];

  const close = useCallback(() => {
    setIndex(null);
    lastFocus.current?.focus();
  }, []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + visible.length) % visible.length)), [visible.length]);

  useEffect(() => {
    if (index === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "Tab") {
        e.preventDefault();
        closeRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [index, close, step]);

  const current = index !== null ? visible[index] : null;

  return (
    <section id="moments" aria-labelledby="moments-title" className="bg-offwhite py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading id="moments-title" title="Personal Life">My daily life, in photographs. The images below are placeholders until real photos are added.</SectionHeading>

        <div className="mb-10 flex flex-wrap gap-3" role="group" aria-label="Filter photos by category">
          {tabs.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={filter === t}
              onClick={() => setFilter(t)}
              className={`border px-4 py-2 text-sm transition-colors ${filter === t ? "border-navy bg-navy text-offwhite" : "border-navy/25 text-navy hover:border-gold"}`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          {visible.map((m, i) => (
            <Reveal key={m.src} delay={(i % 3) * 0.08} className="mb-5 break-inside-avoid">
              <button
                type="button"
                onClick={(e) => {
                  lastFocus.current = e.currentTarget;
                  setIndex(i);
                }}
                className="group relative block w-full overflow-hidden bg-navy"
                aria-label={`Open photo: ${m.title}`}
              >
                <Image src={m.src} alt={m.alt} width={m.width} height={m.height} loading="lazy" sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 92vw" className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 translate-y-full bg-navy/90 px-4 py-3 text-left text-sm text-offwhite transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0">
                  {m.title}
                  <span className="block text-xs text-gold">{m.category}</span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {current && (
          <motion.div role="dialog" aria-modal="true" aria-label="Photo viewer" className="fixed inset-0 z-[90] flex items-center justify-center bg-navy/95 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} onClick={close}>
            <button ref={closeRef} type="button" onClick={close} aria-label="Close photo viewer" className="absolute top-4 right-4 p-3 text-offwhite hover:text-gold"><X size={28} /></button>
            {visible.length > 1 && (
              <>
                <button type="button" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); step(-1); }} className="absolute left-2 p-3 text-offwhite hover:text-gold md:left-6"><ChevronLeft size={36} /></button>
                <button type="button" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); step(1); }} className="absolute right-2 p-3 text-offwhite hover:text-gold md:right-6"><ChevronRight size={36} /></button>
              </>
            )}
            <AnimatePresence mode="wait">
              <motion.figure key={current.src} className="max-h-full max-w-4xl" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.25 }} onClick={(e) => e.stopPropagation()}>
                <Image src={current.src} alt={current.alt} width={current.width} height={current.height} sizes="90vw" className="max-h-[80vh] w-auto object-contain" />
                <figcaption className="mt-3 text-center text-offwhite">{current.title} <span className="text-gold">({index! + 1} of {visible.length})</span></figcaption>
              </motion.figure>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

"use client";
import { motion } from "motion/react";
import Image from "next/image";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 1.5 } } };
const item = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } } };

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden bg-navy pt-28 pb-20 md:pt-36 md:pb-28">
      <motion.div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full border border-gold/20" animate={{ y: [0, 18, 0] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }} aria-hidden="true" />
      <motion.div className="pointer-events-none absolute right-10 bottom-10 h-40 w-40 rounded-full border border-gold/20" animate={{ y: [0, -14, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[1.25fr_1fr]">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p variants={item} className="mb-5 text-lg text-gold">
            Sagar Kumar Gupta
          </motion.p>
          <motion.h1 id="hero-title" variants={item} className="font-serif text-4xl leading-[1.1] text-offwhite sm:text-5xl lg:text-6xl">
            Building My Future Through Learning, Ambition &amp; Purpose.
          </motion.h1>
          <motion.p variants={item} className="mt-7 max-w-xl text-lg leading-relaxed text-offwhite/80">
            Hello! I&apos;m Sagar Kumar Gupta, a management student with a strong interest in accounting, finance, business, and technology. Currently studying at Khwopa Secondary School, I am working towards my dream of becoming an ACCA professional.
          </motion.p>
          <motion.div variants={item} className="mt-10 flex flex-wrap gap-4">
            <a href="#education" className="bg-gold px-7 py-3.5 font-medium text-navy transition-colors duration-300 hover:bg-offwhite">
              Explore My Journey
            </a>
            <a href="#contact" className="border border-gold px-7 py-3.5 font-medium text-offwhite transition-colors duration-300 hover:bg-gold hover:text-navy">
              Get In Touch
            </a>
          </motion.div>
        </motion.div>

        <motion.div className="relative mx-auto w-full max-w-sm" initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }} animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }} transition={{ duration: 1.1, delay: 1.7, ease: [0.22, 1, 0.36, 1] }}>
          <div className="absolute inset-0 translate-x-4 translate-y-4 border border-gold" aria-hidden="true" />
          <div className="relative aspect-[3/4] border-4 border-offwhite bg-offwhite">
            <Image src="/images/profile/profile-placeholder.png" alt="Portrait of Sagar Kumar Gupta " fill priority sizes="(min-width: 1024px) 380px, 80vw" className="object-cover" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

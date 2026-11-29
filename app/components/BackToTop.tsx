"use client";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.a href="#home" aria-label="Back to top" className="fixed right-5 bottom-5 z-40 grid h-12 w-12 place-items-center border border-gold bg-navy text-gold transition-colors hover:bg-gold hover:text-navy" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}>
          <ArrowUp aria-hidden="true" size={20} />
        </motion.a>
      )}
    </AnimatePresence>
  );
}

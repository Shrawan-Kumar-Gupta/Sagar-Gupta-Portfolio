"use client";
import { Mail, MapPin, Phone } from "lucide-react";
import { useRef, useState } from "react";
import { personal } from "@/data/personalInfo";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Status = { kind: "idle" | "sending" | "success" | "error"; message?: string };
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Contact() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const loadedAt = useRef(Date.now());

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const next: Record<string, string> = {};
    if (data.name.trim().length < 2) next.name = "Enter your name (at least 2 characters).";
    if (!emailRe.test(data.email.trim())) next.email = "Enter a valid email address.";
    if (data.subject.trim().length < 3) next.subject = "Enter a subject (at least 3 characters).";
    if (data.message.trim().length < 10) next.message = "Write a message of at least 10 characters.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, elapsed: Date.now() - loadedAt.current }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Message could not be sent. Please try again.");
      setStatus({ kind: "success", message: "Message sent. Thank you, I will reply soon." });
      form.reset();
    } catch (err) {
      setStatus({ kind: "error", message: err instanceof Error ? err.message : "Message could not be sent. Please try again." });
    }
  }

  const field = "w-full border border-navy/25 bg-white px-4 py-3 text-navy placeholder:text-slate/60 focus:border-gold";
  const err = (k: string) => errors[k] && <p id={`${k}-err`} className="mt-1 text-sm text-red-700">{errors[k]}</p>;

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading id="contact-title" title="Contact">Questions or messages are welcome. Write below or reach me directly.</SectionHeading>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <h3 className="font-serif text-2xl text-navy">{personal.name}</h3>
            <ul className="mt-6 space-y-6">
              <li className="flex gap-4"><Mail aria-hidden="true" className="mt-1 shrink-0 text-gold" size={20} />
                <a href={`mailto:${personal.email}`} className="break-all text-navy underline decoration-gold underline-offset-4 hover:text-gold">{personal.email}</a></li>
              <li className="flex gap-4"><Phone aria-hidden="true" className="mt-1 shrink-0 text-gold" size={20} />
                <span className="flex flex-col gap-1">{personal.phones.map((p) => (
                  <a key={p} href={`tel:+977${p}`} className="text-navy underline decoration-gold underline-offset-4 hover:text-gold">{p}</a>
                ))}</span></li>
              <li className="flex gap-4"><MapPin aria-hidden="true" className="mt-1 shrink-0 text-gold" size={20} />
                <span className="text-slate"><span className="block font-medium text-navy">Current address</span>{personal.currentAddress}
                  <span className="mt-3 block font-medium text-navy">Permanent address</span>{personal.permanentAddress}</span></li>
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} noValidate className="space-y-5">
              <div>
                <label htmlFor="name" className="mb-1 block text-sm font-medium">Name</label>
                <input id="name" name="name" type="text" autoComplete="name" maxLength={100} required className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} />
                {err("name")}
              </div>
              <div>
                <label htmlFor="email" className="mb-1 block text-sm font-medium">Email</label>
                <input id="email" name="email" type="email" autoComplete="email" maxLength={200} required className={field} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} />
                {err("email")}
              </div>
              <div>
                <label htmlFor="subject" className="mb-1 block text-sm font-medium">Subject</label>
                <input id="subject" name="subject" type="text" maxLength={150} required className={field} aria-invalid={!!errors.subject} aria-describedby={errors.subject ? "subject-err" : undefined} />
                {err("subject")}
              </div>
              <div>
                <label htmlFor="message" className="mb-1 block text-sm font-medium">Message</label>
                <textarea id="message" name="message" rows={6} maxLength={3000} required className={field} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined} />
                {err("message")}
              </div>
              {/* Honeypot: hidden from people, bots tend to fill it in. */}
              <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                <label htmlFor="website">Leave this field empty</label>
                <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>
              <button type="submit" disabled={status.kind === "sending"} className="bg-navy px-8 py-3.5 font-medium text-offwhite transition-colors duration-300 hover:bg-gold hover:text-navy disabled:opacity-60">
                {status.kind === "sending" ? "Sending…" : "Send message"}
              </button>
              <p role="status" aria-live="polite" className={`min-h-6 ${status.kind === "success" ? "text-green-800" : "text-red-700"}`}>{status.message}</p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6";
import { SiGithub, SiX } from "react-icons/si";
import { siteContent } from "@/content/data";
import { GlowCard } from "@/components/GlowCard";
import { SplitReveal } from "@/components/SplitReveal";
import { MagneticButton } from "@/components/MagneticButton";
import { contactSchema } from "@/lib/validation";
import { cn } from "@/lib/utils";
import type { SocialLink } from "@/types/portfolio";

type SubmitState = "idle" | "loading" | "success" | "error";

function SocialIcon({ platform }: { platform: SocialLink["platform"] }) {
  switch (platform) {
    case "github":
      return <SiGithub className="h-4.5 w-4.5" />;
    case "linkedin":
      return <FaLinkedinIn className="h-4.5 w-4.5" />;
    case "twitter":
      return <SiX className="h-4 w-4" />;
    default:
      return <Mail className="h-4.5 w-4.5" />;
  }
}

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState(""); // honeypot
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<SubmitState>("idle");
  const [feedback, setFeedback] = useState("");
  const [copied, setCopied] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldErrors({});
    setFeedback("");

    const clientCheck = contactSchema.safeParse({ name, email, message, company });
    if (!clientCheck.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of clientCheck.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setFieldErrors(nextErrors);
      return;
    }

    setStatus("loading");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(clientCheck.data),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || !data.ok) {
        setStatus("error");
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setFeedback(data.error || "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setFeedback(data.message || "Message sent! I will get back to you shortly.");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error while sending. Please email me directly.");
    }
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(siteContent.brand.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard blocked
    }
  }

  return (
    <section
      id="contact"
      className="relative z-10 w-full scroll-mt-24 py-20 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[min(92vw,760px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(225,6,0,0.22),rgba(255,61,0,0.08)_46%,transparent_72%)] blur-3xl"
      />

      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6">
        {/* Heading */}
        <div className="mb-10 text-center">
          <span className="eyebrow text-[#ff6a00]">{siteContent.contact.eyebrow}</span>
          <SplitReveal
            text={siteContent.contact.heading}
            as="h2"
            mode="chars"
            stagger={0.035}
            className="font-display mx-auto mt-3 flex justify-center text-[clamp(3.2rem,8.5vw,6.8rem)] leading-[0.9] text-white uppercase"
          />
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-neutral-300 sm:text-base">
            {siteContent.contact.subheading}
          </p>
        </div>

        {/* Centered Red-Tinted Glass Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <GlowCard variant="red" className="rounded-3xl p-6 sm:p-10">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Honeypot field hidden from real users */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-company">Company</label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="eyebrow mb-2 block text-[10px] text-neutral-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Alex Morgan"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={Boolean(fieldErrors.name)}
                    className={cn(
                      "w-full rounded-2xl border bg-black/55 px-4 py-3.5 text-sm text-white placeholder-neutral-500 transition-all focus:border-[#ff2a2a] focus:bg-black/75 focus:shadow-[0_0_20px_rgba(225,6,0,0.28)] focus:outline-none",
                      fieldErrors.name ? "border-[#ff2a2a]" : "border-white/15"
                    )}
                  />
                  {fieldErrors.name && (
                    <p className="mt-1.5 text-xs text-[#ff6a6a]">{fieldErrors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="eyebrow mb-2 block text-[10px] text-neutral-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={Boolean(fieldErrors.email)}
                    className={cn(
                      "w-full rounded-2xl border bg-black/55 px-4 py-3.5 text-sm text-white placeholder-neutral-500 transition-all focus:border-[#ff2a2a] focus:bg-black/75 focus:shadow-[0_0_20px_rgba(225,6,0,0.28)] focus:outline-none",
                      fieldErrors.email ? "border-[#ff2a2a]" : "border-white/15"
                    )}
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-[#ff6a6a]">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="eyebrow mb-2 block text-[10px] text-neutral-300"
                >
                  Project Details
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your building project, MEP scope, and timeline..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  aria-invalid={Boolean(fieldErrors.message)}
                  className={cn(
                    "w-full resize-y rounded-2xl border bg-black/55 px-4 py-3.5 text-sm text-white placeholder-neutral-500 transition-all focus:border-[#ff2a2a] focus:bg-black/75 focus:shadow-[0_0_20px_rgba(225,6,0,0.28)] focus:outline-none",
                    fieldErrors.message ? "border-[#ff2a2a]" : "border-white/15"
                  )}
                />
                {fieldErrors.message && (
                  <p className="mt-1.5 text-xs text-[#ff6a6a]">{fieldErrors.message}</p>
                )}
              </div>

              {/* Status Feedback */}
              {feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={cn(
                    "flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm",
                    status === "success"
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
                      : "border-[#ff2a2a]/45 bg-[#e10600]/12 text-red-200"
                  )}
                >
                  {status === "success" && <CheckCircle2 className="h-4.5 w-4.5 shrink-0" />}
                  <span>{feedback}</span>
                </div>
              )}

              {/* Submit Row */}
              <div className="flex flex-col items-center justify-between gap-4 pt-2 sm:flex-row">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.1em] text-neutral-400">
                  <Clock className="h-3.5 w-3.5 text-[#ff6a00]" />
                  {siteContent.contact.responseTime}
                </span>

                <MagneticButton strength={0.2}>
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className={cn(
                      "btn-shimmer inline-flex min-w-[200px] items-center justify-center gap-2 rounded-full px-8 py-4 text-xs font-bold tracking-[0.18em] text-white uppercase transition-all disabled:cursor-not-allowed disabled:opacity-75",
                      status === "success"
                        ? "bg-gradient-to-r from-emerald-600 to-emerald-500 shadow-[0_0_28px_rgba(16,185,129,0.5)]"
                        : "bg-gradient-to-r from-[#e10600] via-[#ff2a2a] to-[#ff5500] shadow-[0_0_32px_rgba(225,6,0,0.6)] hover:shadow-[0_0_46px_rgba(255,42,42,0.88)]"
                    )}
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : status === "success" ? (
                      <>
                        <Check className="h-4 w-4" />
                        Message Sent
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>
                </MagneticButton>
              </div>
            </form>

            {/* Direct Info & Socials */}
            <div className="mt-8 grid gap-5 border-t border-white/10 pt-7 sm:grid-cols-2">
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="group inline-flex items-center gap-2.5 text-sm font-medium text-white transition-colors hover:text-[#ff6a00]"
                >
                  <Mail className="h-4 w-4 text-[#ff2a2a]" />
                  <span>{siteContent.brand.email}</span>
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-neutral-500 group-hover:text-white" />
                  )}
                </button>
                <p className="flex items-center gap-2.5 text-sm text-neutral-400">
                  <MapPin className="h-4 w-4 text-[#ff2a2a]" />
                  {siteContent.brand.location} • {siteContent.brand.timezone}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 sm:justify-end">
                {siteContent.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.platform === "email" ? undefined : "_blank"}
                    rel={social.platform === "email" ? undefined : "noreferrer"}
                    aria-label={social.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-neutral-200 transition-all hover:-translate-y-0.5 hover:border-[#ff2a2a] hover:bg-[#e10600]/20 hover:text-white hover:shadow-[0_0_20px_rgba(225,6,0,0.45)]"
                  >
                    <SocialIcon platform={social.platform} />
                  </a>
                ))}
              </div>
            </div>
          </GlowCard>
        </motion.div>
      </div>
    </section>
  );
}

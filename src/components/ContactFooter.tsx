"use client";

import { ArrowUpRight, Mail } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { RevealBlock, RevealText, SectionLabel } from "./MotionPrimitives";

const CONTACT_LINKS = [
  {
    label: "Email",
    value: PERSONAL_INFO.email,
    href: `mailto:${PERSONAL_INFO.email}`,
    external: false,
  },
  {
    label: "X / Twitter",
    value: PERSONAL_INFO.handle,
    href: PERSONAL_INFO.socials.x,
    external: true,
  },
  {
    label: "GitHub",
    value: "github.com/sujallgarg",
    href: PERSONAL_INFO.socials.github,
    external: true,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/sujal-garg-b2a820373",
    href: PERSONAL_INFO.socials.linkedin,
    external: true,
  },
] as const;

export function ContactFooter() {
  const year = 2026;

  return (
    <footer id="contact" className="hairline-t bg-background">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 pt-20 sm:pt-28 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 sm:pb-20">
          <div className="lg:col-span-7">
            <SectionLabel label="Contact" className="mb-5" />
            <RevealText
              as="h2"
              className="font-serif text-3xl sm:text-5xl font-normal tracking-tight leading-[1.08] text-foreground mb-6"
            >
              Have an interesting problem?{" "}
              <span className="italic text-muted">
                Let&apos;s build something.
              </span>
            </RevealText>

            <RevealText
              as="p"
              delay={0.08}
              className="max-w-xl text-base sm:text-lg leading-relaxed text-muted mb-8"
            >
              Always interested in meeting builders, founders and people working
              on interesting ideas.
            </RevealText>

            <RevealBlock delay={0.14}>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="group inline-flex items-center gap-3 bg-foreground text-background px-6 py-3.5 font-mono text-xs uppercase tracking-[0.14em] transition-colors hover:bg-accent"
              >
                <Mail className="h-4 w-4" />
                <span>{PERSONAL_INFO.email}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </RevealBlock>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-end">
            <RevealBlock delay={0.1}>
              <div className="border border-border divide-y divide-border bg-surface/40">
                {CONTACT_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="group flex items-center justify-between px-5 py-4 transition-colors hover:bg-surface"
                  >
                    <div>
                      <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                        {link.label}
                      </span>
                      <span className="text-sm sm:text-[15px] font-medium text-foreground">
                        {link.value}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-muted transition-all duration-200 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ))}
              </div>
            </RevealBlock>
          </div>
        </div>

        <div className="hairline-t pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-xs text-muted">
          <p>
            {PERSONAL_INFO.name} &copy; {year}
          </p>
          <p>Designed with curiosity. Built with code.</p>
        </div>
      </div>
    </footer>
  );
}

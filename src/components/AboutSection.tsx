"use client";

import { MapPin } from "lucide-react";
import { ABOUT_COPY, PERSONAL_INFO, SKILL_GROUPS } from "@/data/portfolio";
import { RevealBlock, RevealText, SectionLabel } from "./MotionPrimitives";

export function AboutSection() {
  return (
    <section id="about" className="hairline-t py-20 sm:py-28 bg-background">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionLabel label="About" className="mb-5" />
            <RevealText
              as="h2"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal tracking-tight leading-[1.12] text-foreground mb-6"
            >
              Developer by skill.{" "}
              <span className="italic text-muted">Builder by curiosity.</span>
            </RevealText>

            <RevealBlock delay={0.1}>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-muted border border-border bg-surface px-3 py-1.5">
                <MapPin className="h-3.5 w-3.5 text-accent" />
                <span>
                  {PERSONAL_INFO.location} · {PERSONAL_INFO.role}
                </span>
              </div>
            </RevealBlock>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <RevealText
              as="p"
              delay={0.05}
              className="text-xl sm:text-2xl font-normal leading-snug tracking-tight text-foreground"
            >
              I build products, experiment with ideas, and turn problems into
              software.
            </RevealText>

            {ABOUT_COPY.paragraphs.map((paragraph, idx) => (
              <RevealText
                key={idx}
                as="p"
                delay={0.1 + idx * 0.06}
                className="text-base leading-relaxed text-muted"
              >
                {paragraph}
              </RevealText>
            ))}
          </div>
        </div>

        <RevealBlock delay={0.15} className="mt-16 hairline-t pt-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-8">
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              Technical Stack &amp; Capabilities
            </h3>
            <span className="font-mono text-xs text-muted">
              06 Disciplines
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border border-border divide-y sm:divide-y-0 bg-surface/40">
            {SKILL_GROUPS.map((group, index) => (
              <div
                key={group.category}
                className={`p-6 sm:p-7 border-border ${
                  index % 3 !== 2 ? "lg:border-r" : ""
                } ${index < 3 ? "lg:border-b" : ""} ${
                  index % 2 === 0 ? "sm:border-r lg:border-r-0" : ""
                } ${index < 4 ? "sm:border-b lg:border-b-0" : ""}`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-foreground font-medium">
                    {group.category}
                  </span>
                  <span className="font-mono text-[11px] text-accent">
                    0{index + 1}
                  </span>
                </div>

                <ul className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="border border-border bg-background px-2.5 py-1 font-mono text-xs text-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}

"use client";

import { ArrowUpRight } from "lucide-react";
import { BUILDING_IN_PUBLIC, PERSONAL_INFO } from "@/data/portfolio";
import { RevealBlock, RevealText, SectionLabel } from "./MotionPrimitives";

export function BuildingInPublic() {
  return (
    <section
      id="building-in-public"
      className="hairline-t py-20 sm:py-28 bg-background"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-14">
          <div className="lg:col-span-7">
            <SectionLabel label="Building in Public" className="mb-5" />
            <RevealText
              as="h2"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal tracking-tight leading-[1.12] text-foreground"
            >
              Building in public.{" "}
              <span className="italic text-muted">
                Learning in real time.
              </span>
            </RevealText>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-between gap-6">
            <RevealText
              as="p"
              delay={0.08}
              className="text-base leading-relaxed text-muted lg:text-right"
            >
              I&apos;ve built multiple projects, launched them and learned an
              important lesson: building software is only one part of building
              a business. Getting people to care is much harder.
            </RevealText>

            <RevealBlock delay={0.14}>
              <a
                href={PERSONAL_INFO.socials.x}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 border border-border bg-surface px-4 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
              >
                <span>Follow on X ({PERSONAL_INFO.handle})</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </RevealBlock>
          </div>
        </div>

        <RevealBlock delay={0.12}>
          <div className="grid grid-cols-1 md:grid-cols-3 border border-border divide-y md:divide-y-0 md:divide-x divide-border bg-surface/50">
            {BUILDING_IN_PUBLIC.map((theme) => (
              <article
                key={theme.id}
                className="p-7 sm:p-8 flex flex-col justify-between gap-6 transition-colors hover:bg-surface"
              >
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent mb-4">
                    {theme.label}
                  </p>
                  <h3 className="font-serif text-2xl font-normal tracking-tight text-foreground mb-3">
                    {theme.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-muted">
                    {theme.description}
                  </p>
                </div>

                <div className="hairline-t pt-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                  <span>Open Log</span>
                  <span aria-hidden="true" className="text-accent">
                    /
                  </span>
                </div>
              </article>
            ))}
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}

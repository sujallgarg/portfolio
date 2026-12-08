"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ADDITIONAL_EXPERIMENTS } from "@/data/portfolio";
import { RevealBlock, SectionLabel } from "@/components/MotionPrimitives";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ExperimentsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="experiments"
      className="hairline-b bg-surface/50 py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <RevealBlock className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <SectionLabel index="02" label="Additional Experiments" />
            <h2 className="mt-4 font-sans text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl">
              Smaller builds, prototypes &amp; explorations.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Focused side projects and technical experiments shipped to test new
            interfaces, AI agents, and web primitives.
          </p>
        </RevealBlock>

        <div className="hairline-t">
          {ADDITIONAL_EXPERIMENTS.map((experiment, idx) => {
            const indexLabel = String(idx + 1).padStart(2, "0");
            const isLive = experiment.status === "Live";

            const rowContent = (
              <div className="group grid grid-cols-1 gap-4 py-6 hairline-b transition-colors hover:bg-background/70 md:grid-cols-12 md:items-center md:gap-6 md:px-3">
                {/* Index + Title + Status */}
                <div className="flex items-start gap-4 md:col-span-4">
                  <span className="mt-1 font-mono text-xs text-muted">
                    {indexLabel}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-sans text-lg font-medium tracking-[-0.01em] text-foreground">
                        {experiment.name}
                      </h3>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full ${
                            isLive ? "bg-accent" : "bg-muted/60"
                          }`}
                        />
                        {experiment.status}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                      {experiment.category}
                    </p>
                  </div>
                </div>

                {/* Summary + Tech tags */}
                <div className="md:col-span-5">
                  <p className="text-sm leading-relaxed text-muted">
                    {experiment.summary}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {experiment.tech.map((item) => (
                      <span
                        key={item}
                        className="border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Real Links */}
                <div className="flex items-center gap-4 md:col-span-3 md:justify-end">
                  {experiment.liveUrl && (
                    <a
                      href={experiment.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href={experiment.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-muted underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            );

            if (shouldReduceMotion) {
              return <div key={experiment.id}>{rowContent}</div>;
            }

            return (
              <motion.div
                key={experiment.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: EDITORIAL_EASE,
                }}
              >
                {rowContent}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

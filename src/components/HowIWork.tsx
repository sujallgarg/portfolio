"use client";

import { motion, useReducedMotion } from "framer-motion";
import { HOW_I_WORK } from "@/data/portfolio";
import { RevealText, SectionLabel } from "./MotionPrimitives";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HowIWork() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="how-i-work"
      className="hairline-t py-20 sm:py-28 bg-surface/50"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="max-w-2xl mb-14">
          <SectionLabel label="Process" className="mb-5" />
          <RevealText
            as="h2"
            className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal tracking-tight leading-[1.12] text-foreground"
          >
            How I work.{" "}
            <span className="italic text-muted">
              From first question to live iteration.
            </span>
          </RevealText>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-border divide-y sm:divide-y-0 sm:divide-x divide-border bg-background">
          {HOW_I_WORK.map((item, idx) => {
            const content = (
              <div className="p-7 sm:p-8 h-full flex flex-col justify-between gap-8 group">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-accent font-medium">
                      {item.step} — {item.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-border transition-colors group-hover:bg-accent"
                    />
                  </div>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>

                <div className="hairline-t pt-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                    Phase {item.step}
                  </span>
                </div>
              </div>
            );

            if (shouldReduceMotion) {
              return (
                <div
                  key={item.step}
                  className={idx < 2 ? "sm:border-b lg:border-b-0 border-border" : ""}
                >
                  {content}
                </div>
              );
            }

            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.1,
                  ease: EDITORIAL_EASE,
                }}
                className={idx < 2 ? "sm:border-b lg:border-b-0 border-border" : ""}
              >
                {content}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

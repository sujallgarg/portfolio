"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowRight, MapPin } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const handleScrollTo = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({
        behavior: shouldReduceMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  const motionProps = (delay: number, yOffset = 16) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: yOffset },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.6,
            delay,
            ease: EDITORIAL_EASE,
          },
        };

  return (
    <section
      id="top"
      className="relative overflow-hidden hairline-b bg-background"
    >
      {/* Subtle Swiss grid & crosshair detail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-6xl px-6 sm:px-8"
      >
        <div className="relative h-full w-full">
          <span className="absolute right-0 top-8 hidden font-mono text-xs text-border select-none md:block">
            +
          </span>
          <span className="absolute bottom-8 right-0 hidden font-mono text-xs text-border select-none md:block">
            +
          </span>
          <div className="absolute inset-y-0 right-1/4 hidden w-px bg-border/40 lg:block" />
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl px-6 pt-14 pb-20 sm:px-8 md:pt-20 md:pb-24">
        {/* Eyebrow + Location bar */}
        <motion.div
          {...motionProps(0, 10)}
          className="mb-8 flex flex-wrap items-center justify-between gap-4 pb-5 hairline-b"
        >
          <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted sm:text-xs">
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
            />
            <span>{PERSONAL_INFO.subRoles.join(" | ")}</span>
          </div>

          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted sm:text-xs">
            <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>{PERSONAL_INFO.location}</span>
          </div>
        </motion.div>

        {/* Main Headline */}
        <div className="max-w-4xl">
          <h1 className="font-sans text-4xl font-semibold tracking-[-0.03em] leading-[1.06] text-foreground sm:text-5xl md:text-6xl lg:text-[4.25rem]">
            <motion.span {...motionProps(0.06, 18)} className="block">
              I build things. Some work.
            </motion.span>
            <motion.span {...motionProps(0.14, 18)} className="block">
              Some don&apos;t.{" "}
              <span className="font-serif font-normal italic text-foreground">
                I keep building.
              </span>
            </motion.span>
          </h1>

          {/* Supporting copy */}
          <motion.p
            {...motionProps(0.24, 16)}
            className="mt-7 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl"
          >
            Independent product builder exploring AI, SaaS and software. Turning
            ideas into real products, one experiment at a time.
          </motion.p>

          {/* Short editorial sub-line */}
          <motion.p
            {...motionProps(0.32, 12)}
            className="mt-4 font-serif text-base italic text-foreground/85 sm:text-lg"
          >
            &ldquo;I don&apos;t just write code. I build, launch, experiment and
            learn.&rdquo;
          </motion.p>

          {/* Sequential CTA Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <motion.div {...motionProps(0.38, 12)}>
              <a
                href="#work"
                onClick={(e) => handleScrollTo(e, "work")}
                className="group inline-flex items-center gap-2.5 bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <span>Explore my work</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </motion.div>

            <motion.div {...motionProps(0.45, 12)}>
              <a
                href="#contact"
                onClick={(e) => handleScrollTo(e, "contact")}
                className="group inline-flex items-center gap-2.5 border border-border bg-surface/60 px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-foreground hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <span>Let&apos;s connect</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

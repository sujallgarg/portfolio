"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SELECTED_WORK, type SelectedProject } from "@/data/portfolio";
import {
  RevealBlock,
  RevealText,
  SectionLabel,
} from "@/components/MotionPrimitives";
import { BrowserFrame } from "@/components/BrowserFrame";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function StatusPill({ status }: { status: SelectedProject["status"] }) {
  const isLive = status === "Live";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] ${
        isLive
          ? "border-accent/25 bg-accent/5 text-accent"
          : "border-border bg-surface text-muted"
      }`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${
          isLive ? "bg-accent-bright" : "bg-muted/60"
        }`}
      />
      <span>{status}</span>
    </span>
  );
}

interface ProjectShowcaseProps {
  project: SelectedProject;
  position: number;
  total: number;
}

function ProjectShowcase({ project, position, total }: ProjectShowcaseProps) {
  const shouldReduceMotion = useReducedMotion();
  // 1-based position: odd (1, 3, 5) => info left, frame right; even (2, 4) => frame left, info right
  const isEvenPosition = position % 2 === 0;
  const totalFormatted = String(total).padStart(2, "0");
  const indexLabel = `${project.index} / ${totalFormatted}`;

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.07,
      },
    },
  };

  const itemVariants = shouldReduceMotion
    ? {
        hidden: { opacity: 1, y: 0 },
        visible: { opacity: 1, y: 0 },
      }
    : {
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: EDITORIAL_EASE },
        },
      };

  return (
    <article
      aria-labelledby={`project-title-${project.id}`}
      className="hairline-t py-16 sm:py-24 lg:py-28"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Product Story & Metadata Column */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className={`order-1 lg:col-span-5 ${
            isEvenPosition ? "lg:order-2" : "lg:order-1"
          }`}
        >
          {/* Animated Index / Category Header */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em]">
              <span className="font-medium text-accent">{indexLabel}</span>
              <span className="text-border" aria-hidden="true">
                /
              </span>
              <span className="text-muted">{project.category}</span>
            </div>
            <StatusPill status={project.status} />
          </motion.div>

          {/* Product Name */}
          <motion.h3
            variants={itemVariants}
            id={`project-title-${project.id}`}
            className="mt-5 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]"
          >
            {project.name}
          </motion.h3>

          {/* Short Hook Description */}
          <motion.p
            variants={itemVariants}
            className="mt-4 text-base font-medium leading-relaxed text-foreground/90 sm:text-lg"
          >
            {project.tagline}
          </motion.p>

          {/* Detailed Story: What I built and why */}
          <motion.div variants={itemVariants} className="mt-4 space-y-4">
            <p className="text-sm leading-relaxed text-muted sm:text-[15px]">
              {project.summary}
            </p>
            {project.highlights.length > 0 && (
              <ul className="space-y-2 border-l border-border pl-4">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="text-xs leading-relaxed text-muted sm:text-[13px]"
                  >
                    {highlight}
                  </li>
                ))}
              </ul>
            )}
          </motion.div>

          {/* Role */}
          <motion.div
            variants={itemVariants}
            className="mt-6 flex items-baseline gap-3 border-t border-border pt-4"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              Role
            </span>
            <span className="text-sm font-medium text-foreground">
              {project.role}
            </span>
          </motion.div>

          {/* Technologies */}
          <motion.div variants={itemVariants} className="mt-4">
            <span className="sr-only">Technologies used</span>
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-muted transition-colors duration-200 hover:border-foreground/30 hover:text-foreground"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Actions: Live URL & GitHub */}
          {(project.liveUrl || project.githubUrl) && (
            <motion.div
              variants={itemVariants}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-all duration-300 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span>{project.ctaLabel ?? `Visit ${project.name}`}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-all duration-300 hover:border-foreground/50 hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4 text-muted transition-colors duration-300 group-hover:text-foreground"
                  >
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
                  </svg>
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                </a>
              )}
            </motion.div>
          )}
        </motion.div>

        {/* Browser Frame Column */}
        <RevealBlock
          delay={0.08}
          className={`order-2 lg:col-span-7 ${
            isEvenPosition ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <BrowserFrame project={project} priority={position === 1} />
        </RevealBlock>
      </div>
    </article>
  );
}

export function SelectedWork() {
  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-8 sm:py-28 lg:px-12"
    >
      <div className="mb-12 flex flex-col justify-between gap-6 sm:mb-16 md:flex-row md:items-end">
        <div>
          <SectionLabel index="01" label="Selected Work" />
          <RevealText
            as="h2"
            delay={0.06}
            className="mt-4 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            <span id="selected-work-heading">
              Products shipped from zero to production.
            </span>
          </RevealText>
        </div>

        <RevealText
          as="p"
          delay={0.12}
          className="max-w-md text-sm leading-relaxed text-muted sm:text-base"
        >
          Five focused builds across multi-agent AI simulation, voice
          intelligence, competitive monitoring, community products, and
          interactive browser physics.
        </RevealText>
      </div>

      <div>
        {SELECTED_WORK.map((project, idx) => (
          <ProjectShowcase
            key={project.id}
            project={project}
            position={idx + 1}
            total={SELECTED_WORK.length}
          />
        ))}
      </div>
    </section>
  );
}

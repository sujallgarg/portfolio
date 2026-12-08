"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import type { SelectedProject } from "@/data/portfolio";

interface BrowserFrameProps {
  project: SelectedProject;
  priority?: boolean;
}

function formatDisplayUrl(project: SelectedProject): string {
  if (project.liveUrl) {
    return project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");
  }
  if (project.id === "cognify") {
    return "cognify.internal / monitor";
  }
  if (project.id === "roast-arena") {
    return "roast-arena.app / matchup";
  }
  return `${project.id}.app`;
}

function CognifyPreview() {
  const rows = [
    {
      competitor: "Linear",
      signal: "Pricing Tier",
      change: "Added Enterprise AI Seat",
      delta: "+$12 / seat",
      status: "Detected",
    },
    {
      competitor: "Vercel",
      signal: "Positioning",
      change: "Hero shifted to AI Cloud",
      delta: "Copy diff",
      status: "Verified",
    },
    {
      competitor: "Cursor",
      signal: "Changelog",
      change: "Background Agents v2",
      delta: "Major release",
      status: "Synthesized",
    },
    {
      competitor: "Notion",
      signal: "Packaging",
      change: "Bundled Q&A into Plus",
      delta: "Tier shift",
      status: "Detected",
    },
  ];

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#FAF9F6] p-4 sm:p-6 text-[#111111]">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E2DC] pb-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#525252]">
              Signal Diff Monitor
            </p>
            <h4 className="mt-0.5 font-serif text-base sm:text-lg font-medium tracking-tight">
              Competitor Positioning &amp; Pricing Feed
            </h4>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E2DC] bg-[#F6F4EF] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#525252]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#525252]" />
            UI Preview · Concept
          </span>
        </div>

        <div className="mt-3 overflow-hidden rounded-md border border-[#E5E2DC] bg-white">
          <div className="grid grid-cols-12 border-b border-[#E5E2DC] bg-[#F6F4EF] px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-[#525252]">
            <span className="col-span-3">Target</span>
            <span className="col-span-3">Signal</span>
            <span className="col-span-4">Detected Shift</span>
            <span className="col-span-2 text-right">Delta</span>
          </div>
          <div className="divide-y divide-[#E5E2DC]">
            {rows.map((row) => (
              <div
                key={row.competitor}
                className="grid grid-cols-12 items-center px-3 py-2.5 text-xs"
              >
                <span className="col-span-3 font-medium text-[#111111]">
                  {row.competitor}
                </span>
                <span className="col-span-3 font-mono text-[11px] text-[#525252]">
                  {row.signal}
                </span>
                <span className="col-span-4 truncate pr-2 text-[#111111]">
                  {row.change}
                </span>
                <span className="col-span-2 text-right font-mono text-[10px] text-[#15803D]">
                  {row.delta}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[#E5E2DC] pt-2.5 font-mono text-[10px] text-[#525252]">
        <span>Pipeline: Next.js · Node · PostgreSQL</span>
        <span>Automated Briefs · Archived Experiment</span>
      </div>
    </div>
  );
}

function RoastArenaPreview() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#FAF9F6] p-4 sm:p-6 text-[#111111]">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E2DC] pb-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#15803D]">
              1v1 Matchup
            </span>
            <span className="text-[#E5E2DC]">/</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#525252]">
              Landing Page Roast
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E2DC] bg-[#F6F4EF] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#525252]">
            UI Preview · Prototype
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-md border border-[#E5E2DC] bg-white p-3.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#525252]">
                Contender A
              </span>
              <span className="font-mono text-xs font-semibold text-[#15803D]">
                62%
              </span>
            </div>
            <p className="mt-1.5 font-serif text-base font-medium">
              SaaS Hero Builder
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#525252]">
              &ldquo;Uses &lsquo;AI-powered&rsquo; four times above the fold
              without showing what the product actually does.&rdquo;
            </p>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#F6F4EF]">
              <div className="h-full w-[62%] rounded-full bg-[#15803D]" />
            </div>
          </div>

          <div className="rounded-md border border-[#E5E2DC] bg-white p-3.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#525252]">
                Contender B
              </span>
              <span className="font-mono text-xs font-semibold text-[#525252]">
                38%
              </span>
            </div>
            <p className="mt-1.5 font-serif text-base font-medium">
              Cloud Ops Suite
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#525252]">
              &ldquo;Pricing page requires booking a discovery call just to
              learn if there is a free tier.&rdquo;
            </p>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#F6F4EF]">
              <div className="h-full w-[38%] rounded-full bg-[#111111]/45" />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-md border border-[#E5E2DC] bg-[#F6F4EF] px-3 py-2 font-mono text-[10px] text-[#525252]">
        <span>AI Roast Assistant · Tone: Sharp Editorial</span>
        <span className="text-[#111111]">B2B Analytics · Prototype</span>
      </div>
    </div>
  );
}

export function BrowserFrame({ project, priority = false }: BrowserFrameProps) {
  const shouldReduceMotion = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });

  const frameY = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const mediaScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.04, 1.0, 1.03]);

  const displayUrl = formatDisplayUrl(project);
  const isLive = project.status === "Live";

  return (
    <div ref={frameRef} className="relative w-full">
      <motion.div
        style={shouldReduceMotion ? undefined : { y: frameY }}
        className="group relative overflow-hidden rounded-xl border border-border bg-surface shadow-[0_12px_36px_-18px_rgba(17,17,17,0.14)] transition-shadow duration-500 hover:shadow-[0_20px_48px_-20px_rgba(17,17,17,0.2)] will-change-transform"
      >
        {/* Minimal Swiss Browser Top Bar */}
        <div className="flex items-center justify-between border-b border-border bg-background/95 px-4 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full border border-border bg-surface" />
            <span className="h-2 w-2 rounded-full border border-border bg-surface" />
            <span className="h-2 w-2 rounded-full border border-border bg-surface" />
          </div>

          <div className="mx-3 flex min-w-0 items-center gap-2 rounded-md border border-border/80 bg-surface/70 px-3 py-0.5">
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                isLive ? "bg-accent-bright" : "bg-muted/50"
              }`}
            />
            <span className="truncate font-mono text-[11px] tracking-tight text-muted">
              {displayUrl}
            </span>
          </div>

          <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.12em] text-muted sm:inline-block">
            {project.screenshot ? "Live Capture" : "UI Preview"}
          </span>
        </div>

        {/* Viewport Area */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
          {project.screenshot ? (
            <motion.div
              style={shouldReduceMotion ? undefined : { scale: mediaScale }}
              className="relative h-full w-full will-change-transform"
            >
              <Image
                src={project.screenshot}
                alt={`${project.name} product interface screenshot`}
                fill
                priority={priority}
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.015]"
              />
            </motion.div>
          ) : project.id === "cognify" ? (
            <CognifyPreview />
          ) : (
            <RoastArenaPreview />
          )}
        </div>
      </motion.div>
    </div>
  );
}

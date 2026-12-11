"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

declare global {
  interface Window {
    __motionReady?: boolean;
  }
}

/**
 * Motion layer: curtain intro, smooth scroll, scroll-driven reveals, marquee,
 * custom cursor, magnetic buttons and the floating project preview.
 */
export function Motion() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.__motionReady = true;
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      root.classList.remove("js");
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.1 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>("a[data-scroll]");
      const hash = a?.getAttribute("href");
      if (!a || !hash?.startsWith("#")) return;
      const target = document.querySelector<HTMLElement>(hash);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { duration: 1.6 });
      history.replaceState(null, "", hash);
    };
    document.addEventListener("click", onClick);

    const cleanups: (() => void)[] = [];
    const ctx = gsap.context(() => {
      /* ---------- Intro ---------- */
      const intro = gsap.timeline({ defaults: { ease: "expo.out" }, onComplete: () => root.classList.remove("js") });
      intro
        .fromTo(".curtain b", { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.8 })
        .fromTo(".curtain .mono", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, "<0.1")
        .to(".curtain", { clipPath: "inset(0 0 100% 0)", duration: 1, ease: "expo.inOut" }, "+=0.25")
        .fromTo(
          ".hero-name .ch",
          { yPercent: 115, autoAlpha: 1 },
          { yPercent: 0, autoAlpha: 1, duration: 1.3, stagger: 0.045 },
          "-=0.55",
        )
        .fromTo(".hero .rise", { y: 28, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.1, stagger: 0.08 }, "-=1");

      /* ---------- Hero exit ---------- */
      gsap.to(".hero-inner", {
        yPercent: -12,
        autoAlpha: 0.15,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".net", {
        yPercent: 25,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });

      /* ---------- Masked line reveals ---------- */
      gsap.utils.toArray<HTMLElement>("main .mask > span, .contact .mask > span").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 1.2,
            ease: "expo.out",
            scrollTrigger: { trigger: el.parentElement, start: "top 88%", once: true },
          },
        );
      });

      /* ---------- Fade-up reveals ---------- */
      gsap.set(".reveal", { y: 36, autoAlpha: 0 });
      ScrollTrigger.batch(".reveal", {
        start: "top 90%",
        once: true,
        onEnter: (els) =>
          gsap.to(els, { y: 0, autoAlpha: 1, duration: 1, ease: "expo.out", stagger: 0.08, clearProps: "transform" }),
      });

      /* ---------- Statement: words light up while scrolling ---------- */
      gsap.to(".statement .w", {
        opacity: 1,
        stagger: 0.1,
        ease: "none",
        scrollTrigger: { trigger: ".statement .line", start: "top 80%", end: "bottom 40%", scrub: true },
      });

      /* ---------- Project media: wipe in + parallax ---------- */
      gsap.utils.toArray<HTMLElement>(".media").forEach((m) => {
        gsap.fromTo(
          m,
          { clipPath: "inset(18% 8% 18% 8% round 18px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 18px)",
            ease: "none",
            scrollTrigger: { trigger: m, start: "top 95%", end: "top 40%", scrub: true },
          },
        );
        const img = m.querySelector("img");
        if (img)
          gsap.fromTo(
            img,
            { scale: 1.18, yPercent: -6 },
            {
              scale: 1.04,
              yPercent: 4,
              ease: "none",
              scrollTrigger: { trigger: m, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
      });

      /* ---------- Marquee: constant drift, speeds up with scroll ---------- */
      const loops = gsap.utils.toArray<HTMLElement>(".track").map((t) => {
        const dir = Number(t.dataset.dir || -1);
        return gsap.fromTo(
          t,
          { xPercent: dir < 0 ? 0 : -50 },
          { xPercent: dir < 0 ? -50 : 0, duration: 45, ease: "none", repeat: -1 },
        );
      });
      ScrollTrigger.create({
        trigger: ".marquee",
        start: "top bottom",
        end: "bottom top",
        onUpdate: (s) => {
          const boost = 1 + Math.min(Math.abs(s.getVelocity()) / 400, 6);
          loops.forEach((l) => gsap.to(l, { timeScale: boost, duration: 0.2, overwrite: true }));
          loops.forEach((l) => gsap.to(l, { timeScale: 1, duration: 1.2, delay: 0.25, ease: "power2.out" }));
        },
      });

      /* ---------- Footer name fills in ---------- */
      gsap.fromTo(
        ".big-name",
        { backgroundSize: "0% 100%" },
        {
          backgroundSize: "100% 100%",
          ease: "none",
          scrollTrigger: { trigger: ".big-name", start: "top bottom", end: "bottom bottom", scrub: true },
        },
      );

      /* ---------- Pointer-only effects ---------- */
      const mm = gsap.matchMedia();
      mm.add("(hover: hover) and (pointer: fine)", () => {
        const d = dot.current!;
        const r = ring.current!;
        const label = r.querySelector("span")!;
        const dx = gsap.quickTo(d, "x", { duration: 0.12, ease: "power3" });
        const dy = gsap.quickTo(d, "y", { duration: 0.12, ease: "power3" });
        const rx = gsap.quickTo(r, "x", { duration: 0.5, ease: "power3" });
        const ry = gsap.quickTo(r, "y", { duration: 0.5, ease: "power3" });

        const peek = document.querySelector<HTMLElement>(".peek");
        const peekImg = peek?.querySelector("img");
        const px = peek ? gsap.quickTo(peek, "x", { duration: 0.6, ease: "power3" }) : null;
        const py = peek ? gsap.quickTo(peek, "y", { duration: 0.6, ease: "power3" }) : null;
        if (peek) gsap.set(peek, { xPercent: -50, yPercent: -50 });
        let peekOn = false;

        const onMove = (e: PointerEvent) => {
          gsap.set([d, r], { opacity: 1 });
          dx(e.clientX);
          dy(e.clientY);
          rx(e.clientX);
          ry(e.clientY);
          px?.(e.clientX + 200);
          py?.(e.clientY);

          const el = e.target as Element;
          const labeled = el.closest<HTMLElement>("[data-cursor]");
          const hover = el.closest("a, button");
          r.classList.toggle("is-label", Boolean(labeled));
          r.classList.toggle("is-hover", Boolean(hover) && !labeled);
          label.textContent = labeled?.dataset.cursor ?? "";
          const dark = Boolean(el.closest(".contact, .curtain"));
          r.classList.toggle("on-dark", dark);
          d.classList.toggle("on-dark", dark);
          gsap.to(d, { scale: labeled ? 0 : 1, duration: 0.25, overwrite: "auto" });

          const row = el.closest<HTMLElement>(".item[data-peek]");
          if (peek && peekImg) {
            if (row) {
              const src = row.dataset.peek!;
              if (!peekImg.src.endsWith(src)) peekImg.src = src;
              if (!peekOn) {
                peekOn = true;
                gsap.to(peek, { autoAlpha: 1, scale: 1, rotate: 0, duration: 0.45, ease: "expo.out", overwrite: "auto" });
              }
            } else if (peekOn) {
              peekOn = false;
              gsap.to(peek, { autoAlpha: 0, scale: 0.85, rotate: -4, duration: 0.35, ease: "power3.out", overwrite: "auto" });
            }
          }
        };
        if (peek) gsap.set(peek, { scale: 0.85, rotate: -4 });
        window.addEventListener("pointermove", onMove, { passive: true });

        const magnets = gsap.utils.toArray<HTMLElement>("[data-magnetic]").map((el) => {
          const mx = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
          const my = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
          const strength = el.classList.contains("hello") ? 0.35 : 0.25;
          const move = (e: PointerEvent) => {
            const b = el.getBoundingClientRect();
            mx((e.clientX - (b.left + b.width / 2)) * strength);
            my((e.clientY - (b.top + b.height / 2)) * strength);
          };
          const leave = () => {
            mx(0);
            my(0);
          };
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", leave);
          return () => {
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerleave", leave);
          };
        });

        return () => {
          window.removeEventListener("pointermove", onMove);
          magnets.forEach((off) => off());
        };
      });
      cleanups.push(() => mm.revert());
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      cleanups.forEach((c) => c());
      ctx.revert();
      window.removeEventListener("load", refresh);
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <div className="curtain" aria-hidden>
        <b>
          Sujal Garg<i>.</i>
        </b>
        <span className="mono">Portfolio — 2026</span>
      </div>
      <div ref={dot} className="cursor-dot" style={{ opacity: 0 }} aria-hidden />
      <div ref={ring} className="cursor-ring" style={{ opacity: 0 }} aria-hidden>
        <span />
      </div>
    </>
  );
}

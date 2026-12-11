"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

/**
 * The motion layer: preloader, smooth scroll, custom cursor, scroll-driven
 * scenes and hover effects. It renders the fixed overlays and animates the
 * server-rendered sections by class name.
 */
export function Experience() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(
      target: Window | HTMLElement,
      type: K | string,
      fn: (e: MouseEvent) => void,
    ) => {
      target.addEventListener(type, fn as EventListener);
      cleanups.push(() => target.removeEventListener(type, fn as EventListener));
    };
    const qsa = <T extends HTMLElement = HTMLElement>(s: string) =>
      Array.from(document.querySelectorAll<T>(s));

    /* ---------- smooth scroll ---------- */
    let lenis: Lenis | null = null;
    const raf = (t: number) => lenis?.raf(t * 1000);
    if (!reduceMotion) {
      lenis = new Lenis({ lerp: 0.085 });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      lenis.stop();
    }

    qsa<HTMLAnchorElement>("[data-scroll-link]").forEach((a) =>
      on(a, "click", (e) => {
        const target = document.querySelector<HTMLElement>(a.getAttribute("href") ?? "");
        if (!target) return;
        e.preventDefault();
        if (lenis) lenis.scrollTo(target, { duration: 1.8 });
        else target.scrollIntoView();
      }),
    );

    const ctx = gsap.context(() => {
      /* ---------- cursor ---------- */
      const cur = document.querySelector<HTMLElement>(".cur")!;
      const ring = document.querySelector<HTMLElement>(".cur-ring")!;
      const ringLabel = ring.querySelector("span")!;
      const cx = gsap.quickTo(cur, "x", { duration: 0.08 });
      const cy = gsap.quickTo(cur, "y", { duration: 0.08 });
      const rx = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3" });
      const ry = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3" });
      on(window, "mousemove", (e) => {
        cx(e.clientX);
        cy(e.clientY);
        rx(e.clientX);
        ry(e.clientY);
      });
      qsa("[data-cursor]").forEach((el) => {
        on(el, "mouseenter", () => {
          ringLabel.textContent = el.dataset.cursor || "VIEW";
          ring.classList.add("big");
        });
        on(el, "mouseleave", () => ring.classList.remove("big"));
      });
      qsa("a:not([data-cursor]), .row").forEach((el) => {
        on(el, "mouseenter", () => ring.classList.add("hov"));
        on(el, "mouseleave", () => ring.classList.remove("hov"));
      });

      /* ---------- magnetic buttons ---------- */
      qsa(".mg").forEach((el) => {
        const strength = el.classList.contains("mag") ? 0.4 : 0.25;
        on(el, "mousemove", (e) => {
          const r = el.getBoundingClientRect();
          gsap.to(el, {
            x: (e.clientX - r.left - r.width / 2) * strength,
            y: (e.clientY - r.top - r.height / 2) * strength,
            duration: 0.5,
            ease: "power3",
          });
        });
        on(el, "mouseleave", () => gsap.to(el, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1,.35)" }));
      });

      /* ---------- hero light ---------- */
      on(window, "mousemove", (e) => {
        const x = e.clientX / innerWidth - 0.5;
        const y = e.clientY / innerHeight - 0.5;
        gsap.to(".hero .o1", { x: x * 120, y: y * 80, duration: 2, ease: "power2" });
        gsap.to(".hero .o2", { x: -x * 90, y: -y * 60, duration: 2.4, ease: "power2" });
        gsap.to(".hero .o3", { x: x * 60, y: -y * 90, duration: 2.8, ease: "power2" });
      });
      gsap.to(".hero .o1", { scale: 1.15, duration: 6, yoyo: true, repeat: -1, ease: "sine.inOut" });
      gsap.to(".hero .o2", { scale: 0.85, duration: 7, yoyo: true, repeat: -1, ease: "sine.inOut" });

      /* ---------- preloader → intro ---------- */
      const finishIntro = () => {
        document.body.classList.remove("loading");
        lenis?.start();
        gsap.set([".pre", ".pre-c"], { display: "none" });
        ScrollTrigger.refresh();
      };
      gsap.set(".h1 .line>span", { y: 0, yPercent: 115, rotate: 3 });
      gsap.set(".hb", { y: 30, opacity: 0 });
      gsap.set(".frame", { clipPath: "inset(22% 26% 22% 26% round 30px)" });
      gsap.set("nav", { opacity: 0, y: -20 });
      const counter = { v: 0 };
      const cnum = document.getElementById("cnum")!;
      gsap
        .timeline()
        .to(counter, {
          v: 100,
          duration: reduceMotion ? 0.3 : 2.2,
          ease: "power2.inOut",
          onUpdate: () => (cnum.textContent = String(Math.round(counter.v))),
        })
        .to(".pre-c", { opacity: 0, duration: 0.4 })
        .to(".pre .p", { yPercent: -100, duration: 1, stagger: 0.07, ease: "power4.inOut" }, "-=.1")
        .to(".frame", { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1.5, ease: "expo.inOut" }, "-=1")
        .to(".h1 .line>span", { yPercent: 0, rotate: 0, duration: 1.3, stagger: 0.1, ease: "expo.out" }, "-=.7")
        .to(".hb", { y: 0, opacity: 1, duration: 1, stagger: 0.08, ease: "power3.out" }, "-=1")
        .to("nav", { opacity: 1, y: 0, duration: 0.8 }, "-=1")
        .add(finishIntro);

      /* ---------- progress bar ---------- */
      gsap.to(".progress", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

      /* ---------- hero scroll-out ---------- */
      const heroST = { trigger: ".hero", start: "top top", end: "bottom top", scrub: true };
      gsap.to(".hero-c", { yPercent: -18, opacity: 0, ease: "none", scrollTrigger: heroST });
      gsap.to(".frame", { scale: 0.92, borderRadius: 28, filter: "brightness(.5)", ease: "none", scrollTrigger: heroST });
      gsap.to(".badge3d", { y: -200, ease: "none", scrollTrigger: heroST });

      /* ---------- manifesto word scrub ---------- */
      gsap.to("#mf .w", {
        opacity: 1,
        stagger: 0.1,
        ease: "none",
        scrollTrigger: { trigger: "#mf", start: "top 80%", end: "bottom 45%", scrub: true },
      });

      /* ---------- marquee with scroll-velocity skew ---------- */
      const mq = document.getElementById("mq")!;
      const loop = gsap.to(mq, { xPercent: -50, duration: 30, ease: "none", repeat: -1 });
      ScrollTrigger.create({
        onUpdate: (self) => {
          const v = self.getVelocity();
          loop.timeScale(1 + Math.min(Math.abs(v) / 300, 5) * (v < 0 ? -1 : 1));
          gsap.to(mq, { skewX: gsap.utils.clamp(-12, 12, v / -120), duration: 0.4, overwrite: "auto" });
        },
      });
      const settle = setInterval(() => gsap.to(loop, { timeScale: 1, duration: 1 }), 400);
      cleanups.push(() => clearInterval(settle));

      /* ---------- selected work ---------- */
      const panels = qsa(".panel");
      const mm = gsap.matchMedia();
      mm.add("(min-width: 901px)", () => {
        const track = document.getElementById("track")!;
        const wcur = document.getElementById("wcur")!;
        const dist = () => track.scrollWidth - innerWidth;
        const hz = gsap.to(track, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: ".work",
            pin: true,
            scrub: 1,
            start: "top top",
            end: () => "+=" + dist(),
            invalidateOnRefresh: true,
            onUpdate: (s) => {
              wcur.textContent = "0" + Math.min(panels.length, Math.floor(s.progress * (panels.length - 0.001)) + 1);
            },
          },
        });
        panels.forEach((p) => {
          const inTrack = { trigger: p, containerAnimation: hz };
          gsap.fromTo(p.querySelectorAll(".par"), { x: 120 }, { x: -120, ease: "none", scrollTrigger: { ...inTrack, start: "left right", end: "right left", scrub: true } });
          gsap.fromTo(p.querySelectorAll(".par2"), { x: 60 }, { x: -60, ease: "none", scrollTrigger: { ...inTrack, start: "left right", end: "right left", scrub: true } });
          gsap.from(p.querySelector(".screen"), { scale: 0.86, rotateY: -12, opacity: 0.4, ease: "none", scrollTrigger: { ...inTrack, start: "left right", end: "left 30%", scrub: true } });
          gsap.from(p.querySelectorAll(".p-info>div>*"), { y: 40, opacity: 0, stagger: 0.06, duration: 0.9, ease: "power3.out", scrollTrigger: { ...inTrack, start: "left 70%" } });
          p.querySelectorAll<HTMLElement>(".vote").forEach((v) =>
            gsap.to(v, { width: v.dataset.w + "%", duration: 1.6, ease: "power3.out", scrollTrigger: { ...inTrack, start: "left 60%" } }),
          );
        });
      });
      mm.add("(max-width: 900px)", () => {
        panels.forEach((p) => {
          gsap.from(p, { y: 60, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: p, start: "top 85%" } });
          p.querySelectorAll<HTMLElement>(".vote").forEach((v) =>
            gsap.to(v, { width: v.dataset.w + "%", duration: 1.6, ease: "power3.out", scrollTrigger: { trigger: p, start: "top 60%" } }),
          );
        });
      });
      cleanups.push(() => mm.revert());

      /* 3D tilt + light shine on project screens */
      qsa(".tilt").forEach((s) => {
        on(s, "mousemove", (e) => {
          const r = s.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width;
          const y = (e.clientY - r.top) / r.height;
          s.style.setProperty("--mx", x * 100 + "%");
          s.style.setProperty("--my", y * 100 + "%");
          gsap.to(s, { rotateY: (x - 0.5) * 10, rotateX: -(y - 0.5) * 8, transformPerspective: 1000, duration: 0.5, ease: "power2" });
        });
        on(s, "mouseleave", () => gsap.to(s, { rotateX: 0, rotateY: 0, duration: 0.8, ease: "power3" }));
      });

      /* VoxFlow typing transcript */
      qsa("[data-typer]").forEach((el) => {
        const msg = el.dataset.typer ?? "";
        let i = 0;
        const id = setInterval(() => {
          i = (i + 1) % (msg.length + 25);
          el.textContent = msg.slice(0, i);
        }, 55);
        cleanups.push(() => clearInterval(id));
      });

      /* ---------- stats ---------- */
      qsa(".num").forEach((n) => {
        const o = { v: 0 };
        gsap.to(o, {
          v: Number(n.dataset.to),
          duration: 2,
          ease: "power3.out",
          scrollTrigger: { trigger: n, start: "top 85%" },
          onUpdate: () => (n.textContent = String(Math.round(o.v))),
        });
      });
      gsap.from(".stat", { y: 60, opacity: 0, stagger: 0.1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".stats", start: "top 85%" } });

      /* ---------- generic reveals ---------- */
      qsa(".rv").forEach((el) =>
        gsap.from(el, { y: 80, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%" } }),
      );
      gsap.from(".row", { y: 50, opacity: 0, stagger: 0.08, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".rows", start: "top 80%" } });

      /* ---------- lab hover preview ---------- */
      const fl = document.getElementById("float")!;
      const fi = document.getElementById("fi")!;
      const fx = gsap.quickTo(fl, "x", { duration: 0.6, ease: "power3" });
      const fy = gsap.quickTo(fl, "y", { duration: 0.6, ease: "power3" });
      on(window, "mousemove", (e) => {
        fx(e.clientX);
        fy(e.clientY);
      });
      qsa(".row").forEach((r) => {
        on(r, "mouseenter", () => {
          fl.style.background = `linear-gradient(135deg,${r.dataset.c},#0a0a0b)`;
          fi.textContent = r.dataset.t ?? "";
          gsap.to(fl, { scale: 1, rotate: -4, duration: 0.5, ease: "back.out(1.6)" });
        });
        on(r, "mouseleave", () => gsap.to(fl, { scale: 0, rotate: 0, duration: 0.35 }));
      });

      /* ---------- stacking process cards ---------- */
      const cards = qsa(".pc");
      cards.forEach((c, i) => {
        if (i < cards.length - 1) {
          gsap.to(c, {
            scale: 0.9 - (cards.length - i) * 0.012,
            filter: "brightness(.55)",
            ease: "none",
            scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 14%", scrub: true },
          });
        }
        gsap.from(c.querySelector("h3"), { y: 80, opacity: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: c, start: "top 70%" } });
      });

      /* ---------- contact ---------- */
      gsap.fromTo(
        ".ct .line>span",
        { y: 0, yPercent: 115 },
        { y: 0, yPercent: 0, stagger: 0.12, duration: 1.3, ease: "expo.out", scrollTrigger: { trigger: ".ct", start: "top 80%" } },
      );
      gsap.from(".socials a", { y: 30, opacity: 0, stagger: 0.08, duration: 0.9, scrollTrigger: { trigger: ".socials", start: "top 90%" } });
      gsap.from(".mag", { scale: 0, rotate: -90, duration: 1.2, ease: "back.out(1.4)", scrollTrigger: { trigger: ".mag", start: "top 90%" } });
      gsap.to("#giant", {
        backgroundSize: "100% 100%",
        ease: "none",
        scrollTrigger: { trigger: "#giant", start: "top 95%", end: "bottom bottom", scrub: true },
      });
    });

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
      gsap.ticker.remove(raf);
      lenis?.destroy();
      document.body.classList.add("loading");
    };
  }, []);

  return (
    <>
      <div className="grain" aria-hidden />
      <div className="vignette" aria-hidden />
      <div className="progress" aria-hidden />
      <div className="cur" aria-hidden />
      <div className="cur-ring" aria-hidden>
        <span>VIEW</span>
      </div>

      <div className="pre" aria-hidden>
        <div className="p" />
        <div className="p" />
        <div className="p" />
        <div className="p" />
        <div className="p" />
      </div>
      <div className="pre-c" aria-hidden>
        <div className="pre-row mono">
          <span>Sujal Garg</span>
          <span>Portfolio — Reel 2026</span>
          <span>28.61°N 77.20°E</span>
        </div>
        <div className="count">
          <span id="cnum">0</span>
          <sup>%</sup>
        </div>
      </div>

      <div className="float" id="float" aria-hidden>
        <div className="fi" id="fi" />
      </div>
    </>
  );
}

"use client";
import { useEffect } from "react";

export default function Animations() {
  useEffect(() => {
    let rafId = 0;
    let destroyed = false;
    (async () => {
      try {
        const gsapMod = await import("gsap");
        const stMod = await import("gsap/ScrollTrigger");
        const LenisMod = await import("lenis");
        const gsap = (gsapMod as unknown as { gsap?: unknown; default?: unknown }).gsap || (gsapMod as unknown as { default?: unknown }).default;
        const ScrollTrigger = (stMod as unknown as { ScrollTrigger?: unknown; default?: unknown }).ScrollTrigger || (stMod as unknown as { default?: unknown }).default;
        const LenisCtor = (LenisMod as unknown as { default?: new (o: object) => { raf: (t: number) => void; on?: (e: string, cb: () => void) => void; scrollTo: (el: Element, o?: object) => void; destroy?: () => void } }).default;
        if (!gsap || !ScrollTrigger || !LenisCtor || destroyed) return;
        const g = gsap as { registerPlugin: (p: unknown) => void; from: (s: string | Element, v: object) => void; to: (s: string | Element, v: object) => void; utils: { toArray: <T>(s: string) => T[] }; context: (fn: () => void) => { revert: () => void } };
        const ST = ScrollTrigger as { update: () => void };
        g.registerPlugin(ST);
        const lenis = new LenisCtor({ duration: 1.05, smoothWheel: true });
        const raf = (time: number) => { lenis.raf(time); if (!destroyed) rafId = requestAnimationFrame(raf); };
        rafId = requestAnimationFrame(raf);
        lenis.on?.("scroll", ST.update);
        g.context(() => {
          g.from(".hero-anim", { y: 34, opacity: 0, duration: 1, stagger: 0.12, ease: "power3.out", delay: 0.15 });
          g.from(".hero-anim-img", { y: 30, opacity: 0, duration: 1.1, ease: "power3.out", delay: 0.25 });
          g.to(".hero-media img", { yPercent: 10, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } } as object);
          g.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
            g.to(el, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 88%" } } as object);
            (el as HTMLElement).style.opacity = "1";
          });
          g.utils.toArray<HTMLElement>(".reveal-img").forEach((el) => {
            g.to(el, { opacity: 1, y: 0, duration: 1, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 85%" } } as object);
          });
        });
        const onScroll = () => document.getElementById("nav")?.classList.toggle("scrolled", window.scrollY > 20);
        window.addEventListener("scroll", onScroll, { passive: true });
        document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
          a.addEventListener("click", (e) => {
            const id = a.getAttribute("href");
            if (!id || id === "#") return;
            const el = document.querySelector(id);
            if (el) { e.preventDefault(); lenis.scrollTo(el, { offset: -90 }); }
          });
        });
      } catch { /* progressive enhancement */ }
    })();
    return () => { destroyed = true; cancelAnimationFrame(rafId); };
  }, []);
  return null;
}

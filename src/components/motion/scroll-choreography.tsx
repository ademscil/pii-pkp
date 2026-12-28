"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ScrollChoreography() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    // Defer slightly so React completes all Suspense/lazy hydration before DOM text writes
    const timer = window.setTimeout(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const bar = document.querySelector<HTMLElement>("[data-scroll-progress]");
        if (bar) {
          gsap.set(bar, { scaleX: 0, transformOrigin: "left center" });
          gsap.to(bar, {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: document.documentElement,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.15,
            },
          });
        }

        const reveals = gsap.utils.toArray<HTMLElement>("[data-reveal]");
        reveals.forEach((el) => {
          gsap.from(el, {
            y: 22,
            opacity: 0,
            duration: 0.72,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          });
        });

        const counters = gsap.utils.toArray<HTMLElement>("[data-count-to]");
        counters.forEach((el) => {
          const target = Number(el.dataset.countTo || 0);
          const suffix = el.dataset.countSuffix || "";
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 1.15,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              once: true,
            },
            onUpdate: () => {
              el.textContent = `${Math.round(obj.val)}${suffix}`;
            },
            onComplete: () => {
              el.textContent = `${target}${suffix}`;
            },
          });
        });
      });
    }, 150);

    return () => {
      window.clearTimeout(timer);
      mm.revert();
    };
  }, []);

  return null;
}

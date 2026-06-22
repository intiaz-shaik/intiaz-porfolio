import { useEffect, useRef, useState } from "react";

/** Lightweight smooth-scroll (Lenis-style momentum) without extra deps. */
export function useSmoothScroll() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    // Only on devices with fine pointer (desktop) to avoid fighting touch inertia.
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let current = window.scrollY;
    let target = window.scrollY;
    let rafId = 0;
    let active = false;
    const ease = 0.085;

    const onWheel = (e: WheelEvent) => {
      // Respect inner scrollable areas with data-native-scroll
      let el = e.target as HTMLElement | null;
      while (el) {
        if (el.dataset && el.dataset.nativeScroll !== undefined) return;
        el = el.parentElement;
      }
      e.preventDefault();
      target += e.deltaY;
      target = Math.max(0, Math.min(target, document.body.scrollHeight - window.innerHeight));
      if (!active) {
        active = true;
        loop();
      }
    };

    const loop = () => {
      current += (target - current) * ease;
      if (Math.abs(target - current) < 0.4) {
        current = target;
        active = false;
        window.scrollTo(0, current);
        return;
      }
      window.scrollTo(0, current);
      rafId = requestAnimationFrame(loop);
    };

    const sync = () => {
      if (!active) {
        current = window.scrollY;
        target = window.scrollY;
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", sync);
      cancelAnimationFrame(rafId);
    };
  }, []);
}

/** Adds .is-visible to .reveal elements (and [data-reveal]) when scrolled into view. */
export function useRevealObserver() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const delay = el.dataset.delay ? parseInt(el.dataset.delay, 10) : 0;
            setTimeout(() => el.classList.add("is-visible"), delay);
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
}

/** Count up to a target when the ref enters view. */
export function useCountUp(target: number, duration = 1600) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [value, setValue] = useState(0);
  const done = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !done.current) {
            done.current = true;
            const start = performance.now();
            const tick = (now: number) => {
              const p = Math.min((now - start) / duration, 1);
              const eased = 1 - Math.pow(1 - p, 3);
              setValue(Math.round(eased * target));
              if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          }
        });
      },
      { threshold: 0.5 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [target, duration]);

  return { ref, value };
}

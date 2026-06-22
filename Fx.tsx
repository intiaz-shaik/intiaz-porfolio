import { useEffect, useRef, useState } from "react";
import type { JSX } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&/<>_=+*";

/** Text that resolves from scrambled glyphs to final text once when in view. */
export function DecryptText({
  text,
  className = "",
  as: Tag = "span",
  speed = 38,
}: {
  text: string;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
  speed?: number;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [display, setDisplay] = useState(text);
  const started = useRef(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const node = ref.current;
    if (!node) return;
    if (reduce) {
      setDisplay(text);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            let frame = 0;
            const total = text.length;
            const id = setInterval(() => {
              frame++;
              const revealed = Math.floor(frame / 2);
              const out = text
                .split("")
                .map((ch, i) => {
                  if (ch === " ") return " ";
                  if (i < revealed) return text[i];
                  return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
                })
                .join("");
              setDisplay(out);
              if (revealed >= total) {
                clearInterval(id);
                setDisplay(text);
              }
            }, speed);
          }
        });
      },
      { threshold: 0.4 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [text, speed]);

  return (
    // @ts-expect-error dynamic tag with ref
    <Tag ref={ref} className={className}>
      {display}
    </Tag>
  );
}

/** Crosshair reticle cursor that locks on interactive targets (desktop only). */
export function ReticleCursor() {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    let rx = window.innerWidth / 2;
    let ry = window.innerHeight / 2;
    let tx = rx;
    let ty = ry;
    let raf = 0;

    const move = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      dot.style.transform = `translate(${tx}px, ${ty}px) translate(-50%, -50%)`;
      const target = e.target as HTMLElement;
      const interactive = target.closest("a, button, [role='button'], .hoverable");
      ring.classList.toggle("lock", !!interactive);
    };
    const loop = () => {
      rx += (tx - rx) * 0.18;
      ry += (ty - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", move);
    loop();
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="reticle hidden md:block" />
      <div ref={dotRef} className="reticle-dot hidden md:block" />
    </>
  );
}

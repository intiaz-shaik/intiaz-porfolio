import { useEffect, useState } from "react";
import { profile } from "@/lib/data";

export default function Hud() {
  const [progress, setProgress] = useState(0);
  const [time, setTime] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const h = document.body.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? (window.scrollY / h) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const clock = setInterval(() => {
      const d = new Date();
      setTime(
        d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" })
      );
    }, 1000);
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearInterval(clock);
    };
  }, []);

  return (
    <>
      {/* Left vertical rail */}
      <div className="fixed left-0 top-0 bottom-0 z-40 hidden lg:flex flex-col justify-between items-center w-10 py-28 pointer-events-none">
        <div className="hud-muted [writing-mode:vertical-rl] rotate-180">
          {profile.lat} / {profile.lng}
        </div>
        <div className="flex-1 w-px mx-auto my-6 bg-border relative overflow-hidden">
          <div
            className="absolute top-0 left-0 right-0 bg-signal transition-[height] duration-150"
            style={{ height: `${progress}%` }}
          />
        </div>
        <div className="hud-tag [writing-mode:vertical-rl] rotate-180">SCROLL</div>
      </div>

      {/* Bottom-right status readout */}
      <div className="fixed bottom-5 right-5 z-40 hidden lg:block text-right pointer-events-none">
        <div className="flex items-center justify-end gap-2 hud-tag">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
          </span>
          STATUS: ACTIVE
        </div>
        <div className="hud-muted mt-1">IST {time}</div>
      </div>
    </>
  );
}

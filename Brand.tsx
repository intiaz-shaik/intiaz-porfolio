import { profile } from "@/lib/data";

/** Brand wordmark: cyan // prefix + reticle monogram + uppercase display lettering. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <span className="relative inline-flex items-center justify-center">
        <img src={profile.logo} alt="Intiaz Shaik monogram" className="h-9 w-9 object-contain" />
      </span>
      <span className="font-display font-bold tracking-tight text-bone leading-none hidden sm:inline">
        <span className="text-signal">//</span> INTIAZ&nbsp;SHAIK
      </span>
    </span>
  );
}

/** Corner ticks that wrap a surface to read like an instrument frame. */
export function CornerTicks() {
  const base = "absolute h-3 w-3 border-signal/40";
  return (
    <>
      <span className={`${base} left-0 top-0 border-l border-t`} />
      <span className={`${base} right-0 top-0 border-r border-t`} />
      <span className={`${base} left-0 bottom-0 border-l border-b`} />
      <span className={`${base} right-0 bottom-0 border-r border-b`} />
    </>
  );
}

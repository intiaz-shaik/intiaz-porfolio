import { ReactNode } from "react";

export function SectionLabel({ index, title }: { index: string; title: string }) {
  return (
    <div className="flex items-center gap-4 mb-10">
      <span className="hud-tag flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-signal" />
        // SEC.{index}
      </span>
      <span className="h-px flex-1 bg-border" />
      <span className="hud-muted hidden sm:block">{title}</span>
    </div>
  );
}

export function Section({
  id,
  children,
  className = "",
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`relative py-24 md:py-36 ${className}`}>
      <div className="container">{children}</div>
    </section>
  );
}

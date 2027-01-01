import type { ReactNode } from "react";
import Letters from "./Letters";
import type { ShapeName } from "../background/ParticleField";

interface SectionProps {
  id: string;
  title: string;
  shape: ShapeName; // what the particles form behind this section
  side: number; // 0 = left edge, 1 = right edge
  children: ReactNode;
}

export default function Section({
  id,
  title,
  shape,
  side,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      data-shape={shape}
      data-side={side}
      className="relative mx-auto max-w-6xl scroll-mt-10 px-6 py-28 md:py-40"
    >
      <h2 className="mb-12 font-display text-5xl font-extrabold tracking-tight md:text-7xl">
        <Letters text={title} />
      </h2>
      {children}
    </section>
  );
}

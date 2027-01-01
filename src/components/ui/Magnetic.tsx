import type { ReactNode } from "react";
import { motion, useSpring } from "motion/react";

interface MagneticProps {
  children: ReactNode;
  href: string;
  primary?: boolean;
  download?: boolean;
}

export default function Magnetic({
  children,
  href,
  primary = false,
  download,
}: MagneticProps) {
  const x = useSpring(0, { stiffness: 200, damping: 14 });
  const y = useSpring(0, { stiffness: 200, damping: 14 });

  return (
    <motion.a
      href={href}
      download={download}
      style={{ x, y }}
      whileTap={{ scale: 0.94 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.3);
        y.set((e.clientY - r.top - r.height / 2) * 0.3);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={`inline-block rounded-full px-7 py-3.5 font-semibold transition-colors ${
        primary
          ? "bg-ember text-ink hover:bg-paper"
          : "border border-line bg-ink/60 text-paper hover:border-ice"
      }`}
    >
      {children}
    </motion.a>
  );
}

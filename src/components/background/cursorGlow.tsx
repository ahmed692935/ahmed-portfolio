import { useEffect } from "react";
import { motion, useSpring } from "motion/react";

export default function CursorGlow() {
  const x = useSpring(-600, { stiffness: 80, damping: 20 });
  const y = useSpring(-600, { stiffness: 80, damping: 20 });

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX - 250);
      y.set(e.clientY - 250);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className="pointer-events-none fixed top-0 left-0 z-0 size-[500px] rounded-full bg-[radial-gradient(circle,rgb(143_180_255/0.13),transparent_65%)]"
    />
  );
}

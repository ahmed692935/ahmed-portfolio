import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { profile } from "../../data/portfolio";
import { ease } from "../../lib/motion";
import Letters from "../ui/Letters";
import Magnetic from "../ui/Magnetic";
import Reveal from "../ui/Reveal";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [role, setRole] = useState(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  useEffect(() => {
    const id = window.setInterval(
      () => setRole((current) => (current + 1) % profile.roles.length),
      2600,
    );
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="home"
      ref={ref}
      data-shape="galaxy"
      data-side="0.68"
      className="relative flex min-h-svh items-center"
    >
      <motion.div
        style={{ y, opacity }}
        className="mx-auto w-full max-w-6xl px-6 pt-28 pb-16"
      >
        <div className="h-9 overflow-hidden text-xl font-semibold text-ember">
          <AnimatePresence mode="wait">
            <motion.p
              key={role}
              initial={{ y: 36 }}
              animate={{ y: 0 }}
              exit={{ y: -36 }}
              transition={{ duration: 0.4, ease }}
            >
              {profile.roles[role]}
            </motion.p>
          </AnimatePresence>
        </div>

        <h1 className="mt-4 max-w-4xl font-display text-6xl leading-[0.95] font-extrabold tracking-tight sm:text-7xl lg:text-8xl">
          <Letters text={profile.headline} delay={0.3} />
        </h1>

        <Reveal delay={0.9}>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-mist">
            {profile.intro}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Magnetic href="#projects" primary>
              See my work
            </Magnetic>
            {profile.cv && (
              <Magnetic href={profile.cv} download>
                Download CV
              </Magnetic>
            )}
            <Magnetic href="#contact">Let’s talk</Magnetic>
          </div>
        </Reveal>
      </motion.div>
    </section>
  );
}

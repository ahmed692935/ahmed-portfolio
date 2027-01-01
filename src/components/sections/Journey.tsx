import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { journey } from "../../data/experience";
import { ease } from "../../lib/motion";
import Reveal from "../ui/Reveal";
import Section from "../ui/Section";

export default function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.7", "end 0.6"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });

  return (
    <Section id="journey" shape="wave" side={0.65} title="The path so far">
      <div ref={ref} className="relative pl-10 md:pl-16">
        <div className="absolute inset-y-0 left-2 w-0.5 bg-line" />
        <motion.div
          style={{ scaleY }}
          className="absolute inset-y-0 left-2 w-0.5 origin-top bg-ember"
        />

        <ol className="space-y-16">
          {journey.map((item) => (
            <li key={item.id} className="relative">
              <motion.span
                aria-hidden="true"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "-120px" }}
                transition={{ type: "spring", stiffness: 300, damping: 12 }}
                className="absolute top-2 -left-[39px] size-4 rounded-full bg-ember ring-8 ring-ink md:-left-[63px]"
              />

              <Reveal>
                <p className="font-semibold text-ice">{item.dates}</p>
                <h3 className="mt-1 font-display text-3xl font-extrabold md:text-4xl">
                  {item.name}
                </h3>
                <p className="mt-1 text-lg font-semibold">{item.role}</p>
              </Reveal>

              {item.points && (
                <ul className="mt-5 max-w-2xl space-y-2.5">
                  {item.points.map((point, i) => (
                    <motion.li
                      key={point}
                      initial={{ opacity: 0, x: -24 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 0.5, ease, delay: i * 0.08 }}
                      className="flex gap-3 leading-relaxed text-mist"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 size-1.5 shrink-0 rounded-full bg-ember"
                      />
                      {point}
                    </motion.li>
                  ))}
                </ul>
              )}

              {item.tools && (
                <p className="mt-5 text-sm font-semibold text-ice">
                  {item.tools}
                </p>
              )}
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

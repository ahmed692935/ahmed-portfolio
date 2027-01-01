import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { profile } from "../../data/portfolio";
import Reveal from "../ui/Reveal";
import Section from "../ui/Section";
import Tilt from "../ui/Tilt";

interface WordProps {
  progress: MotionValue<number>;
  range: [number, number];
  children: string;
}

function Word({ progress, range, children }: WordProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return <motion.span style={{ opacity }}>{`${children} `}</motion.span>;
}

export default function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.5"],
  });
  const words = profile.about.split(" ");
  const initials = profile.name
    .split(" ")
    .map((word) => word[0])
    .join("");

  return (
    <Section id="about" shape="sphere" side={0.25} title="Nice to meet you">
      <div className="grid items-center gap-14 md:grid-cols-[2fr_3fr]">
        <div className="relative mx-auto w-full max-w-xs">
          <div
            aria-hidden="true"
            className="absolute -inset-6 animate-orbit rounded-full border border-dashed border-ice/40"
          >
            <span className="absolute top-1/2 -left-1.5 size-3 rounded-full bg-ember" />
          </div>
          <div className="animate-float">
            <Tilt className="aspect-square rounded-full border border-line bg-panel">
              {profile.photo ? (
                <img
                  src={profile.photo}
                  alt={profile.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="grid h-full place-items-center font-display text-7xl font-extrabold text-ice">
                  {initials}
                </div>
              )}
            </Tilt>
          </div>
        </div>

        <div>
          <p
            ref={ref}
            className="font-display text-2xl leading-snug font-semibold md:text-4xl"
          >
            {words.map((word, i) => (
              <Word
                key={i}
                progress={scrollYProgress}
                range={[i / words.length, (i + 1) / words.length]}
              >
                {word}
              </Word>
            ))}
          </p>
          <ul className="mt-10 grid gap-6 sm:grid-cols-3">
            {profile.facts.map((fact, i) => (
              <li key={fact.label}>
                <Reveal delay={i * 0.08}>
                  <p className="text-sm text-mist">{fact.label}</p>
                  <p className="mt-1 font-semibold">{fact.value}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

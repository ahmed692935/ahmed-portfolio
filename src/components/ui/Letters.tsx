import { motion, type Variants } from "motion/react";
import { ease } from "../../lib/motion";

interface LettersProps {
  text: string;
  delay?: number;
}

const letterVariants: Variants = {
  hidden: { y: "120%", rotate: 12 },
  show: (delay: number) => ({
    y: 0,
    rotate: 0,
    transition: { duration: 0.8, ease, delay },
  }),
};

export default function Letters({ text, delay = 0 }: LettersProps) {
  const words = text.split(" ");

  return (
    <>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden="true"
        className="block"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {words.map((word, w) => {
          const lettersBefore = words.slice(0, w).join("").length;
          return (
            <span
              key={w}
              className="mr-[0.22em] inline-block overflow-hidden pb-[0.14em] align-bottom whitespace-nowrap"
            >
              {word.split("").map((letter, l) => (
                <motion.span
                  key={l}
                  className="inline-block"
                  variants={letterVariants}
                  custom={delay + (lettersBefore + l) * 0.03}
                >
                  {letter}
                </motion.span>
              ))}
            </span>
          );
        })}
      </motion.span>
    </>
  );
}

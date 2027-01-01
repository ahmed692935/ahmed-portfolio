import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { skillGroups, skills } from "../../data/experience";
import Section from "../ui/Section";

const filters = ["All", ...skillGroups.map((group) => group.title)];

export default function Skills() {
  const [filter, setFilter] = useState("All");
  const [picked, setPicked] = useState("React");
  const shown = skills.filter(
    (skill) => filter === "All" || skill.group === filter,
  );
  const current = shown.find((skill) => skill.name === picked) ?? shown[0];

  return (
    <Section id="skills" shape="helix" side={0.78} title="What I build with">
      <div className="mb-8 flex flex-wrap gap-2">
        {filters.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
            className={`relative cursor-pointer rounded-full border border-line px-5 py-2.5 font-semibold ${
              filter === name
                ? "text-ink"
                : "bg-ink/60 text-mist hover:text-paper"
            }`}
          >
            {filter === name && (
              <motion.span
                layoutId="skill-pill"
                className="absolute inset-0 rounded-full bg-ice"
              />
            )}
            <span className="relative">{name}</span>
          </button>
        ))}
      </div>

      <div aria-live="polite" className="mb-8 min-h-24 max-w-2xl">
        <AnimatePresence mode="wait">
          <motion.p
            key={current.name}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="font-display text-2xl leading-snug font-semibold md:text-3xl"
          >
            <span className="text-ember">{current.name}.</span> {current.use}
          </motion.p>
        </AnimatePresence>
      </div>

      <motion.ul layout className="flex max-w-3xl flex-wrap gap-3">
        <AnimatePresence mode="popLayout">
          {shown.map((skill, i) => (
            <motion.li
              key={skill.name}
              layout
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              exit={{ opacity: 0, scale: 0.5 }}
              whileHover={{ y: -8, rotate: i % 2 ? 3 : -3 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
            >
              <button
                type="button"
                aria-pressed={current.name === skill.name}
                onClick={() => setPicked(skill.name)}
                className={`cursor-pointer rounded-2xl border px-5 py-3.5 font-display text-lg font-bold transition-colors md:text-xl ${
                  current.name === skill.name
                    ? "border-ember bg-ember text-ink"
                    : "border-line bg-panel/90 hover:border-ember"
                }`}
              >
                {skill.name}
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </Section>
  );
}

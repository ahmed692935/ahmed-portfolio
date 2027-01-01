import { skills } from "../../data/experience";

export default function Marquee() {
  // Listed twice so the loop has no visible seam
  const items = [...skills, ...skills];

  return (
    <div
      aria-hidden="true"
      className="relative z-10 scale-105 -rotate-2 overflow-hidden bg-ember py-4 text-ink"
    >
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {items.map((skill, i) => (
          <span key={i} className="px-7 font-display text-2xl font-extrabold">
            {skill.name}
          </span>
        ))}
      </div>
    </div>
  );
}

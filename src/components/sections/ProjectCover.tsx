import { motion } from "motion/react";
import type { CoverType } from "../../data/portfolio";
import { ease } from "../../lib/motion";

const voiceBars = [0.3, 0.6, 0.9, 0.5, 1, 0.7, 0.95, 0.4, 0.75, 0.5, 0.25];
const lessonProgress = [1, 0.75, 0.5, 0.25];
// const formBlocks = [
//   "col-span-3 h-16",
//   "col-span-2 h-12",
//   "h-12",
//   "h-12",
//   "col-span-2 h-12",
// ];

function VoiceCover() {
  return (
    <div aria-hidden="true" className="flex h-40 items-center gap-2">
      {voiceBars.map((height, i) => (
        <motion.span
          key={i}
          style={{ height: `${height * 100}%` }}
          animate={{ scaleY: [1, 0.3, 1] }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.09,
          }}
          className="w-3 rounded-full bg-ink"
        />
      ))}
    </div>
  );
}

function LessonsCover() {
  return (
    <div aria-hidden="true" className="w-64 space-y-4 rounded-2xl bg-ink p-6">
      {lessonProgress.map((done, i) => (
        <div key={i} className="h-4 overflow-hidden rounded-full bg-line">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: done }}
            transition={{ duration: 1.2, ease, delay: 0.3 + i * 0.15 }}
            className="h-full origin-left bg-ice"
          />
        </div>
      ))}
    </div>
  );
}

function RepairCover() {
  return (
    <div
      aria-hidden="true"
      className="relative flex w-64 items-center justify-between"
    >
      <span className="absolute inset-x-6 h-1 bg-ink" />
      {[0, 1, 2].map((step) => (
        <motion.span
          key={step}
          animate={{ scale: [1, 1.25, 1] }}
          transition={{
            duration: 2.4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: step * 0.6,
          }}
          className="relative grid size-16 place-items-center rounded-2xl bg-ink"
        >
          <span className="size-4 rounded-full bg-sun" />
        </motion.span>
      ))}
    </div>
  );
}

// function FormCover() {
//   return (
//     <div
//       aria-hidden="true"
//       className="grid w-64 grid-cols-3 gap-3 rounded-2xl bg-ink p-5"
//     >
//       {formBlocks.map((size, i) => (
//         <motion.span
//           key={i}
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6, ease, delay: 0.3 + i * 0.15 }}
//           className={`rounded-lg bg-mint ${size}`}
//         />
//       ))}
//     </div>
//   );
// }

function TutorCover() {
  return (
    <div aria-hidden="true" className="w-64 space-y-4 rounded-2xl bg-ink p-6">
      {["w-40", "ml-auto w-28", "w-44"].map((size, i) => (
        <motion.div
          key={size}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease, delay: 0.3 + i * 0.3 }}
          className={`h-10 rounded-2xl ${size} ${
            i === 1 ? "bg-ember" : "bg-[#b9a3ff]"
          }`}
        />
      ))}
      <div className="flex gap-2 pt-1">
        {[0, 1, 2].map((dot) => (
          <motion.span
            key={dot}
            animate={{ y: [0, -6, 0] }}
            transition={{
              duration: 0.9,
              repeat: Infinity,
              ease: "easeInOut",
              delay: dot * 0.15,
            }}
            className="size-3 rounded-full bg-mist"
          />
        ))}
      </div>
    </div>
  );
}

function AvatarCover() {
  return (
    <div
      aria-hidden="true"
      className="relative grid size-56 place-items-center"
    >
      {[0, 1].map((ring) => (
        <motion.span
          key={ring}
          animate={{ scale: [0.7, 1.15], opacity: [0.6, 0] }}
          transition={{
            duration: 2.4,
            repeat: Infinity,
            ease: "easeOut",
            delay: ring * 1.2,
          }}
          className="absolute inset-0 rounded-full border-2 border-ink"
        />
      ))}
      <div className="relative flex size-40 flex-col items-center justify-center gap-6 rounded-full bg-ink">
        <div className="flex gap-9">
          {[0, 1].map((eye) => (
            <motion.span
              key={eye}
              animate={{ scaleY: [1, 1, 0.1, 1] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                times: [0, 0.9, 0.95, 1],
              }}
              className="size-4 rounded-full bg-[#ff9ec4]"
            />
          ))}
        </div>
        <motion.span
          animate={{ scaleY: [0.3, 1, 0.5, 0.9, 0.3] }}
          transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
          className="h-5 w-12 rounded-full bg-[#ff9ec4]"
        />
      </div>
    </div>
  );
}

export default function ProjectCover({ type }: { type: CoverType }) {
  switch (type) {
    case "voice":
      return <VoiceCover />;
    case "lessons":
      return <LessonsCover />;
    case "repair":
      return <RepairCover />;
    case "tutor":
      return <TutorCover />;
    case "avatar":
      return <AvatarCover />;
  }
}

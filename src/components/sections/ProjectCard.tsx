import { motion, useTransform, type MotionValue } from "motion/react";
import type { Project } from "../../data/portfolio";
import Tilt from "../ui/Tilt";
import ProjectCover from "./ProjectCover";

interface ProjectCardProps {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

export default function ProjectCard({
  project,
  index,
  total,
  progress,
}: ProjectCardProps) {
  // Earlier cards shrink slightly as later ones slide over them
  const scale = useTransform(
    progress,
    [index / total, 1],
    [1, 1 - (total - 1 - index) * 0.025],
  );

  return (
    <motion.article
      style={{ scale, top: 90 + index * 12 }}
      className="mb-10 origin-top md:sticky"
    >
      <Tilt className="rounded-3xl border border-line bg-panel">
        <div className="grid md:min-h-[440px] md:grid-cols-2">
          <div className="flex flex-col justify-between p-8 md:p-10">
            <div>
              <h3 className="font-display text-4xl font-extrabold md:text-5xl">
                {project.title}
              </h3>
              <p className="mt-4 text-xl font-semibold">{project.summary}</p>
              <p className="mt-4 leading-relaxed text-mist">{project.detail}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {project.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-line px-3 py-1 text-sm font-semibold text-ice"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${project.title}`}
                className="group mt-8 inline-flex w-fit items-center gap-2 text-lg font-bold"
              >
                Open project
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-2"
                >
                  →
                </span>
              </a>
            )}
          </div>

          <div
            style={{ background: project.color }}
            className="relative grid min-h-64 place-items-center overflow-hidden"
          >
            {project.image ? (
              <img
                src={project.image}
                alt={`Screenshot of ${project.title}`}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            ) : (
              <ProjectCover type={project.cover} />
            )}
          </div>
        </div>
      </Tilt>
    </motion.article>
  );
}

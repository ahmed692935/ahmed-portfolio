import { useRef } from "react";
import { useScroll } from "motion/react";
import { projects } from "../../data/portfolio";
import Section from "../ui/Section";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <Section id="projects" shape="code" side={0.5} title="Selected work">
      <div ref={ref} className="relative">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={i}
            total={projects.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </Section>
  );
}

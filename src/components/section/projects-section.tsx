import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/project-card";

export default function ProjectsSection() {
  return (
    <div className="mt-5 divide-y border-t">
      {Object.values(projects).map((project) => (
        <ProjectCard key={project.href} {...project} />
      ))}
    </div>
  );
}

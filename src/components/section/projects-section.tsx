import { ChevronDown } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/project-card";

const featured = [projects.OpenParametricHand, projects.AutonomousSBR, projects.MazeSolverBot];
const remaining = Object.values(projects).filter(
  (project) => !featured.some((item) => item.href === project.href),
);

export default function ProjectsSection() {
  return (
    <div className="mt-5 divide-y border-y">
      {featured.map((project) => (
        <ProjectCard key={project.href} {...project} />
      ))}
      {remaining.length > 0 && (
        <details className="more-projects">
          <summary>
            <span className="when-closed">
              View all {featured.length + remaining.length} projects
            </span>
            <span className="when-open">Show featured projects only</span>
            <ChevronDown aria-hidden="true" className="size-4" />
          </summary>
          <div className="divide-y border-t">
            {remaining.map((project) => (
              <ProjectCard key={project.href} {...project} />
            ))}
          </div>
        </details>
      )}
    </div>
  );
}

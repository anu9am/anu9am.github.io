import SectionIntro from "@/components/section/SectionIntro";
import { projects } from "@/data/projects";
import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { DATA } from "@/data/resume";

export default function ProjectsSection() {
  return (
    <section id="projects">
      <div className="flex min-h-0 flex-col gap-y-8">
        <SectionIntro {...DATA.sections.projects} centerTitle />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-[800px] mx-auto">
          {Object.values(projects).map((project) => (
            <BlurFade key={project.title} className="h-full">
              <ProjectCard {...project} />
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}

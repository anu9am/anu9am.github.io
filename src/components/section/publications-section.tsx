import { ArrowUpRight, ArrowRight, Download } from "lucide-react";
import { DATA } from "@/data/resume";
import { projects } from "@/data/projects";
import {
  publicationGroups,
  preprintDoi,
  type Publication,
  type Preprint,
} from "@/data/publications";
import BlurFade from "@/components/magicui/blur-fade";

function PublicationCard({ paper }: { paper: Publication | Preprint }) {
  const project = projects[paper.relatedProject];
  return (
    <BlurFade>
      <article id={paper.id} className="flex items-start gap-x-3 sm:gap-x-4 w-full">
        <img src={paper.logoUrl} alt="" className="homepage-logo" />
        <div className="flex-1 min-w-0 flex flex-col gap-1">
          <h4 className="font-semibold text-base sm:text-lg leading-snug">{paper.title}</h4>
          <p className="text-sm text-muted-foreground">
            {paper.authors.map((name, index) => (
              <span key={name}>
                {index > 0 && (index === paper.authors.length - 1 ? " & " : ", ")}
                {name === "A. Chatterjee" ? (
                  <strong className="font-semibold text-foreground">{name}</strong>
                ) : (
                  name
                )}
                {paper.equalContributors?.includes(name) && "*"}
              </span>
            ))}
            {paper.equalContributors && <span className="block text-xs">* Equal contribution</span>}
          </p>
          <p className="text-sm font-medium text-foreground/90">{paper.conference}</p>
          {"arxiv" in paper && (
            <div className="flex flex-wrap items-center gap-x-4">
              <a
                href={"https://doi.org/" + preprintDoi(paper)}
                target="_blank"
                rel="noopener noreferrer"
                className="research-link"
              >
                <span className="sm:hidden">arXiv preprint</span>
                <span className="hidden sm:inline">Preprint · {preprintDoi(paper)}</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
              <a
                href={"/citations/" + paper.id + ".bib"}
                download
                aria-label={"Download BibTeX for " + paper.title}
                className="research-link"
              >
                <Download className="size-3.5" aria-hidden="true" />
                BibTeX
              </a>
            </div>
          )}
          <a href={project.href} className="research-link w-fit">
            <span>
              Related project<span className="hidden sm:inline"> · {project.title}</span>
              <span className="sr-only sm:hidden"> {project.title}</span>
            </span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </article>
    </BlurFade>
  );
}

export default function PublicationsSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-6">
      <BlurFade>
        <h2 className="text-xl font-bold">{DATA.sections.publications.heading}</h2>
      </BlurFade>

      <div className="flex flex-col gap-8">
        {publicationGroups.map((group) => (
          <div key={group.category} className="flex flex-col gap-5">
            <BlurFade>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground border-b border-border pb-1.5">
                {group.category}
              </h3>
            </BlurFade>

            <div className="flex flex-col gap-6">
              {group.items.map((paper) => (
                <PublicationCard key={paper.title} paper={paper} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

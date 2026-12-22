import CopyButton from "@/components/CopyButton";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { DATA } from "@/data/resume";
import { projects } from "@/data/projects";
import {
  publicationGroups,
  formatBibTeX,
  preprintDoi,
  type Publication,
  type Preprint,
} from "@/data/publications";

function PublicationCard({ paper }: { paper: Publication | Preprint }) {
  const project = projects[paper.relatedProject];
  return (
    <article id={paper.id} className="research-entry">
      <img src={paper.logoUrl} alt="" className="homepage-logo" />
      <div className="flex flex-col-reverse gap-1 md:flex-row md:items-baseline md:justify-between md:gap-5">
        <p className="text-xs font-medium leading-relaxed text-muted-foreground md:text-sm">
          {paper.conference}
        </p>
        <time className="portfolio-date">{paper.year}</time>
      </div>
      <div className="entry-body">
        <h4 className="max-w-[80ch] text-base font-semibold leading-snug text-balance sm:text-lg">
          {paper.title}
        </h4>
        <p className="mt-2 text-sm text-muted-foreground">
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
        <div className="paper-actions mt-2 flex flex-wrap items-center gap-x-4 sm:gap-x-6">
          {"arxiv" in paper && (
            <>
              <a
                href={"https://doi.org/" + preprintDoi(paper)}
                title={preprintDoi(paper)}
                target="_blank"
                rel="noopener noreferrer"
                className="research-link"
              >
                <span>
                  arXiv<span className="max-[380px]:sr-only"> preprint</span>
                </span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
              <CopyButton
                text={formatBibTeX(paper)}
                label={"Copy BibTeX for " + paper.title}
                kind="BibTeX"
              />
            </>
          )}
          <a href={project.href} className="research-link" title={project.title}>
            <span>
              <span className="max-[380px]:sr-only">Related </span>
              <span className="max-[380px]:capitalize">project</span>
              <span className="sr-only"> {project.title}</span>
            </span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function PublicationsSection() {
  return (
    <>
      <h2 className="research-heading">{DATA.sections.publications.heading}</h2>
      {publicationGroups.map((group) => (
        <div key={group.category} className="mt-6">
          <h3 className="flex items-center gap-4 text-balance text-sm font-semibold after:h-px after:flex-1 after:bg-border">
            {group.category}
          </h3>
          <div className="divide-y">
            {group.items.map((paper) => (
              <PublicationCard key={paper.id} paper={paper} />
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

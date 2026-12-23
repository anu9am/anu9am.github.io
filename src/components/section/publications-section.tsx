import CopyButton from "@/components/CopyButton";
import { ArrowRight } from "lucide-react";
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
    <article id={paper.id} className="portfolio-entry">
      <img src={paper.logoUrl} alt="" className="homepage-logo" />
      <div className="flex flex-col-reverse gap-1 md:flex-row md:items-baseline md:justify-between md:gap-5">
        <p className="text-xs font-medium leading-relaxed text-muted-foreground md:text-sm">
          {paper.conference}
        </p>
        <time className="portfolio-date">{paper.year}</time>
      </div>
      <div className="entry-body">
        <h4 className="entry-title max-w-[80ch]">{paper.title}</h4>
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
        <div className="paper-actions mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 sm:gap-x-6">
          {"arxiv" in paper && (
            <>
              <a
                href={"https://doi.org/" + preprintDoi(paper)}
                title={preprintDoi(paper)}
                aria-label={"arXiv preprint for " + paper.title}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-2.5 text-sm font-medium text-red-950 hover:bg-red-100 dark:border-red-900 dark:bg-red-950/40 dark:text-red-100 dark:hover:bg-red-950"
              >
                <img
                  src="/Icons/arxiv.svg"
                  alt="arXiv"
                  width="18"
                  height="18"
                  className="dark:brightness-200"
                />
                Preprint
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
  return publicationGroups.map((group) => (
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
  ));
}

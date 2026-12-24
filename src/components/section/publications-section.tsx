import CopyButton from "@/components/CopyButton";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import {
  publicationGroups,
  formatBibTeX,
  preprintDoi,
  type Publication,
} from "@/data/publications";

function PublicationCard({ paper }: { paper: Publication }) {
  const project = projects[paper.relatedProject];
  return (
    <article id={paper.id} className="portfolio-entry" data-publication-status={paper.status}>
      <img src={paper.logoUrl} alt="" className="homepage-logo" />
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <span className="portfolio-date">
          {paper.venue} <time>{paper.year}</time>
        </span>
        <span className="paper-status">{paper.status}</span>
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
        <p className="mt-1 text-sm text-muted-foreground">
          {paper.status === "Under review" && "Submitted to the "}
          {paper.conference}
        </p>
        <p className="mt-3 max-w-[82ch] text-pretty text-sm leading-relaxed">
          {paper.contribution}
        </p>
        <div className="paper-actions mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 sm:gap-x-6">
          {paper.status === "Accepted and presented" && (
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
                label={"Copy BibTeX for the arXiv preprint of " + paper.title}
                kind="BibTeX"
              />
            </>
          )}
          <a
            href={project.href + "#" + paper.projectAnchor}
            className="research-link"
            title={project.title}
          >
            {paper.arxiv ? "Experimental results" : "Grasp tests"}
            <span className="sr-only"> for {paper.title}</span>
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
      {group.items[0]?.arxiv && (
        <p className="mt-2 text-sm text-muted-foreground">
          BibTeX cites the arXiv versions of these papers.
        </p>
      )}
      <div className="divide-y">
        {group.items.map((paper) => (
          <PublicationCard key={paper.id} paper={paper} />
        ))}
      </div>
    </div>
  ));
}

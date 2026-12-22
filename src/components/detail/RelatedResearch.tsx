import { ArrowUpRight } from "lucide-react";
import { publicationGroups } from "@/data/publications";
import type { projects } from "@/data/projects";
import SectionBadge from "@/components/SectionBadge";

export default function RelatedResearch({ project }: { project: keyof typeof projects }) {
  const papers = publicationGroups.flatMap(({ items, category }) =>
    items.filter((paper) => paper.relatedProject === project).map((paper) => ({ paper, category })),
  );
  if (!papers.length) return null;

  return (
    <section id="related-research">
      <SectionBadge label="Related Research" />
      <ul className="divide-y divide-border">
        {papers.map(({ paper, category }) => (
          <li key={paper.id} className="py-3">
            <p className="text-xs font-medium text-muted-foreground">{category}</p>
            <a href={"/#" + paper.id} className="research-link justify-between w-full py-2">
              {paper.title}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

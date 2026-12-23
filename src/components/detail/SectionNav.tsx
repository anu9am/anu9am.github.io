import { ArrowDown } from "lucide-react";

export type SectionLinks = readonly (readonly [id: string, label: string])[];

export default function SectionNav({ links }: { links: SectionLinks }) {
  return (
    <nav aria-label="On this page" className="section-nav">
      <span className="portfolio-date">On this page</span>
      <ul>
        {links.map(([id, label]) => (
          <li key={id}>
            <a href={"#" + id}>
              {label} <ArrowDown aria-hidden="true" className="size-3.5" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

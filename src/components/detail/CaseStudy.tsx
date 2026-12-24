import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import SignalHero from "@/components/SignalHero";
import CountryFlag from "@/components/CountryFlag";
import DetailPage from "./DetailPage";
import { internshipDates, type Internship } from "@/data/internships";
import type { projects } from "@/data/projects";

import SectionNav, { type SectionLinks } from "./SectionNav";

type Study = {
  sections: SectionLinks;
  facts: readonly [string, string][];
  related?: { title: string; href: string };
  children: ReactNode;
} & ({ work: Internship } | { project: (typeof projects)[keyof typeof projects]; image: string });

export default function CaseStudy(props: Study) {
  const { facts, related, children } = props;
  const internship = "work" in props;
  const repository = internship ? props.work.repository : props.project.repository;
  const hero = internship
    ? {
        title: "fullName" in props.work ? props.work.fullName : props.work.company,
        image: props.work.logoUrl,
        dates: internshipDates(props.work),
      }
    : { title: props.project.title, image: props.image, dates: props.project.dates };
  return (
    <DetailPage
      hero={
        <SignalHero
          label={internship ? "Internship" : "Project"}
          title={hero.title}
          image={hero.image}
          institution={internship}
        >
          {internship && (
            <p className="flex flex-wrap items-center gap-2 text-xl font-bold">
              {props.work.location}
              <CountryFlag country={props.work.country} />
              <span className="text-sm font-normal text-muted-foreground">· {props.work.mode}</span>
            </p>
          )}
          <p className="portfolio-date mt-2">{hero.dates}</p>
          <div
            id={internship ? undefined : "demonstrated-at"}
            className="mt-2 flex flex-wrap gap-x-5"
          >
            {related && (
              <a className="research-link" href={related.href}>
                {related.title} <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            )}
            {internship && (
              <a
                className="research-link"
                href={props.work.labUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {props.work.company} website <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            )}
            <a
              className="research-link"
              href={repository}
              target="_blank"
              rel="noopener noreferrer"
            >
              Project README on GitHub <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </SignalHero>
      }
    >
      <SectionNav links={props.sections} />
      <dl className="grid grid-cols-2 gap-5 border-b pb-6 md:grid-cols-4">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt className="portfolio-date">{label}</dt>
            <dd className="mt-1 text-lg font-semibold leading-snug">{value}</dd>
          </div>
        ))}
      </dl>
      {internship && (
        <aside className="study-outcome">
          <h2 className="text-xl font-semibold">My contribution</h2>
          <p className="mt-2 max-w-[82ch] leading-relaxed text-muted-foreground">
            {props.work.outcome}
          </p>
          <a href={props.work.evidence.href} className="research-link mt-1">
            {props.work.evidence.label}
            {props.work.evidence.href.startsWith("#") ? (
              <ArrowDown className="size-4" aria-hidden="true" />
            ) : (
              <ArrowRight className="size-4" aria-hidden="true" />
            )}
          </a>
        </aside>
      )}
      {children}
      <a className="research-link w-fit" href={internship ? "/#work" : "/#projects"}>
        <ArrowLeft aria-hidden="true" className="size-4" />
        {internship ? "All research and work experience" : "Back to projects"}
      </a>
    </DetailPage>
  );
}

import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import SignalHero from "@/components/SignalHero";
import CountryFlag from "@/components/CountryFlag";
import DetailPage from "./DetailPage";
import { internshipDates, type Internship } from "@/data/internships";
import type { projects } from "@/data/projects";

type Study = {
  facts: readonly [string, string][];
  related?: { title: string; href: string };
  children: ReactNode;
} & ({ work: Internship } | { project: (typeof projects)[keyof typeof projects]; image: string });

export default function CaseStudy(props: Study) {
  const { facts, related, children } = props;
  const internship = "work" in props;
  const hero = internship
    ? {
        title: "fullName" in props.work ? props.work.fullName : props.work.company,
        image: props.work.logoUrl,
        dates: internshipDates(props.work),
      }
    : { title: props.project.title, image: props.image, dates: props.project.dates };
  return (
    <DetailPage
      study
      hero={
        <SignalHero
          label={internship ? "Internship" : "Project"}
          title={hero.title}
          image={hero.image}
          institution={internship}
        >
          {internship && (
            <p className="flex items-center gap-2 text-xl font-bold">
              {props.work.location}
              <CountryFlag country={props.work.country} />
            </p>
          )}
          <p className="portfolio-date mt-2">{hero.dates}</p>
          <div
            id={internship ? undefined : "demonstrated-at"}
            className="mt-2 flex flex-wrap gap-x-5"
          >
            {related && (
              <a className="research-link" href={related.href}>
                {related.title} <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            )}
            <a className="research-link" href="#certificate">
              Certificate <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </SignalHero>
      }
    >
      <dl className="grid grid-cols-2 gap-5 border-b pb-6 md:grid-cols-4">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt className="portfolio-date">{label}</dt>
            <dd className="mt-1 text-lg font-semibold leading-snug">{value}</dd>
          </div>
        ))}
      </dl>
      {children}
      <a className="research-link w-fit" href={internship ? "/#work" : "/#projects"}>
        <ArrowLeft aria-hidden="true" className="size-4" />
        {internship ? "All research and work experience" : "All projects"}
      </a>
    </DetailPage>
  );
}

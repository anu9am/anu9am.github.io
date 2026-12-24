import HandDemonstration from "@/components/HandDemonstration";
import PatentSection from "@/components/section/patent-section";
import SkillsSection from "@/components/section/skills-section";
import EducationSection from "@/components/section/education-section";
import CountryFlag from "@/components/CountryFlag";
import type { ReactNode } from "react";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import SignalHero from "@/components/SignalHero";
import { DATA } from "@/data/resume";
import Markdown from "react-markdown";
import HackathonsSection from "@/components/section/hackathons-section";
import LeadershipSection from "@/components/section/leadership-section";
import ProjectsSection from "@/components/section/projects-section";
import PublicationsSection from "@/components/section/publications-section";
import WorkSection from "@/components/section/work-section";

type Section = Exclude<keyof typeof DATA.sections, "contact">;

const sectionComponents: Record<Section, ReactNode> = {
  about: (
    <div className="mt-5 border-t pt-6 prose max-w-full text-pretty leading-relaxed text-muted-foreground dark:prose-invert">
      <Markdown>{DATA.summary}</Markdown>
    </div>
  ),
  work: <WorkSection />,
  publications: <PublicationsSection />,
  projects: <ProjectsSection />,
  hackathons: <HackathonsSection />,
  patent: <PatentSection />,
  leadership: <LeadershipSection />,
  education: <EducationSection />,
  skills: <SkillsSection />,
  languages: (
    <dl className="mt-5 grid divide-y border-y md:grid-cols-3 md:divide-x md:divide-y-0">
      {DATA.languages.map(({ name, label, lang, proficiency }) => (
        <div key={name} className="py-5 md:px-6 md:first:pl-0 md:last:pr-0">
          <dt className="flex flex-wrap items-baseline gap-x-2 text-lg font-semibold">
            {name}
            <span lang={lang} className="text-base font-normal text-muted-foreground">
              {label}
            </span>
          </dt>
          <dd className="mt-1 text-sm text-muted-foreground">{proficiency}</dd>
        </div>
      ))}
    </dl>
  ),
};

export default function HomePage() {
  const [firstName, ...surname] = DATA.name.split(" ");
  const degree = DATA.education[0];
  const orderedSections = (Object.keys(sectionComponents) as Section[])
    .filter((key) => DATA.sections[key].enabled)
    .sort((a, b) => DATA.sections[a].order - DATA.sections[b].order);

  return (
    <>
      <SignalHero
        label={DATA.researchInterests}
        title={
          <>
            {firstName} <span className="hero-greeting">{surname.join(" ")}</span>
          </>
        }
        image={DATA.avatarUrl}
        profile
      >
        <p className="hero-description">{DATA.description}</p>
        <a className="hero-degree" href="#education">
          <span>
            B.Tech. in {degree.department} at KIET · Expected {degree.end}
          </span>
          <ArrowDown aria-hidden="true" className="size-3.5 shrink-0" />
        </a>
        <div className="hero-actions">
          <a
            href={DATA.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Open CV as a PDF in a new tab"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-primary text-primary-foreground hover:bg-primary/90 h-10 gap-2 px-5 py-2 w-fit text-sm font-medium transition-colors shadow-sm"
          >
            View CV
          </a>
          <a className="research-link" href="#publications">
            Explore research <ArrowDown aria-hidden="true" className="size-4" />
          </a>
          <nav aria-label="Academic profiles" className="flex flex-wrap gap-x-3 sm:gap-x-5">
            {DATA.academicProfiles.map(({ name, url, icon: Icon }) => (
              <a
                key={url}
                href={url}
                target="_blank"
                rel="me noopener noreferrer"
                className="research-link"
              >
                <Icon aria-hidden="true" className="size-5 mr-0.5" />
                {name}
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2 text-sm text-muted-foreground sm:ml-auto">
            <MapPin className="size-4" aria-hidden="true" />
            <span>{DATA.location}</span>
            <CountryFlag country="IN" />
          </div>
        </div>
      </SignalHero>

      <div className="site-width flex flex-col gap-10 pt-7 md:gap-14 md:pt-10">
        <HandDemonstration home />
        {orderedSections.map((key) => {
          const section = DATA.sections[key];
          return (
            <section key={key} id={key} data-home-section="">
              <h2 className="portfolio-heading">{section.heading}</h2>
              {sectionComponents[key]}
            </section>
          );
        })}
      </div>
    </>
  );
}

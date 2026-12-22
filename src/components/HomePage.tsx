import PatentSection from "@/components/section/patent-section";
import SkillsSection from "@/components/section/skills-section";
import EducationSection from "@/components/section/education-section";
import CountryFlag from "@/components/CountryFlag";
import React from "react";
import { ArrowUpRight, Download, MapPin } from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { DATA } from "@/data/resume";
import Markdown from "react-markdown";
import ContactSection from "@/components/section/contact-section";
import HackathonsSection from "@/components/section/hackathons-section";
import LeadershipSection from "@/components/section/leadership-section";
import ProjectsSection from "@/components/section/projects-section";
import PublicationsSection from "@/components/section/publications-section";
import WorkSection from "@/components/section/work-section";

type Section = keyof typeof DATA.sections;

const sectionComponents: Record<Section, React.ReactNode> = {
  about: (
    <section id="about">
      <div className="flex min-h-0 flex-col gap-y-4">
        <BlurFade>
          <h2 className="text-xl font-bold">{DATA.sections.about.heading}</h2>
        </BlurFade>
        <BlurFade>
          <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
            <Markdown>{DATA.summary}</Markdown>
          </div>
        </BlurFade>
      </div>
    </section>
  ),
  work: (
    <section id="work">
      <div className="flex min-h-0 flex-col gap-y-6">
        <BlurFade>
          <h2 className="text-xl font-bold">{DATA.sections.work.heading}</h2>
        </BlurFade>
        <BlurFade>
          <WorkSection />
        </BlurFade>
      </div>
    </section>
  ),
  publications: (
    <section id="publications">
      <PublicationsSection />
    </section>
  ),
  education: <EducationSection />,
  skills: <SkillsSection />,
  patent: <PatentSection />,
  projects: <ProjectsSection />,
  hackathons: <HackathonsSection />,
  leadership: (
    <section id="leadership">
      <LeadershipSection />
    </section>
  ),
  contact: (
    <section id="contact">
      <BlurFade>
        <ContactSection />
      </BlurFade>
    </section>
  ),
};

export default function HomePage() {
  const orderedSections = (Object.keys(DATA.sections) as Section[])
    .filter((key) => DATA.sections[key].enabled)
    .sort((a, b) => DATA.sections[a].order - DATA.sections[b].order);

  return (
    <div className="min-h-dvh flex flex-col gap-14 relative">
      <section id="hero">
        <div className="mx-auto w-full max-w-2xl space-y-8">
          <div className="gap-2 gap-y-6 flex flex-col md:flex-row justify-between">
            <div className="gap-2 flex flex-col order-2 md:order-1">
              <h1 className="blur-fade text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl">
                <span className="hero-greeting">Hi, I'm {DATA.name.split(" ")[0]}</span>
              </h1>
              <BlurFadeText
                as="p"
                className="text-muted-foreground max-w-[600px] md:text-lg lg:text-xl"
                text={DATA.description}
              />
              <BlurFade>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="size-4 shrink-0" aria-hidden="true" />
                  <span>{DATA.location}</span>
                  <CountryFlag country="IN" />
                </div>
              </BlurFade>
              <BlurFade>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2">
                  <a
                    href={DATA.cvUrl}
                    download
                    className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-primary text-primary-foreground hover:bg-primary/90 h-10 gap-2 px-5 py-2 w-fit text-sm font-medium transition-colors shadow-sm"
                  >
                    <Download aria-hidden="true" className="size-4" /> Download CV
                  </a>
                  <a
                    href={DATA.cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="research-link"
                  >
                    View CV <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  </a>
                </div>
                <nav aria-label="Academic profiles" className="flex flex-wrap gap-x-5 mt-1">
                  {DATA.academicProfiles.map(({ name, url }) => (
                    <a
                      key={url}
                      href={url}
                      target="_blank"
                      rel="me noopener noreferrer"
                      className="research-link"
                    >
                      {name}
                      <ArrowUpRight aria-hidden="true" className="size-3.5" />
                    </a>
                  ))}
                </nav>
              </BlurFade>
            </div>
            <BlurFade className="order-1 md:order-2 shrink-0">
              <img
                alt={DATA.name}
                src={DATA.avatarUrl}
                className="size-24 md:size-32 border rounded-full shadow-lg ring-4 ring-muted object-cover"
              />
            </BlurFade>
          </div>
        </div>
        <div className="mt-6 border-s-2 border-border ps-4">
          <h2 className="text-sm font-semibold">Research interests</h2>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground text-pretty">
            {DATA.researchInterests.join(" · ")}
          </p>
        </div>
      </section>

      {orderedSections.map((key) => (
        <React.Fragment key={key}>{sectionComponents[key]}</React.Fragment>
      ))}
    </div>
  );
}

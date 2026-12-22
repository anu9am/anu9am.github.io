import PatentSection from "@/components/section/patent-section";
import SkillsSection from "@/components/section/skills-section";
import EducationSection from "@/components/section/education-section";
import CountryFlag from "@/components/CountryFlag";
import React from "react";
import { ArrowUpRight, Download, MapPin } from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";
import SignalWaves from "@/components/SignalWaves";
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
  const [firstName, ...surname] = DATA.name.split(" ");
  const orderedSections = (Object.keys(DATA.sections) as Section[])
    .filter((key) => DATA.sections[key].enabled)
    .sort((a, b) => DATA.sections[a].order - DATA.sections[b].order);

  return (
    <>
      <section id="hero" className="signal-hero">
        <div className="site-width">
          <p className="hero-kicker">Electronics &amp; Communication Engineering</p>
          <div className="hero-identity">
            <SignalWaves />
            <h1 className="signal-title">
              {firstName} <span className="hero-greeting">{surname.join(" ")}</span>
            </h1>
            <img className="hero-portrait" src={DATA.avatarUrl} width="400" height="400" alt="" />
          </div>
          <p className="hero-description">{DATA.description}</p>
          <div className="hero-actions">
            <div className="flex flex-wrap gap-x-4 items-center">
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
            <nav aria-label="Academic profiles" className="flex flex-wrap gap-x-5">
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
          </div>
        </div>
      </section>

      <div className="site-width flex flex-col gap-14">
        <div className="interest-row">
          <div>
            <h2 className="text-sm font-semibold">Research interests</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground text-pretty">
              {DATA.researchInterests.join(" · ")}
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground shrink-0">
            <MapPin className="size-4" aria-hidden="true" />
            <span>{DATA.location}</span>
            <CountryFlag country="IN" />
          </div>
        </div>
        {orderedSections.map((key) => (
          <React.Fragment key={key}>{sectionComponents[key]}</React.Fragment>
        ))}
      </div>
    </>
  );
}

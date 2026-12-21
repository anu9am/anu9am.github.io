import CountryFlag from "@/components/CountryFlag";
import React from "react";
import { MapPin } from "lucide-react";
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

const sectionComponents: Record<string, React.ReactNode> = {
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
  education: (
    <section id="education">
      <div className="flex min-h-0 flex-col gap-y-6">
        <BlurFade>
          <h2 className="text-xl font-bold">{DATA.sections.education.heading}</h2>
        </BlurFade>
        <div className="flex flex-col gap-8">
          {DATA.education.map((education) => (
            <BlurFade key={education.school}>
              <div className="flex items-start gap-x-3 w-full">
                
                {/* Logo Section */}
                {education.logoUrl ? (
                  <img
                    src={education.logoUrl}
                    alt=""
                    className="homepage-logo"
                  />
                ) : (
                  <div className="homepage-logo" />
                )}
                
                {/* Responsive Text Layout */}
                <div className="w-full flex flex-col sm:flex-row justify-between items-start gap-2 sm:gap-4 min-w-0">
                  {/* Left Side (Desktop) / Top Stack (Mobile) */}
                  <div className="flex flex-col gap-1.5 min-w-0">
                    <h3 className="font-semibold text-base sm:text-lg leading-none">
                      {education.school}
                    </h3>
                    <div className="font-medium text-sm text-foreground">
                      {education.degree}
                    </div>
                    {education.department && (
                      <div className="text-sm text-muted-foreground">
                        {education.department}
                      </div>
                    )}
                  </div>
                  
                  {/* Right Side (Desktop) / Bottom Stack (Mobile) */}
                  <div className="text-sm text-muted-foreground sm:text-right shrink-0 mt-1 sm:mt-0">
                    {education.start} - {education.end}
                  </div>
                </div>
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  ),
  skills: (
    <section id="skills">
      <div className="flex min-h-0 flex-col gap-y-4">
        <BlurFade>
          <h2 className="text-xl font-bold">{DATA.sections.skills.heading}</h2>
        </BlurFade>
        <div className="flex flex-wrap gap-2">
          {DATA.skills.map((skill) => (
            <BlurFade key={skill.name}>
              <div className="border bg-background border-border ring-2 ring-border/20 rounded-xl h-8 w-fit px-4 flex items-center gap-2">
                {skill.icon && (
                  typeof skill.icon === "string" ? (
                    <img src={skill.icon} alt="" className="size-4 rounded overflow-hidden object-contain" />
                  ) : (
                    <skill.icon aria-hidden="true" className="size-4 rounded overflow-hidden object-contain" />
                  )
                )}
                <span className="text-foreground text-sm font-medium">{skill.name}</span>
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  ),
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
  const orderedSections = Object.entries(DATA.sections)
    .filter(([, s]) => s.enabled)
    .sort(([, a], [, b]) => a.order - b.order)
    .map(([key]) => key);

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
                <a 
                  href="/Curriculum Vitae - Anupam Chatterjee.pdf" 
                  download
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-6 py-2 mt-2 w-fit text-sm font-medium transition-colors shadow-sm"
                >
                  Download CV
                </a>
              </BlurFade>
            </div>
            <BlurFade className="order-1 md:order-2 shrink-0">
              <img alt={DATA.name} src={DATA.avatarUrl} className="size-24 md:size-32 border rounded-full shadow-lg ring-4 ring-muted object-cover" />
            </BlurFade>
          </div>
        </div>
      </section>

      {/* Rendering Loop for Dynamic Sections */}
      {orderedSections.map((key) => (
        <React.Fragment key={key}>
          {sectionComponents[key]}

          {/* Injecting the Patent Section directly after Hackathons */}
          {key === "hackathons" && DATA.patent && (
            <section id="patent">
              <div className="flex min-h-0 flex-col gap-y-6">
                <BlurFade>
                  <h2 className="text-xl font-bold">Patent & Intellectual Property</h2>
                </BlurFade>
                
                <div className="flex flex-col gap-8">
                  {DATA.patent.map((item, index) => (
                    <BlurFade key={index}>
                      <div className="flex items-start gap-x-3 w-full">
                        
                        {/* Logo Section */}
                        {item.logoUrl ? (
                          <img
                            src={item.logoUrl}
                            alt=""
                            className="homepage-logo"
                          />
                        ) : (
                          <div className="homepage-logo" />
                        )}
                        
                        {/* Responsive Text Layout (Matches Education Section) */}
                        <div className="w-full flex flex-col sm:flex-row justify-between items-start gap-2 sm:gap-4 min-w-0">
                          {/* Left Side (Desktop) / Top Stack (Mobile) */}
                          <div className="flex flex-col gap-1.5 min-w-0">
                            <h3 className="font-semibold text-base sm:text-lg leading-none">
                              {item.title}
                            </h3>
                            <div className="font-medium text-sm text-foreground flex flex-wrap items-center gap-2 mt-1">
                              <span className="text-primary font-semibold">{item.status}</span>
                              <span className="text-muted-foreground hidden sm:inline">•</span>
                              <span className="text-muted-foreground">App No: {item.applicationNumber}</span>
                            </div>
                          </div>
                          
                          {/* Right Side (Desktop) / Bottom Stack (Mobile) */}
                          <div className="text-sm text-muted-foreground sm:text-right shrink-0 mt-1 sm:mt-0">
                            {item.date}
                          </div>
                        </div>

                      </div>
                    </BlurFade>
                  ))}
                </div>
              </div>
            </section>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

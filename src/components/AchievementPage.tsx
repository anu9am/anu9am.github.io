import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Certificates from "@/components/detail/Certificates";
import DetailPage from "@/components/detail/DetailPage";
import SignalHero from "@/components/SignalHero";
import SectionBadge from "@/components/SectionBadge";
import type { Achievement } from "@/data/achievements";
import { projects } from "@/data/projects";
import { DATA } from "@/data/resume";

export default function AchievementPage({ event }: { event: Achievement }) {
  const section = DATA.sections.hackathons;
  return (
    <DetailPage
      hero={
        <SignalHero label={section.heading} title={event.title} image={event.image} institution>
          <p className="text-xl font-bold">{event.location}</p>
          <p className="portfolio-date mt-2">{event.dates}</p>
          {event.win && <p className="mt-2 font-medium">{event.win}</p>}
        </SignalHero>
      }
    >
      <div data-gallery="" className="space-y-10">
        {event.stories.map(({ heading, text, photo, alt, project }) => (
          <section key={heading}>
            <SectionBadge label={heading} />
            <div className="grid items-center gap-5 md:grid-cols-2 md:gap-10">
              <div>
                <p className="text-pretty leading-relaxed text-muted-foreground">{text}</p>
                {project && (
                  <div className="mt-3 flex flex-wrap gap-x-5">
                    <a className="research-link" href={projects[project].href}>
                      {projects[project].title}{" "}
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                    </a>
                    <a className="research-link" href={projects[project].href + "#certificate"}>
                      Certificate <ArrowUpRight aria-hidden="true" className="size-4" />
                    </a>
                  </div>
                )}
              </div>
              <a
                href={photo}
                className="block w-full cursor-zoom-in overflow-hidden rounded-xl border bg-muted shadow-sm motion-safe:transition-transform motion-safe:hover:scale-[1.02]"
              >
                <img
                  src={photo}
                  alt={alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-[4/3] object-contain"
                />
              </a>
            </div>
          </section>
        ))}
      </div>
      {event.certificate && <Certificates layout="wide" pages={[event.certificate]} />}
      <a className="research-link w-fit" href="/#hackathons">
        <ArrowLeft aria-hidden="true" className="size-4" /> All {section.heading}
      </a>
    </DetailPage>
  );
}

import { competitionCertificates } from "@/data/competitionCertificates";
import SectionNav from "@/components/detail/SectionNav";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Certificates from "@/components/detail/Certificates";
import DetailPage from "@/components/detail/DetailPage";
import SignalHero from "@/components/SignalHero";
import type { Achievement } from "@/data/achievements";
import { projects } from "@/data/projects";
import { DATA } from "@/data/resume";

export function EventGallery({ event }: { event: Achievement }) {
  return (
    <div data-gallery="" className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-5">
      {event.photos.map(({ src, alt, aspect, contain }) => (
        <figure key={src} className="min-w-0">
          <a
            href={src}
            className="block w-full cursor-zoom-in overflow-hidden rounded-xl border bg-muted motion-safe:transition-transform motion-safe:hover:scale-[1.02]"
          >
            <img
              src={src}
              alt={alt}
              loading="lazy"
              decoding="async"
              className={
                "w-full " +
                (aspect === "portrait"
                  ? "aspect-[3/4]"
                  : aspect === "square"
                    ? "aspect-square"
                    : "aspect-[4/3]") +
                (contain ? " object-contain" : " object-cover")
              }
            />
          </a>
          <figcaption className="mt-2 text-pretty text-sm leading-snug text-muted-foreground">
            {alt}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function AchievementPage({ event }: { event: Achievement }) {
  const section = DATA.sections.hackathons;
  const project = event.project && projects[event.project];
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
      <SectionNav
        links={[
          ["overview", "Overview"],
          ["gallery", "Gallery"],
          ["certificate", "Certificate"],
        ]}
      />
      <div id="overview" className="grid gap-8 pt-2 lg:grid-cols-2 lg:gap-12">
        <div className="space-y-6">
          {event.stories.map(({ heading, text }) => (
            <section key={heading}>
              <h2 className="text-xl font-semibold leading-tight">{heading}</h2>
              <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">{text}</p>
            </section>
          ))}
          {project && (
            <div className="flex flex-wrap gap-x-6 border-t pt-3">
              <a className="research-link" href={project.href}>
                {project.title} <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          )}
        </div>
        <div id="gallery">
          <EventGallery event={event} />
        </div>
      </div>
      {event.project && <Certificates {...competitionCertificates[event.project]} />}
      {event.certificate && <Certificates layout="wide" pages={[event.certificate]} />}
      <a className="research-link w-fit" href="/#hackathons">
        <ArrowLeft aria-hidden="true" className="size-4" /> All {section.heading}
      </a>
    </DetailPage>
  );
}

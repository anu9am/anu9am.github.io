import Certificates from "@/components/detail/Certificates";
import EYantraTeam from "@/components/detail/EYantraTeam";
import { competitionCertificates } from "@/data/competitionCertificates";
import SectionNav from "@/components/detail/SectionNav";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { EventGallery } from "@/components/AchievementPage";
import DetailPage from "@/components/detail/DetailPage";
import RobotRun from "@/components/detail/RobotRun";
import SignalHero from "@/components/SignalHero";
import { achievementHref, eYantra, seasons, type SeasonId } from "@/data/achievements";
import { projects } from "@/data/projects";

export default function EYantraSeasonPage({ year }: { year: SeasonId }) {
  const event = seasons[year];
  const project = projects[event.project];
  return (
    <DetailPage
      hero={
        <SignalHero
          label={event.menuTitle + " · " + event.location}
          title={event.title}
          image={event.image}
          institution
        >
          <p className="portfolio-date">{event.dates}</p>
          <div className="mt-2 flex flex-wrap gap-x-5">
            <a className="research-link" href={project.href}>
              Explore the robot <ArrowRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </SignalHero>
      }
    >
      <SectionNav
        links={[
          ["challenge", "Challenge"],
          ["robot-run", "Robot run"],
          ["season", "Our season"],
          ["certificate", "Certificate"],
          ["team", "Team"],
        ]}
      />
      <dl className="grid grid-cols-2 gap-5 border-b pb-6 md:grid-cols-4">
        {[["Theme result", event.win], ...event.facts].map(([label, value]) => (
          <div key={label}>
            <dt className="portfolio-date">{label}</dt>
            <dd className="mt-1 text-lg font-semibold leading-snug">{value}</dd>
          </div>
        ))}
      </dl>
      <section
        id="challenge"
        className="grid items-center gap-6 md:grid-cols-[1.25fr_1fr] md:gap-12"
      >
        <div>
          <h2 className="text-2xl font-semibold">The challenge</h2>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">{event.brief}</p>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">{event.rules}</p>
          <div className="mt-4 flex flex-wrap gap-x-5">
            {[event.official, event.theme].map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="research-link"
              >
                {link.label} <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            ))}
          </div>
        </div>
        <figure data-gallery="" className="mx-auto max-w-sm">
          <a
            className="block w-full cursor-zoom-in overflow-hidden rounded-xl border"
            href={event.arena.src}
          >
            <img
              src={event.arena.src}
              alt={event.arena.alt}
              className="aspect-square w-full object-contain"
            />
          </a>
          <figcaption className="mt-2 text-sm text-muted-foreground">
            {event.arena.caption}
          </figcaption>
        </figure>
      </section>
      <RobotRun run={year === "2024-25" ? "builder" : "maze"} />
      <section id="season">
        <h2 className="mb-6 text-2xl font-semibold">Our season</h2>
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <ol className="space-y-7">
            {event.stories.map(({ heading, text }, i) => (
              <li key={heading} className="flex gap-4">
                <span className="portfolio-date mt-1 shrink-0 whitespace-nowrap" aria-hidden="true">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-xl font-semibold leading-tight">{heading}</h3>
                  <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <EventGallery event={event} />
        </div>
      </section>
      <Certificates {...competitionCertificates[event.project]} />
      <EYantraTeam />
      <div className="flex flex-wrap items-center justify-between gap-x-5 border-t pt-4">
        <a className="research-link" href={achievementHref("e-yantra")}>
          <ArrowLeft aria-hidden="true" className="size-4" />
          {eYantra.title}
        </a>
        <a className="research-link" href={project.href}>
          {project.title} project <ArrowRight aria-hidden="true" className="size-4" />
        </a>
      </div>
    </DetailPage>
  );
}

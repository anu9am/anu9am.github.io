import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Certificates from "@/components/detail/Certificates";
import DetailPage from "@/components/detail/DetailPage";
import SignalHero from "@/components/SignalHero";
import { achievementHref, eYantra, type Achievement } from "@/data/achievements";
import { projects } from "@/data/projects";
import { DATA } from "@/data/resume";

export default function AchievementPage({
  event,
  season = false,
}: {
  event: Achievement;
  season?: boolean;
}) {
  const section = DATA.sections.hackathons;
  const project = event.project && projects[event.project];
  return (
    <DetailPage
      hero={
        <SignalHero
          label={season ? event.menuTitle : section.heading}
          title={event.title}
          image={event.image}
          institution
        >
          <p className="text-xl font-bold">{event.location}</p>
          <p className="portfolio-date mt-2">{event.dates}</p>
          {event.win && <p className="mt-2 font-medium">{event.win}</p>}
        </SignalHero>
      }
    >
      <div className="grid gap-8 pt-2 lg:grid-cols-2 lg:gap-12">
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
                {season ? "View robot project" : project.title}{" "}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
              <a className="research-link" href={project.href + "#certificate"}>
                Certificate <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          )}
        </div>
        <div>
          <div data-gallery="" className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-5">
            {event.photos.map(({ src, alt, portrait, contain }) => (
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
                      (portrait ? "aspect-[3/4]" : "aspect-[4/3]") +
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
          {event.source && (
            <p className="mt-4 text-sm text-muted-foreground">
              Additional photos from{" "}
              <a className="underline underline-offset-4 hover:text-foreground" href={event.source}>
                Arpita Kumari’s event coverage
              </a>
              .
            </p>
          )}
        </div>
      </div>
      {event.certificate && <Certificates layout="wide" pages={[event.certificate]} />}
      <a
        className="research-link w-fit"
        href={season ? achievementHref("e-yantra") : "/#hackathons"}
      >
        <ArrowLeft aria-hidden="true" className="size-4" />{" "}
        {season ? eYantra.title : "All " + section.heading}
      </a>
    </DetailPage>
  );
}

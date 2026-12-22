import { seasonHref, type SeasonId } from "@/data/achievements";
import SignalHero from "@/components/SignalHero";
import CountryFlag from "@/components/CountryFlag";

export default function EYantraHero({
  title,
  image,
  season,
  result,
}: {
  title: string;
  image: string;
  season: SeasonId;
  result: string;
}) {
  return (
    <SignalHero label="Project" title={title} image={image} alt={title + " Profile"}>
      <p className="text-muted-foreground font-medium text-sm">Demonstrated at</p>
      <div className="group flex items-start gap-4 w-full text-left mt-2">
        <img src="/Logos/eYantra.svg" alt="" className="institution-logo" />
        <div className="flex-1 min-w-0 gap-1 flex flex-col justify-center">
          <div className="font-semibold text-base md:text-lg leading-none">
            <a
              className="underline decoration-muted-foreground/50 underline-offset-4 hover:decoration-current"
              href={seasonHref(season)}
            >
              e-Yantra Robotics Competition
            </a>
          </div>
          <div className="font-sans text-sm font-medium text-foreground flex items-center gap-1.5">
            IIT Bombay, India
            <CountryFlag country="IN" compact />
          </div>
          <div className="text-sm text-muted-foreground mt-1">
            <span className="portfolio-date">{season.replace("-", "–")} Season</span>{" "}
            <span className="block sm:inline">({result})</span>
          </div>
        </div>
      </div>
    </SignalHero>
  );
}

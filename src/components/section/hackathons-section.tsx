import { achievements, achievementHref } from "@/data/achievements";
import PortfolioEntry from "./PortfolioEntry";

export default function HackathonsSection() {
  return (
    <ul className="mt-5 divide-y border-t">
      {Object.entries(achievements).map(([slug, event]) => (
        <PortfolioEntry
          key={slug}
          href={achievementHref(slug)}
          logo={event.image}
          title={event.title}
          context={event.location}
          date={event.dates}
        >
          {event.win && <p className="mt-1 text-sm font-medium">{event.win}</p>}
          <p className="entry-description mt-2">{event.description}</p>
        </PortfolioEntry>
      ))}
    </ul>
  );
}

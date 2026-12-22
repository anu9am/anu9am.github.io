import { internships, internshipDates } from "@/data/internships";
import { ArrowUpRight } from "lucide-react";

export default function WorkSection() {
  return (
    <ul className="mt-5 divide-y border-t">
      {Object.values(internships).map((work) => (
        <li key={work.href}>
          <a href={work.href} className="research-entry group">
            <img src={work.logoUrl} alt="" className="homepage-logo" />
            <div className="flex flex-col gap-1 md:flex-row md:items-center md:justify-between md:gap-4">
              <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:gap-3">
                <h3 className="flex items-center gap-1 text-lg font-semibold leading-tight group-hover:underline underline-offset-4 md:text-xl">
                  {work.company}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 text-muted-foreground group-hover:text-foreground"
                  />
                </h3>
                <p className="text-sm text-muted-foreground">{work.location}</p>
              </div>
              <p className="portfolio-date md:shrink-0">{internshipDates(work)}</p>
            </div>
            <div className="entry-body">
              <p className="flex flex-col gap-x-3 gap-y-1 text-sm sm:flex-row sm:flex-wrap sm:items-baseline">
                <span className="font-medium">{work.title}</span>
                {work.supervisor && (
                  <span className="text-muted-foreground sm:border-l sm:pl-3">
                    Supervised by {work.supervisor}
                  </span>
                )}
              </p>
              <p className="mt-2 max-w-[80ch] text-pretty text-sm leading-relaxed text-muted-foreground">
                {work.description}
              </p>
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}

import { internships, internshipDates } from "@/data/internships";
import { ArrowRight } from "lucide-react";

export default function WorkSection() {
  return (
    <ul className="mt-5 divide-y border-t">
      {Object.values(internships).map((work) => (
        <li key={work.href} className="portfolio-entry group relative">
          <img src={work.logoUrl} alt="" className="homepage-logo" />
          <div className="flex flex-col gap-1 md:flex-row md:items-center md:justify-between md:gap-4">
            <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:gap-3">
              <h3 className="entry-title">
                <a
                  href={work.href}
                  className="project-link flex items-center gap-1 group-hover:underline underline-offset-4"
                >
                  {work.company}
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 text-muted-foreground group-hover:text-foreground"
                  />
                </a>
              </h3>
              <p className="text-sm text-muted-foreground">
                {work.location} · {work.mode}
              </p>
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
            <p className="entry-description mt-2">{work.description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

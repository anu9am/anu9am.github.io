import { internships, internshipDates } from "@/data/internships";
import { ArrowUpRight } from "lucide-react";

export default function WorkSection() {
  return (
    <div className="w-full grid grid-cols-1 gap-6">
      {Object.values(internships).map((work) => (
        <a
          key={work.company}
          href={work.href}
          className="flex items-start md:items-center gap-x-3 justify-between w-full text-left py-2 group hover:no-underline transition-colors"
        >
          <img src={work.logoUrl} alt="" className="homepage-logo self-start" />
          <div className="flex flex-col gap-2 w-full min-w-0">
            <div className="flex flex-col md:flex-row justify-between w-full min-w-0 gap-2 md:gap-4">
              <div className="flex-1 min-w-0 gap-1 flex flex-col">
                <div className="font-semibold leading-none flex items-center gap-2">
                  {work.company}

                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-muted-foreground transition-all duration-300 group-hover:text-foreground group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </div>
                <div className="font-sans text-sm font-medium text-foreground">{work.location}</div>
                <div className="font-sans text-sm text-muted-foreground">{work.title}</div>
              </div>

              <div className="flex flex-col md:items-end text-left md:text-right gap-1 flex-none mt-1 md:mt-0">
                <div className="order-2 md:order-1 text-xs tabular-nums text-muted-foreground">
                  {internshipDates(work)}
                </div>

                {work.supervisor && (
                  <div className="order-1 md:order-2 font-sans text-sm italic text-muted-foreground">
                    Supervisor: {work.supervisor}
                  </div>
                )}
              </div>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">{work.description}</p>
          </div>
        </a>
      ))}
    </div>
  );
}

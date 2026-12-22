import { ArrowRight } from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";
import SectionBadge from "@/components/SectionBadge";
import { internshipDates, type Internship } from "@/data/internships";

export default function RelatedInternship({ work, alt = "" }: { work: Internship; alt?: string }) {
  return (
    <section id="demonstrated-at">
      <SectionBadge label="Demonstrated At" />
      <div className="flex flex-col gap-2">
        <BlurFade>
          <a
            href={work.href}
            className="institution-row group hover:bg-muted/50 rounded-xl px-2 -mx-2 transition-colors"
          >
            <img src={work.logoUrl} alt={alt} className="institution-logo" />
            <div className="flex-1 min-w-0 gap-1 flex flex-col">
              <div className="font-semibold text-lg leading-none">
                Research Internship at {work.company}
              </div>
              <div className="font-sans text-sm font-medium text-foreground">{work.location}</div>
              <div className="portfolio-date mt-1">{internshipDates(work)}</div>
            </div>
            <ArrowRight
              aria-hidden="true"
              className="size-5 shrink-0 text-muted-foreground group-hover:text-primary max-[28rem]:absolute max-[28rem]:right-2 max-[28rem]:top-4"
            />
          </a>
        </BlurFade>
      </div>
    </section>
  );
}

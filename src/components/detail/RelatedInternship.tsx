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
            className="group flex items-start md:items-center gap-4 w-full text-left py-4 hover:bg-muted/50 rounded-xl px-2 -mx-2 transition-colors cursor-pointer"
          >
            <img
              src={work.logoUrl}
              alt={alt}
              className="size-16 max-sm:size-18 md:size-20 p-1 border rounded-xl shadow ring-4 ring-border overflow-hidden object-contain flex-none bg-muted"
            />
            <div className="flex-1 min-w-0 gap-1 flex flex-col">
              <div className="font-semibold text-lg leading-none">
                Research Internship at {work.company}
              </div>
              <div className="font-sans text-sm font-medium text-foreground">{work.location}</div>
              <div className="font-sans text-sm italic text-muted-foreground mt-1">
                {internshipDates(work)}
              </div>
            </div>
            <div className="shrink-0 text-muted-foreground group-hover:text-primary transform transition-transform duration-300 group-hover:translate-x-1 pr-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14"></path>
                <path d="m12 5 7 7-7 7"></path>
              </svg>
            </div>
          </a>
        </BlurFade>
      </div>
    </section>
  );
}

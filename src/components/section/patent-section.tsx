import { ArrowUpRight } from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";

export default function PatentSection() {
  return (
    <section id="patent">
      <div className="flex min-h-0 flex-col gap-y-6">
        <BlurFade>
          <h2 className="text-xl font-bold">{DATA.sections.patent.heading}</h2>
        </BlurFade>

        <div className="flex flex-col gap-8">
          {DATA.patent.map((item) => (
            <BlurFade key={item.applicationNumber}>
              <div className="flex items-start gap-x-3 w-full">
                {item.logoUrl ? (
                  <img src={item.logoUrl} alt="" className="homepage-logo" />
                ) : (
                  <div className="homepage-logo" />
                )}

                <div className="w-full flex flex-col sm:flex-row justify-between items-start gap-2 sm:gap-4 min-w-0">
                  <div className="flex flex-col gap-1.5 min-w-0">
                    <h3 className="font-semibold text-base sm:text-lg leading-none">
                      {item.title}
                    </h3>
                    <div className="font-medium text-sm text-foreground flex flex-wrap items-center gap-2 mt-1">
                      <span className="text-primary font-semibold">{item.status}</span>
                      <span className="text-muted-foreground hidden sm:inline">•</span>
                      <span className="text-muted-foreground">No. {item.applicationNumber}</span>
                    </div>
                    <a
                      href={item.searchUrl}
                      className="research-link w-fit"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Search the Indian Patent Office
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="text-sm text-muted-foreground sm:text-right shrink-0 mt-1 sm:mt-0">
                    {item.date}
                  </div>
                </div>
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}

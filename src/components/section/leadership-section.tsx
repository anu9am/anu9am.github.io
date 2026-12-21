import { Users } from "lucide-react";
import { DATA } from "@/data/resume";
import BlurFade from "@/components/magicui/blur-fade";

function LeadershipLogo({ src }: { src?: string }) {
  if (!src) {
    return (
      <div
        aria-hidden="true"
        className="homepage-logo flex items-center justify-center text-muted-foreground"
      >
        <Users className="size-5 md:size-6 opacity-60" aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt=""
      className="homepage-logo"
    />
  );
}

export default function LeadershipSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-6">
      <BlurFade>
        <h2 className="text-xl font-bold">{DATA.sections.leadership.heading}</h2>
      </BlurFade>

      <div className="flex flex-col gap-6">
        {DATA.leadership.map((item) => (
          <BlurFade key={item.title}>
            <div className="flex items-start gap-x-4 w-full">
              <LeadershipLogo src={item.logoUrl} />

              <div className="flex-1 min-w-0 flex flex-col gap-1.5">
                <div className="w-full flex flex-col sm:flex-row justify-between items-start gap-1 sm:gap-4 min-w-0">
                  <div className="flex flex-col gap-1 min-w-0">
                    <h3 className="font-semibold text-base sm:text-lg leading-snug text-foreground">
                      {item.title}
                    </h3>
                    <div className="font-sans text-sm font-medium text-foreground">
                      {item.role}
                    </div>
                    <div className="font-sans text-sm text-muted-foreground">
                      {item.location}
                    </div>
                  </div>

                  <div className="text-xs sm:text-sm text-muted-foreground sm:text-right shrink-0 mt-0.5 sm:mt-0 tabular-nums">
                    {item.date}
                  </div>
                </div>

                {item.description && (
                  <p className="font-sans text-sm text-muted-foreground leading-relaxed mt-0.5">
                    {item.description}
                  </p>
                )}
              </div>
            </div>
          </BlurFade>
        ))}
      </div>
    </div>
  );
}

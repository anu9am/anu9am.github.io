/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { Users } from "lucide-react";
import { DATA } from "@/data/resume";
import BlurFade from "@/components/magicui/blur-fade";

const BLUR_FADE_DELAY = 0.04;

function LeadershipLogo({ src, alt }: { src?: string; alt: string }) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return (
      <div
        aria-label={`${alt} placeholder logo`}
        className="size-12 md:size-16 bg-card shrink-0 overflow-hidden p-1 border rounded-xl shadow ring-2 ring-border flex items-center justify-center flex-none text-muted-foreground"
      >
        <Users className="size-5 md:size-6 opacity-60" aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className="size-12 md:size-16 bg-card shrink-0 overflow-hidden p-1 border rounded-xl shadow ring-2 ring-border object-contain flex-none"
      onError={() => setImageError(true)}
    />
  );
}

export default function LeadershipSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-6">
      <BlurFade delay={BLUR_FADE_DELAY * 14}>
        <h2 className="text-xl font-bold">{DATA.sections.leadership.heading}</h2>
      </BlurFade>

      <div className="flex flex-col gap-6">
        {DATA.leadership.map((item, index) => (
          <BlurFade key={item.title} delay={BLUR_FADE_DELAY * 15 + index * 0.05}>
            <div className="flex items-start gap-x-4 w-full">
              <LeadershipLogo src={item.logoUrl} alt={item.title} />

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

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { ArrowUpRight, FileText } from "lucide-react";
import { DATA } from "@/data/resume";
import BlurFade from "@/components/magicui/blur-fade";

const BLUR_FADE_DELAY = 0.04;

interface AuthorSegment {
  readonly text: string;
  readonly bold?: boolean;
}

export interface PublicationItem {
  readonly title: string;
  readonly conference: string;
  readonly authors: readonly AuthorSegment[];
  readonly preprint?: string;
  readonly preprintUrl?: string;
  readonly logoUrl?: string;
}

function ConferenceLogo({ src, alt }: { src?: string; alt: string }) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return (
      <div
        aria-label={`${alt} placeholder logo`}
        className="size-12 md:size-16 bg-card shrink-0 overflow-hidden p-1 border rounded-xl shadow ring-2 ring-border flex items-center justify-center flex-none text-muted-foreground"
      >
        <FileText className="size-5 md:size-6 opacity-60" aria-hidden="true" />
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

function PublicationCard({
  paper,
  delay,
}: {
  paper: PublicationItem;
  delay: number;
}) {
  return (
    <BlurFade delay={delay}>
      <div className="flex items-start gap-x-4 w-full">
        <ConferenceLogo src={paper.logoUrl} alt={paper.conference} />

        <div className="flex-1 min-w-0 flex flex-col gap-1">
          <h4 className="font-semibold text-base sm:text-lg leading-snug text-foreground">
            {paper.title}
          </h4>

          <div className="font-sans text-sm font-medium text-foreground/90">
            {paper.conference}
          </div>

          <div className="font-sans text-sm text-muted-foreground">
            {paper.authors.map((segment, idx) =>
              segment.bold ? (
                <strong key={idx} className="font-semibold text-foreground">
                  {segment.text}
                </strong>
              ) : (
                <span key={idx}>{segment.text}</span>
              )
            )}
          </div>

          {paper.preprint && (
            <div className="font-sans text-xs sm:text-sm text-muted-foreground mt-0.5">
              <span>Preprint: </span>
              {paper.preprintUrl ? (
                <a
                  href={paper.preprintUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-primary hover:underline font-medium"
                >
                  <span>{paper.preprint}</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span>{paper.preprint}</span>
              )}
            </div>
          )}
        </div>
      </div>
    </BlurFade>
  );
}

export default function PublicationsSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-6">
      <BlurFade delay={BLUR_FADE_DELAY * 10}>
        <h2 className="text-xl font-bold">{DATA.sections.publications.heading}</h2>
      </BlurFade>

      <div className="flex flex-col gap-8">
        {DATA.publications.map((group, groupIdx) => (
          <div key={group.category} className="flex flex-col gap-5">
            <BlurFade delay={BLUR_FADE_DELAY * 10.5 + groupIdx * 0.05}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground border-b border-border pb-1.5">
                {group.category}
              </h3>
            </BlurFade>

            <div className="flex flex-col gap-6">
              {group.items.map((paper, itemIdx) => (
                <PublicationCard
                  key={paper.title}
                  paper={paper}
                  delay={BLUR_FADE_DELAY * 11 + (groupIdx * 3 + itemIdx) * 0.04}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import { ArrowUpRight, FileText } from "lucide-react";
import { DATA } from "@/data/resume";
import BlurFade from "@/components/magicui/blur-fade";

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

function ConferenceLogo({ src }: { src?: string }) {
  if (!src) {
    return (
      <div
        aria-hidden="true"
        className="homepage-logo flex items-center justify-center text-muted-foreground"
      >
        <FileText className="size-5 md:size-6 opacity-60" aria-hidden="true" />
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

function PublicationCard({
  paper,
}: {
  paper: PublicationItem;
}) {
  return (
    <BlurFade>
      <div className="flex items-start gap-x-4 w-full">
        <ConferenceLogo src={paper.logoUrl} />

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
                  className="inline-flex max-w-full items-center gap-1 text-primary underline underline-offset-2 font-medium"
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
      <BlurFade>
        <h2 className="text-xl font-bold">{DATA.sections.publications.heading}</h2>
      </BlurFade>

      <div className="flex flex-col gap-8">
        {DATA.publications.map((group) => (
          <div key={group.category} className="flex flex-col gap-5">
            <BlurFade>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground border-b border-border pb-1.5">
                {group.category}
              </h3>
            </BlurFade>

            <div className="flex flex-col gap-6">
              {group.items.map((paper) => (
                <PublicationCard
                  key={paper.title}
                  paper={paper}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

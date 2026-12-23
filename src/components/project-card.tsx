import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
interface Props {
  title: string;
  href: string;
  description: string;
  dates: string;
  tags: readonly string[];
  image?: string;
  video?: string;
  links?: readonly {
    icon: React.ReactNode;
    type: string;
    href: string;
  }[];
  className?: string;
}

export function ProjectCard({
  title,
  href,
  description,
  dates,
  tags,
  image,
  video,
  links,
  className,
}: Props) {
  return (
    <article
      className={cn("group relative flex flex-col gap-4 py-6 md:flex-row md:gap-6", className)}
    >
      {video ? (
        <video
          src={video}
          aria-label={title}
          controls
          playsInline
          className="relative z-10 aspect-[35/22] w-full rounded-xl object-cover md:w-1/4 md:self-start"
        />
      ) : image ? (
        <img
          src={image}
          alt=""
          className="aspect-[35/22] w-full rounded-xl object-cover md:w-1/4 md:self-start"
        />
      ) : null}
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex flex-col gap-1 lg:flex-row lg:items-baseline lg:justify-between lg:gap-4">
          <h3 className="entry-title">
            <a
              href={href}
              className="project-link flex items-center gap-1 group-hover:underline underline-offset-4"
            >
              {title}
              <ArrowRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            </a>
          </h3>
          <p className="portfolio-date shrink-0">{dates}</p>
        </div>
        <p className="entry-description">{description}</p>
        {links && links.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 inline-flex items-center gap-1 underline"
              >
                {link.icon}
                {link.type}
              </a>
            ))}
          </div>
        )}
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <Badge
                key={tag}
                className="text-xs font-medium border-0 bg-muted text-muted-foreground h-6 w-fit px-2"
                variant="outline"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

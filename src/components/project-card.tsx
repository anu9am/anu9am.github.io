import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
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
      className={cn(
        "relative flex flex-col h-full border rounded-xl transition-shadow hover:ring-2 hover:ring-muted",
        className,
      )}
    >
      {video ? (
        <video
          src={video}
          aria-label={title}
          controls
          playsInline
          className="relative z-10 h-48 w-full rounded-t-xl object-cover"
        />
      ) : image ? (
        <img src={image} alt="" className="w-full h-48 object-cover rounded-t-xl" />
      ) : null}
      <div className="p-4 sm:p-6 flex flex-col gap-3 flex-1">
        <h3 className="font-semibold">
          <a href={href} className="project-link flex justify-between items-start gap-2">
            {title}
            <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          </a>
        </h3>
        <p className="text-xs text-muted-foreground">{dates}</p>
        <p className="text-sm flex-1 leading-relaxed text-muted-foreground">{description}</p>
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
          <div className="flex flex-wrap gap-1 mt-auto">
            {tags.map((tag) => (
              <Badge
                key={tag}
                className="text-[11px] font-medium border border-border h-6 w-fit px-2"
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

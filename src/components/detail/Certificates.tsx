import BlurFade from "@/components/magicui/blur-fade";
import SectionBadge from "@/components/SectionBadge";
import { cn } from "@/lib/utils";

export default function Certificates({
  pages,
  layout = "standard",
}: {
  pages: readonly { src: string; alt: string; width: number; height: number }[];
  layout?: "standard" | "compact" | "wide" | "full";
}) {
  return (
    <section id="certificate" data-gallery="">
      <SectionBadge label="Certificate" />
      <div
        className={cn(
          "flex flex-col items-center gap-6",
          (pages.length > 1 || layout === "compact") && "md:flex-row justify-center",
          (layout === "wide" || layout === "full") && "w-full",
        )}
      >
        {pages.map(({ src, alt, width, height }) => (
          <BlurFade
            key={src}
            className={cn(
              "w-full",
              pages.length > 1 && "md:flex-1",
              layout === "standard" && "max-w-[500px]",
              layout === "wide" && "max-w-[800px]",
              layout === "compact" && "max-w-[400px]",
            )}
          >
            <a
              href={src}
              className="block w-full cursor-zoom-in rounded-xl overflow-hidden border shadow-sm ring-2 ring-border bg-muted"
            >
              <img
                src={src}
                alt={alt}
                width={width}
                height={height}
                loading="lazy"
                className="w-full h-auto"
              />
            </a>
          </BlurFade>
        ))}
      </div>
    </section>
  );
}

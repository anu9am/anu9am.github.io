import BlurFade from "@/components/magicui/blur-fade";
import SectionBadge from "@/components/SectionBadge";
import { cn } from "@/lib/utils";

export default function Certificates({
  pages,
  layout = "standard",
  zoomable = false,
}: {
  pages: readonly { src: string; alt: string }[];
  zoomable?: boolean;
  layout?: "standard" | "compact" | "wide" | "full";
}) {
  return (
    <section id="certificate" data-gallery={zoomable ? "" : undefined}>
      <SectionBadge label="Certificate" />
      <div
        className={cn(
          "flex flex-col items-center gap-6",
          (pages.length > 1 || layout === "compact") && "md:flex-row justify-center",
          (layout === "wide" || layout === "full") && "w-full",
        )}
      >
        {pages.map(({ src, alt }) => (
          <BlurFade
            key={src}
            className={cn(
              pages.length > 1 && "flex-1 w-full",
              layout === "wide" && "w-full",
              pages.length > 1 && layout === "compact" && "max-w-[400px]",
            )}
          >
            <div
              className={cn(
                "w-full rounded-xl overflow-hidden border shadow-sm ring-2 ring-border bg-muted",
                layout === "standard" && "max-w-[500px]",
                layout === "wide" && "max-w-[800px] mx-auto",
                layout === "compact" && pages.length === 1 && "max-w-[400px]",
              )}
            >
              {zoomable ? (
                <a href={src} className="block w-full cursor-zoom-in">
                  <img
                    src={src}
                    alt={alt}
                    loading="lazy"
                    className="w-full h-auto object-contain"
                  />
                </a>
              ) : (
                <img src={src} alt={alt} className="w-full h-auto object-contain" />
              )}
            </div>
          </BlurFade>
        ))}
      </div>
    </section>
  );
}

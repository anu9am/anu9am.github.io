interface Figure {
  src: string;
  alt: string;
}

export default function RobotFigures({ figures }: { figures: Figure[] }) {
  return (
    <div
      data-gallery=""
      className={"mt-5 grid gap-5 " + (figures.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2")}
    >
      {figures.map(({ src, alt }) => (
        <figure key={src} className="min-w-0">
          <a
            href={src}
            className="block w-full cursor-zoom-in overflow-hidden rounded-xl border bg-muted/40 motion-safe:transition-transform motion-safe:hover:scale-[1.015]"
          >
            <img
              src={src}
              alt={alt}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] max-h-80 w-full object-contain"
            />
          </a>
          <figcaption className="mt-2 text-pretty text-sm leading-snug text-muted-foreground">
            {alt}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

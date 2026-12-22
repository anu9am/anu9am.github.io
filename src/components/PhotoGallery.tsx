interface GalleryProps {
  photos: { src: string; alt: string }[];
  layout: "photos" | "diagrams" | "maze";
}

export default function PhotoGallery({ photos, layout }: GalleryProps) {
  const square = layout === "photos";
  return (
    <div
      data-gallery=""
      className={
        square
          ? "grid grid-cols-2 sm:grid-cols-3 gap-3"
          : layout === "maze"
            ? "grid sm:grid-cols-2 gap-4"
            : "grid sm:grid-cols-3 gap-4"
      }
    >
      {photos.map(({ src, alt }) => (
        <a
          key={src}
          href={src}
          className="block cursor-zoom-in overflow-hidden rounded-xl border shadow-sm bg-muted motion-safe:transition-transform motion-safe:hover:scale-[1.02]"
        >
          <img
            src={src}
            alt={alt}
            className={
              square
                ? "w-full aspect-square object-cover"
                : layout === "maze"
                  ? "w-full aspect-[4/3] object-cover"
                  : "w-full aspect-[4/3] object-contain p-2"
            }
          />
        </a>
      ))}
    </div>
  );
}

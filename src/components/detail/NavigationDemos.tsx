const recordings = [
  ["Vision_Demo", "Following a route with overhead ArUco guidance"],
  ["Line_Demo1", "Line following on two wheels, first run"],
  ["Line_Demo2", "Line following on two wheels, second run"],
];

export default function NavigationDemos() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {recordings.map(([file, caption], i) => (
        <figure key={file} className={i === 0 ? "sm:col-span-2" : ""}>
          <video
            src={"/Photos/eYantra/" + file + ".mp4"}
            aria-label={caption}
            controls
            muted
            playsInline
            preload="metadata"
            className="aspect-video w-full rounded-xl border bg-black object-contain"
          />
          <figcaption className="mt-2 text-sm leading-snug text-muted-foreground">
            {caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

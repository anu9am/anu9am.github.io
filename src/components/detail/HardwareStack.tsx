import BlurFade from "@/components/magicui/blur-fade";
import SectionBadge from "@/components/SectionBadge";

export default function HardwareStack({
  rows,
}: {
  rows: readonly { component: string; purpose: string }[];
}) {
  return (
    <section id="hardware-stack">
      <SectionBadge label="Hardware and sensors" />
      <BlurFade>
        <dl className="divide-y rounded-xl border text-sm">
          {rows.map(({ component, purpose }) => (
            <div
              key={component}
              className="grid gap-1 px-4 py-4 sm:grid-cols-[1fr_2fr] sm:gap-6 sm:px-6"
            >
              <dt className="font-semibold">{component}</dt>
              <dd className="leading-relaxed text-muted-foreground">{purpose}</dd>
            </div>
          ))}
        </dl>
      </BlurFade>
    </section>
  );
}

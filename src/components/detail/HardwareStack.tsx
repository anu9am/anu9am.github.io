import BlurFade from "@/components/magicui/blur-fade";
import SectionBadge from "@/components/SectionBadge";
import { cn } from "@/lib/utils";

export default function HardwareStack({
  rows,
}: {
  rows: readonly { component: string; purpose: string }[];
}) {
  return (
    <section id="hardware-stack">
      <SectionBadge label="Hardware Stack" />
      <BlurFade>
        <div
          className="overflow-x-auto rounded-xl border border-border"
          role="region"
          aria-label="Hardware specifications"
          tabIndex={0}
        >
          <table className="min-w-[28rem] w-full text-sm text-left text-muted-foreground">
            <thead className="text-xs text-foreground uppercase bg-muted/50">
              <tr>
                <th scope="col" className="px-6 py-4 border-b border-border">
                  Component
                </th>
                <th scope="col" className="px-6 py-4 border-b border-border">
                  Purpose
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ component, purpose }, index) => (
                <tr
                  key={component}
                  className={cn(
                    "bg-background hover:bg-muted/20 transition-colors",
                    index < rows.length - 1 && "border-b border-border",
                  )}
                >
                  <td className="px-6 py-4 font-medium text-foreground min-w-[200px]">
                    {component}
                  </td>
                  <td className="px-6 py-4 leading-relaxed">{purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </BlurFade>
    </section>
  );
}

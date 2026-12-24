import { ArrowRight } from "lucide-react";

export type Stages = readonly (readonly [label: string, signal: string])[];

export default function SystemDiagram({ title, stages }: { title: string; stages: Stages }) {
  return (
    <figure className="system-diagram">
      <figcaption className="portfolio-date">{title}</figcaption>
      <ol>
        {stages.map(([label, signal], index) => (
          <li key={label}>
            {index > 0 && <ArrowRight aria-hidden="true" className="size-5" />}
            <span>
              <strong>{label}</strong>
              {signal}
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

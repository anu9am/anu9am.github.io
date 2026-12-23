import type { ReactNode } from "react";

export default function StudySteps({
  title,
  steps,
  children,
  id = "project-details",
}: {
  title: string;
  steps: readonly [string, string][];
  children: ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="border-t pt-7">
      <h2 className="mb-6 text-2xl font-semibold">{title}</h2>
      <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
        <ol className="space-y-6">
          {steps.map(([heading, text], index) => (
            <li className="flex gap-4" key={heading}>
              <span aria-hidden="true" className="portfolio-date mt-1 shrink-0">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-xl font-semibold leading-tight">{heading}</h3>
                <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ol>
        {children}
      </div>
    </section>
  );
}

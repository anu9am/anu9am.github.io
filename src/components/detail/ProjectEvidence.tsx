import { ArrowRight, ArrowUp, ArrowUpRight } from "lucide-react";
import { experiments } from "@/data/experiments";
import { preprints } from "@/data/publications";
import SystemDiagram from "./SystemDiagram";

const studies = [
  {
    id: "magnav",
    title: "Guidance in bright light",
    source: "MagNav · Table I",
    setup:
      "Both tracks followed the same 2,742 mm course. A spotlight above 10,000 lux illuminated the corner. The optical array read black tape and the Hall sensors read a magnetic strip.",
    columns: ["Measure", "Optical", "Magnetic"],
    rows: [
      ["Distance travelled", "789 mm", "2,742\u00a0mm"],
      ["Peak error in the light zone", "Track lost", "8.2 mm"],
      ["Full-course RMS error", "Incomplete run", "2.14 mm"],
    ],
    finding:
      "Only the magnetic run reached the finish. Comparing full-course errors would require a complete optical run.",
  },
  {
    id: "lqr-aruco",
    title: "Balance with an offset payload",
    source: "LQR-ArUco Fusion · Table II",
    setup:
      "With the load held to one side, we tested a 5 mm bump and a 30 cm pivoting ramp. Each cell shows successful crossings out of five trials at that load.",
    columns: ["Payload", "Speed bump", "Pivoting ramp"],
    rows: [
      ["10 g", "5 / 5", "5 / 5"],
      ["20 g", "5 / 5", "5 / 5"],
      ["35 g", "4 / 5", "3 / 5"],
    ],
    finding:
      "At 35 g the robot tipped sideways in three of ten trials across the two obstacles. In a separate set of five navigation trials, the mean position error was 3.1 cm.",
  },
];

function NavigationResults() {
  return (
    <div className="study-results">
      {studies.map((study) => {
        const paper = preprints.find(({ id }) => id === study.id)!;
        return (
          <section key={study.id} id={paper.projectAnchor}>
            <h3 className="text-xl font-semibold">{study.title}</h3>
            <p>{study.setup}</p>
            <table>
              <caption className="sr-only">
                {study.title} · {study.source}
              </caption>
              <thead>
                <tr>
                  {study.columns.map((label) => (
                    <th key={label} scope="col">
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {study.rows.map(([label, left, right]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    <td>{left}</td>
                    <td>{right}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>{study.finding}</p>
            <a
              className="research-link"
              href={"https://arxiv.org/pdf/" + paper.arxiv + "#page=5"}
              target="_blank"
              rel="noopener noreferrer"
            >
              {study.source} · PDF <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </section>
        );
      })}
    </div>
  );
}

export default function ProjectEvidence({ project }: { project: keyof typeof experiments }) {
  const { diagram, stages, title, observation, limit, evidence } = experiments[project];
  const Arrow = evidence[1].startsWith("#") ? ArrowUp : ArrowRight;
  return (
    <section id="experiments" className="border-t pt-7">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <SystemDiagram title={diagram} stages={stages} />
      <div className="mt-5 grid gap-4 text-pretty leading-relaxed text-muted-foreground md:grid-cols-2 md:gap-10">
        <p>{observation}</p>
        <p>{limit}</p>
      </div>
      <a className="research-link mt-2" href={evidence[1]}>
        {evidence[0]} <Arrow aria-hidden="true" className="size-4" />
      </a>
      {project === "AutonomousSBR" && <NavigationResults />}
    </section>
  );
}

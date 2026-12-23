import { Play } from "lucide-react";

const runs = {
  builder: {
    title: "Grand final at IIT Bombay",
    src: "/Photos/Projects/BalancingBuilder/HardwareDemo.mp4",
    poster: "/Photos/Competitions/Builder-Run.jpg",
    description:
      "Our Balancing Builder run on the city track, filmed from the stage and at wheel level.",
    chapters: [
      [0, "Team BB #2976 at the start"],
      [52, "Balancing near a raised section of track"],
      [104, "Approaching a block at the pickup zone"],
      [192, "The gripper and block in close-up"],
    ],
  },
  simulation: {
    title: "Pick and place in CoppeliaSim",
    src: "/Photos/Projects/BalancingBuilder/SimulationDemo.mp4",
    poster: "/Photos/Projects/BalancingBuilder/Simulation-Arena.png",
    description:
      "In simulation, the wheels keep moving under the body as the gripper lifts the block, turns and lets go.",
    chapters: [
      [3, "Lining up the gripper"],
      [15, "Closing the jaws around the cube"],
      [40, "Turning with the load"],
      [54, "Releasing the block"],
    ],
  },
  maze: {
    title: "Task 6 warehouse run",
    src: "/Photos/Projects/MazeSolver/HardwareDemo.mp4",
    poster: "/Photos/Projects/MazeSolver/PhysicalRobot.jpg",
    description:
      "The overhead view follows our robot through the maze. The command centre on the left logs each flag and its sensor readings.",
    chapters: [
      [0, "Starting the autonomous run"],
      [50, "First flag and moisture reading"],
      [110, "Reaching the third measuring point"],
      [227, "Fifth flag and final readings"],
      [239, "Reviewing the five reports"],
    ],
  },
} as const;

function timestamp(seconds: number) {
  return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
}

export default function RobotRun({ run }: { run: keyof typeof runs }) {
  const film = runs[run];
  return (
    <section
      id={run === "simulation" ? "simulation" : "robot-run"}
      data-robot-run=""
      className="grid items-center gap-5 border-y py-7 lg:grid-cols-[1.6fr_1fr] lg:gap-9"
    >
      <video
        aria-label={film.title}
        src={film.src}
        poster={film.poster}
        controls
        muted
        playsInline
        preload="none"
        className="aspect-video w-full rounded-xl border bg-black object-contain"
      >
        <a href={film.src}>Open recording</a>
      </video>
      <div>
        <h2 className="text-xl font-semibold">{film.title}</h2>
        <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
          {film.description}
        </p>
        <ol className="mt-3">
          {film.chapters.map(([time, label]) => (
            <li key={time}>
              <a
                data-seek={time}
                href={film.src + "#t=" + time}
                className="flex min-h-11 items-center gap-3 rounded-lg px-2 text-sm hover:bg-muted aria-current:bg-muted aria-current:font-semibold"
              >
                <Play aria-hidden="true" className="size-3.5 shrink-0" />
                <span className="portfolio-date shrink-0">{timestamp(time)}</span>
                {label}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

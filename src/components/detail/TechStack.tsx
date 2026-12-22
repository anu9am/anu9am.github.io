import {
  Activity,
  AudioLines,
  CircuitBoard,
  Cpu,
  Axis3D,
  Network,
  RadioTower,
  SlidersHorizontal,
} from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";
import SectionBadge from "@/components/SectionBadge";

const technologyIcons = {
  "Analog Circuits": CircuitBoard,
  "Autodesk Fusion": "/Icons/fusion.svg",
  "C++": "/Icons/cplusplus.svg",
  "C/C++": "/Icons/cplusplus.svg",
  CNN: Network,
  CoppeliaSim: "/Icons/coppeliasim.svg",
  "Embedded C": "/Icons/c.svg",
  "Fusion 360": "/Icons/fusion.svg",
  "Intel Quartus Prime": "/Icons/intel.svg",
  KiCad: "/Icons/kicad.svg",
  "LQR & PID": SlidersHorizontal,
  MATLAB: "/Icons/matlab.svg",
  "MAX30009 AFE": Cpu,
  "MIT App Inventor": "/Icons/appinventor.svg",
  MPU6050: Axis3D,
  OpenCV: "/Icons/opencv.svg",
  OpenSCAD: "/Icons/openscad.png",
  "PID & LQR Control": SlidersHorizontal,
  "PID Control": SlidersHorizontal,
  Python: "/Icons/python.svg",
  "Raspberry Pi": "/Icons/raspberrypi.svg",
  STM32: "/Icons/st.svg",
  "Sensor Fusion": RadioTower,
  "Signal Processing": Activity,
  "Teensy 4.1": CircuitBoard,
  "Verilog HDL": "/Icons/verilog.svg",
  "Voice Recognition": AudioLines,
} as const;

export default function TechStack({
  technologies,
}: {
  technologies: readonly (keyof typeof technologyIcons)[];
}) {
  return (
    <section id="tech-stack">
      <SectionBadge label="Tech Stack" />
      <div className="flex flex-wrap gap-3 justify-center md:justify-start">
        {technologies.map((name) => {
          const Icon = technologyIcons[name];
          return (
            <BlurFade key={name}>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-muted/50 hover:bg-muted transition-colors border border-border rounded-lg text-sm font-medium text-foreground">
                {typeof Icon === "string" ? (
                  <img src={Icon} alt="" className="size-6 object-contain" />
                ) : (
                  <Icon
                    aria-hidden="true"
                    className="size-6 text-blue-700 dark:text-sky-300"
                    strokeWidth={1.7}
                  />
                )}
                <span>{name}</span>
              </div>
            </BlurFade>
          );
        })}
      </div>
    </section>
  );
}

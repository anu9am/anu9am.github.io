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
  "Analogue Circuits": CircuitBoard,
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
      <SectionBadge label="Tools and technologies" />
      <div className="grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-3 lg:grid-cols-4">
        {technologies.map((name) => {
          const Icon = technologyIcons[name];
          return (
            <BlurFade key={name}>
              <div className="flex items-center gap-3 text-sm font-medium text-foreground">
                {typeof Icon === "string" ? (
                  <img
                    data-tech-icon=""
                    src={Icon}
                    alt=""
                    className="size-7 shrink-0 object-contain"
                  />
                ) : (
                  <Icon
                    aria-hidden="true"
                    className="size-7 shrink-0 text-blue-700 dark:text-sky-300"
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

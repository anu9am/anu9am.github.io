import BlurFade from "@/components/magicui/blur-fade";
import SectionBadge from "@/components/SectionBadge";

const technologyIcons = {
  "Analog Circuits": "/Icons/circuit.png",
  "Autodesk Fusion": "/Icons/fusion.svg",
  "C++": "/Icons/cpp.png",
  "C/C++": "/Icons/cpp.png",
  CNN: "/Icons/signal.png",
  CoppeliaSim: null,
  "Embedded C": "/Icons/cpp.png",
  "Fusion 360": "/Icons/fusion.svg",
  "Intel Quartus Prime": "/Icons/control.png",
  KiCad: null,
  "LQR & PID": "/Icons/pid.png",
  MATLAB: "/Icons/matlab.png",
  "MAX30009 AFE": "/Icons/hardware.png",
  "MIT App Inventor": null,
  MPU6050: "/Icons/sensor.png",
  OpenCV: "/Icons/opencv.png",
  OpenSCAD: "/Icons/openscad.png",
  "PID & LQR Control": "/Icons/control.png",
  "PID Control": "/Icons/pid.png",
  Python: "/Icons/python.png",
  "Raspberry Pi": "/Icons/hardware.png",
  STM32: "/Icons/hardware.png",
  "Sensor Fusion": "/Icons/sensor.png",
  "Signal Processing": "/Icons/signal.png",
  "Teensy 4.1": "/Icons/teensy.png",
  "Verilog HDL": "/Icons/hardware.png",
  "Voice Recognition": "/Icons/voice.png",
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
          const icon = technologyIcons[name];
          return (
            <BlurFade key={name}>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-muted/50 hover:bg-muted transition-colors border border-border rounded-lg text-sm font-medium text-foreground">
                {icon ? (
                  <img src={icon} alt="" className="size-5 object-contain" />
                ) : (
                  <span
                    role="img"
                    aria-label="Icon coming soon"
                    title="Icon coming soon"
                    className="grid size-5 place-items-center rounded border border-dashed border-muted-foreground/60 text-xs text-muted-foreground"
                  >
                    …
                  </span>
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

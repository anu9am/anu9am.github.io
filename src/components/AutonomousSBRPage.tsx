import React from "react";
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";

const BLUR_FADE_DELAY = 0.04;

function SectionBadge({ label }: { label: string }) {
  return (
    <div className="flex flex-col gap-y-4 items-center justify-center my-6">
      <div className="flex items-center w-full">
        <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
        <div className="border bg-primary z-10 rounded-xl px-4 py-1">
          <span className="text-background text-sm font-medium">{label}</span>
        </div>
        <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
      </div>
    </div>
  );
}

export default function AutonomousSBRPage() {
  return (
    <main className="min-h-dvh flex flex-col gap-8 relative">

      {/* BACKGROUND "PROJECT" TEXT */}
      <h1 className="text-[50px] sm:text-[90px] md:text-[120px] font-semibold font-mono bg-linear-to-b from-primary/30 to-secondary/10 text-transparent bg-clip-text absolute -top-10 md:-top-24 left-1/2 -translate-x-1/2 mask-[linear-gradient(to_bottom,black,black_30%,transparent_130%)] tracking-tighter uppercase [-webkit-text-stroke:2px_hsl(var(--primary)/0.6)] md:[-webkit-text-stroke:3px_hsl(var(--primary)/0.6)] whitespace-nowrap pointer-events-none select-none -z-10">
        PROJECT
      </h1>
      
      {/* 1. HERO SECTION */}
      <section id="hero" className="mt-10 md:mt-10">
        <div className="mx-auto w-full space-y-8">
          <div className="gap-4 flex flex-col items-start">
            <BlurFade delay={BLUR_FADE_DELAY}>
              <div className="size-24 md:size-32 border rounded-full shadow-lg ring-4 ring-muted flex items-center justify-center bg-white overflow-hidden">
                <img 
                  alt="Autonomous SBR Profile" 
                  src="/Photos/eYantra/DP_AutoSBR.png" 
                  className="w-full h-full object-cover" 
                />
              </div>
            </BlurFade>
            <div className="gap-2 flex flex-col">
              <BlurFadeText
                delay={BLUR_FADE_DELAY}
                className="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl"
                yOffset={8}
                text="Autonomous Self-Balancing Robot"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. IN A NUTSHELL */}
      <section id="in-a-nutshell">
        <SectionBadge label="In a Nutshell" />
        <BlurFade delay={BLUR_FADE_DELAY * 3}>
          <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
            <p>
              The Autonomous Self-Balancing Robot (SBR) is a dual-navigation robotic platform. It integrates both vision-based navigation using OpenCV and line-based tracking. By combining an MPU6050 IMU, motor encoders, and robust LQR/PID control loops, the robot maintains dynamic equilibrium while traversing complex paths.
            </p>
          </div>
        </BlurFade>
      </section>

      {/* 3. WHY THIS PROJECT IS IMPORTANT */}
      <section id="importance">
        <SectionBadge label="Why this Project is Important" />
        <BlurFade delay={BLUR_FADE_DELAY * 4}>
          <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
            <p>
              Two-wheeled self-balancing robots inherently represent an unstable inverted pendulum problem. Achieving autonomous navigation while balancing requires precise, low-latency state estimation and multi-layered control architectures. This project demonstrates the seamless integration of computer vision with high-frequency hardware control to solve a classic non-linear control problem in real-time.
            </p>
          </div>
        </BlurFade>
      </section>

      {/* 4. PROJECT DETAILS */}
      <section id="project-details">
        <SectionBadge label="Project Details" />
        <div className="flex flex-col gap-6">
          
          {/* Vision Navigation Text */}
          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
              <h3 className="text-foreground font-semibold mb-2">Vision-Based Navigation</h3>
              <ul className="list-disc pl-6 space-y-1">
                <li>Developed an autonomous navigation system using computer vision and ArUco marker detection.</li>
                <li>Implemented camera calibration, robot localization, and real-time path planning using an overhead camera.</li>
                <li>Enabled accurate navigation in controlled environments without requiring onboard cameras or complex sensors.</li>
              </ul>
            </div>
          </BlurFade>

          {/* Vision Navigation Video */}
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <div className="w-full rounded-xl overflow-hidden border shadow-sm ring-2 ring-border bg-muted">
              <video 
                src="/Photos/eYantra/Vision_Demo.mp4" 
                autoPlay 
                loop 
                muted 
                playsInline
                className="w-full h-auto object-cover" 
              />
            </div>
          </BlurFade>

          {/* Line Navigation Text */}
          <BlurFade delay={BLUR_FADE_DELAY * 6}>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
              <h3 className="text-foreground font-semibold mt-4 mb-2">Line-Based Navigation</h3>
              <ul className="list-disc pl-6 space-y-1">
                <li>Implemented autonomous path following while maintaining dynamic balance.</li>
                <li>Developed white/black line following using a 3-channel optical sensor array.</li>
                <li>Designed a 5-channel analog Hall effect sensor array for magnetic track following, providing a reliable alternative to optical tracking under varying ambient lighting conditions.</li>
              </ul>
            </div>
          </BlurFade>

          {/* Line Navigation Videos (Side-by-Side) */}
          <BlurFade delay={BLUR_FADE_DELAY * 7}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="w-full rounded-xl overflow-hidden border shadow-sm ring-2 ring-border bg-muted">
                <video 
                  src="/Photos/eYantra/Line_Demo1.mp4" 
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                  className="w-full h-auto object-cover" 
                />
              </div>
              <div className="w-full rounded-xl overflow-hidden border shadow-sm ring-2 ring-border bg-muted">
                <video 
                  src="/Photos/eYantra/Line_Demo2.mp4" 
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                  className="w-full h-auto object-cover" 
                />
              </div>
            </div>
          </BlurFade>

          {/* Robot Platform Callout */}
          <BlurFade delay={BLUR_FADE_DELAY * 8}>
            <div className="bg-muted/50 border border-border rounded-lg p-4 mt-2">
              <p className="text-sm font-medium text-foreground">
                <strong className="text-primary">Robot Platform:</strong> Both navigation systems were developed on the same two-wheeled self-balancing robot, with balance control handled independently using LQR and PID controller.
              </p>
            </div>
          </BlurFade>

        </div>
      </section>

      {/* 5. TECH STACK */}
      <section id="tech-stack">
        <SectionBadge label="Tech Stack" />
        <div className="flex flex-wrap gap-3 justify-center md:justify-start">
          {[
            { name: "Python", icon: "/Icons/python.png" },
            { name: "C++", icon: "/Icons/cpp.png" },
            { name: "OpenCV", icon: "/Icons/opencv.png" },
            { name: "LQR & PID", icon: "/Icons/pid.png" },
            { name: "MPU6050", icon: "/Icons/sensor.png" },
          ].map((tech, idx) => (
            <BlurFade key={tech.name} delay={BLUR_FADE_DELAY * 10 + idx * 0.05}>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-muted/50 hover:bg-muted transition-colors border border-border rounded-lg text-sm font-medium text-foreground">
                <img 
                  src={tech.icon} 
                  alt={`${tech.name} icon`} 
                  className="size-5 object-contain" 
                />
                <span>{tech.name}</span>
              </div>
            </BlurFade>
          ))}
        </div>
      </section>

      {/* 6. DEMONSTRATED AT */}
      <section id="demonstrated-at">
        <SectionBadge label="Demonstrated At" />
        <div className="flex flex-col gap-2">
          <BlurFade delay={BLUR_FADE_DELAY * 11}>
            <a 
              href="/eYantraInternship" 
              className="group flex items-start md:items-center gap-4 w-full text-left py-4 hover:bg-muted/50 rounded-xl px-2 -mx-2 transition-colors cursor-pointer"
            >
              <img
                src="/Logos/IIT_Bombay.svg"
                alt="IIT Bombay"
                className="size-16 md:size-20 p-1 border rounded-xl shadow ring-4 ring-border overflow-hidden object-contain flex-none bg-muted"
              />
              <div className="flex-1 min-w-0 gap-1 flex flex-col">
                <div className="font-semibold text-lg leading-none">
                  Research Internship at e-Yantra Lab
                </div>
                <div className="font-sans text-sm font-medium text-foreground">
                  IIT Bombay, India
                </div>
                <div className="font-sans text-sm italic text-muted-foreground mt-1">
                  May 2025 - Jul 2025
                </div>
              </div>
              <div className="shrink-0 text-muted-foreground group-hover:text-primary transform transition-transform duration-300 group-hover:translate-x-1 pr-2">
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="24" 
                  height="24" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path>
                </svg>
              </div>
            </a>
          </BlurFade>
        </div>
      </section>

      {/* 7. CERTIFICATE */}
      <section id="certificate">
        <SectionBadge label="Certificate" />
        <div className="flex flex-col items-center gap-6">
          <BlurFade delay={BLUR_FADE_DELAY * 12}>
            <div className="w-full max-w-[500px] rounded-xl overflow-hidden border shadow-sm ring-2 ring-border bg-muted">
              <img 
                src="/Photos/eYantra/Certificate_Page1.png" 
                alt="Autonomous SBR Certificate" 
                className="w-full h-auto object-contain" 
              />
            </div>
          </BlurFade>
        </div>
      </section>

    </main>
  );
}

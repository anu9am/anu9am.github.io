import DetailPage from "@/components/detail/DetailPage";
import { projects } from "@/data/projects";
import TechStack from "@/components/detail/TechStack";
import ProjectHero from "@/components/detail/ProjectHero";
import Certificates from "@/components/detail/Certificates";
import SectionBadge from "@/components/SectionBadge";
import BlurFade from "@/components/magicui/blur-fade";

export default function FastLFRPage() {
  return (
    <DetailPage type="PROJECT">
      <ProjectHero
        title={projects.FastLFR.title}
        image="/Photos/Projects/LineFollower/DP_LineFollowerRobot.png"
        alt="Fast Line Follower Profile"
      />

      <section id="in-a-nutshell">
        <SectionBadge label="In a Nutshell" />
        <BlurFade>
          <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
            <p>
              The Fast Line Follower is a high-speed, autonomous robotic vehicle built for
              competitive racing. Based on an STM32 microcontroller, it utilizes high-density Pololu
              QTRX-16MD IR arrays and encoder-equipped micro metal-gear motors to track and navigate
              complex tracks with hairpin turns at extreme speeds.
            </p>
          </div>
        </BlurFade>
      </section>

      <section id="importance">
        <SectionBadge label="Why this Project is Important" />
        <BlurFade>
          <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
            <p>
              High-speed line following is a demanding test of embedded system optimization and
              control theory. At high velocities, sensor processing latency and motor inertia
              introduce significant errors. This project demonstrates the ability to write highly
              optimized, bare-metal C code and tune aggressive PID parameters to maintain stability
              and prevent derailment at maximum acceleration.
            </p>
          </div>
        </BlurFade>
      </section>

      <section id="project-details">
        <SectionBadge label="Project Details" />
        <div className="flex flex-col gap-6">
          <BlurFade>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>STM32 Processing:</strong> Harnessed the processing power of an ARM
                  Cortex-M architecture to rapidly sample the 16-channel IR array using DMA and ADC.
                </li>
                <li>
                  <strong>Advanced PID Control:</strong> Implemented and finely tuned a
                  Proportional-Integral-Derivative controller capable of extreme yaw corrections
                  without oscillating out of control.
                </li>
                <li>
                  <strong>Hardware Design:</strong> Designed a low center-of-gravity chassis with
                  high-grip silicone tires for maximum traction during sharp turns.
                </li>
                <li>
                  <strong>Performance Tuning:</strong> Configured motor encoders for precise
                  velocity feedback, ensuring consistent acceleration profiles.
                </li>
              </ul>
            </div>
          </BlurFade>
        </div>
      </section>

      <TechStack technologies={["STM32", "PID Control", "Embedded C"]} />

      <section id="demonstrated-at">
        <SectionBadge label="Demonstrated At" />
        <div className="flex flex-col gap-2">
          <BlurFade>
            <div className="group flex items-start md:items-center gap-4 w-full text-left py-4 hover:bg-muted/50 rounded-xl px-2 -mx-2 transition-colors">
              <img
                src="/Logos/Technoxian.svg"
                alt="Technoxian World Robotics Championship"
                className="size-16 max-sm:size-18 md:size-20 p-1 border rounded-xl shadow ring-4 ring-border overflow-hidden object-contain flex-none bg-muted"
              />
              <div className="flex-1 min-w-0 gap-1 flex flex-col">
                <div className="font-semibold text-lg leading-none">
                  Technoxian World Robotics Championship
                </div>
                <div className="font-sans text-sm font-medium text-foreground">AICRA, India</div>
                <div className="font-sans text-sm italic text-muted-foreground mt-1">
                  Aug 2025 - Sep 2025
                </div>
              </div>
            </div>
          </BlurFade>
        </div>
      </section>

      <Certificates
        layout="wide"
        pages={[
          {
            src: "/Photos/Projects/LineFollower/Certificate_Technoxian.png",
            alt: "Technoxian Certificate",
          },
        ]}
      />
    </DetailPage>
  );
}

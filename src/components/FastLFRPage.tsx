import { achievementHref } from "@/data/achievements";
import DetailPage from "@/components/detail/DetailPage";
import { projects } from "@/data/projects";
import TechStack from "@/components/detail/TechStack";
import SignalHero from "@/components/SignalHero";
import Certificates from "@/components/detail/Certificates";
import SectionBadge from "@/components/SectionBadge";
import BlurFade from "@/components/magicui/blur-fade";

export default function FastLFRPage() {
  return (
    <DetailPage
      hero={
        <SignalHero
          label="Project"
          title={projects.FastLFR.title}
          image="/Photos/Projects/LineFollower/DP_LineFollowerRobot.png"
          alt="Fast Line Follower Profile"
        />
      }
    >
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
            <div className="institution-row">
              <img
                src="/Logos/Technoxian.svg"
                alt="TechnoXian World Robotics Championship"
                className="institution-logo"
              />
              <div className="flex-1 min-w-0 gap-1 flex flex-col">
                <div className="font-semibold text-lg leading-none">
                  <a
                    className="underline decoration-muted-foreground/50 underline-offset-4 hover:decoration-current"
                    href={achievementHref("technoxian")}
                  >
                    TechnoXian World Robotics Championship
                  </a>
                </div>
                <div className="font-sans text-sm font-medium text-foreground">AICRA, India</div>
                <div className="portfolio-date mt-1">{projects.FastLFR.dates}</div>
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

import RelatedResearch from "@/components/detail/RelatedResearch";
import DetailPage from "@/components/detail/DetailPage";
import { projects } from "@/data/projects";
import { internships } from "@/data/internships";
import TechStack from "@/components/detail/TechStack";
import RelatedInternship from "@/components/detail/RelatedInternship";
import SignalHero from "@/components/SignalHero";
import Certificates from "@/components/detail/Certificates";
import SectionBadge from "@/components/SectionBadge";
import BlurFade from "@/components/magicui/blur-fade";

export default function AutonomousSBRPage() {
  return (
    <DetailPage
      hero={
        <SignalHero
          label="Project"
          title={projects.AutonomousSBR.title}
          image="/Photos/eYantra/DP_AutoSBR.png"
          alt="Autonomous SBR Profile"
        />
      }
    >
      <section id="in-a-nutshell">
        <SectionBadge label="In a Nutshell" />
        <BlurFade>
          <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
            <p>
              The Autonomous Self-Balancing Robot (SBR) is a dual-navigation robotic platform. It
              integrates both vision-based navigation using OpenCV and line-based tracking. By
              combining an MPU6050 IMU, motor encoders, and robust LQR/PID control loops, the robot
              maintains dynamic equilibrium while traversing complex paths.
            </p>
          </div>
        </BlurFade>
      </section>

      <section id="importance">
        <SectionBadge label="Why this Project is Important" />
        <BlurFade>
          <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
            <p>
              Two-wheeled self-balancing robots inherently represent an unstable inverted pendulum
              problem. Achieving autonomous navigation while balancing requires precise, low-latency
              state estimation and multi-layered control architectures. This project demonstrates
              the seamless integration of computer vision with high-frequency hardware control to
              solve a classic non-linear control problem in real-time.
            </p>
          </div>
        </BlurFade>
      </section>

      <section id="project-details">
        <SectionBadge label="Project Details" />
        <div className="flex flex-col gap-6">
          {/* Vision Navigation Text */}
          <BlurFade>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
              <h3 className="text-foreground font-semibold mb-2">Vision-Based Navigation</h3>
              <ul className="list-disc pl-6 space-y-1">
                <li>
                  Developed an autonomous navigation system using computer vision and ArUco marker
                  detection.
                </li>
                <li>
                  Implemented camera calibration, robot localization, and real-time path planning
                  using an overhead camera.
                </li>
                <li>
                  Enabled accurate navigation in controlled environments without requiring onboard
                  cameras or complex sensors.
                </li>
              </ul>
            </div>
          </BlurFade>

          {/* Vision Navigation Video */}
          <BlurFade>
            <div className="w-full rounded-xl overflow-hidden border shadow-sm ring-2 ring-border bg-muted">
              <video
                src="/Photos/eYantra/Vision_Demo.mp4"
                aria-label="Self-balancing robot following a route with ArUco vision guidance"
                controls
                muted
                playsInline
                className="w-full h-auto object-cover"
              />
            </div>
          </BlurFade>

          {/* Line Navigation Text */}
          <BlurFade>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
              <h3 className="text-foreground font-semibold mt-4 mb-2">Line-Based Navigation</h3>
              <ul className="list-disc pl-6 space-y-1">
                <li>Implemented autonomous path following while maintaining dynamic balance.</li>
                <li>
                  Developed white/black line following using a 3-channel optical sensor array.
                </li>
                <li>
                  Designed a 5-channel analog Hall effect sensor array for magnetic track following,
                  providing a reliable alternative to optical tracking under varying ambient
                  lighting conditions.
                </li>
              </ul>
            </div>
          </BlurFade>

          {/* Line Navigation Videos (Side-by-Side) */}
          <BlurFade>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="w-full rounded-xl overflow-hidden border shadow-sm ring-2 ring-border bg-muted">
                <video
                  src="/Photos/eYantra/Line_Demo1.mp4"
                  aria-label="Self-balancing robot tracking a line, first run"
                  controls
                  muted
                  playsInline
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="w-full rounded-xl overflow-hidden border shadow-sm ring-2 ring-border bg-muted">
                <video
                  src="/Photos/eYantra/Line_Demo2.mp4"
                  aria-label="Self-balancing robot tracking a line, second run"
                  controls
                  muted
                  playsInline
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </BlurFade>

          {/* Robot Platform Callout */}
          <BlurFade>
            <div className="bg-muted/50 border border-border rounded-lg p-4 mt-2">
              <p className="text-sm font-medium text-foreground">
                <strong className="text-primary">Robot Platform:</strong> Both navigation systems
                were developed on the same two-wheeled self-balancing robot, with balance control
                handled independently using LQR and PID controller.
              </p>
            </div>
          </BlurFade>
        </div>
      </section>

      <TechStack technologies={["Python", "C++", "OpenCV", "LQR & PID", "MPU6050"]} />

      <RelatedResearch project="AutonomousSBR" />

      <RelatedInternship work={internships.eYantraInternship} />

      <Certificates
        pages={[
          { src: "/Photos/eYantra/Certificate_Page1.png", alt: "Autonomous SBR Certificate" },
        ]}
      />
    </DetailPage>
  );
}

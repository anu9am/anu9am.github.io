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

export default function OpenParametricHandPage() {
  return (
    <DetailPage
      hero={
        <SignalHero
          label="Project"
          title={projects.OpenParametricHand.title}
          image="/Photos/CREATE_Lab/DP_OpenParametricHand.png"
          alt="Open Parametric Hand Profile"
        />
      }
    >
      <section id="in-a-nutshell">
        <SectionBadge label="In a Nutshell" />
        <BlurFade>
          <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
            <p>
              The Voice-Controlled Open Parametric Hand (OPH) is a compact, lightweight,
              tendon-driven bionic hand designed to replicate the anatomical structure and movement
              of the human hand. Transitioning the manually operated OPH platform into a fully
              motorized system, this project integrates five micro metal gear motors and intelligent
              feedback-controlled actuation to enable advanced grasping and manipulation tasks
              through intuitive voice commands.
            </p>
            <p>
              We completed the hardware build in July 2026. My collaboration with EPFL’s CREATE Lab
              continues on our manuscript submitted to IEEE RoboSoft 2027.
            </p>
          </div>
        </BlurFade>
      </section>

      <section id="importance">
        <SectionBadge label="Why this Project is Important" />
        <BlurFade>
          <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
            <p>
              Traditional high-performance prosthetics are often prohibitively expensive, heavy, and
              rely on complex EMG-based control systems that have a steep learning curve. The OPH
              addresses these critical barriers by offering a highly customizable, 3D-printable
              platform. By combining biomimetic tendon routing with voice-based interaction, it
              provides an accessible, low-cost, yet highly capable alternative for both amputees and
              researchers exploring next-generation robotic manipulation.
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
                  <strong>Hardware Integration:</strong> Designed the internal housing and
                  mechanical linkages to integrate five independent micro metal gear motors within
                  the confined space of the bionic palm.
                </li>
                <li>
                  <strong>Control Systems:</strong> Developed custom PID control loops and smart
                  feedback algorithms to ensure stable, repeatable, and accurate finger flexion,
                  effectively handling the mechanical non-linearities of tendon routing.
                </li>
                <li>
                  <strong>Voice Recognition:</strong> Interfaced a voice-recognition module with the
                  primary microcontroller to process user commands, translating spoken gestures into
                  coordinated, multi-finger grasping states in real-time.
                </li>
                <li>
                  <strong>Performance Tuning:</strong> Conducted rigorous load testing and optimized
                  the control parameters to maximize grip strength and responsiveness without
                  compromising the mechanical integrity of the 3D-printed components.
                </li>
              </ul>
            </div>
          </BlurFade>

          <BlurFade>
            <div className="w-full rounded-xl overflow-hidden border shadow-sm ring-2 ring-border">
              <img
                src="/Photos/CREATE_Lab/Demonstration.gif"
                alt="OPH Actuator Demonstration"
                className="w-full h-auto object-cover"
              />
            </div>
          </BlurFade>
        </div>
      </section>

      <TechStack
        technologies={[
          "C++",
          "PID Control",
          "Teensy 4.1",
          "Voice Recognition",
          "OpenSCAD",
          "Fusion 360",
        ]}
      />

      <RelatedResearch project="OpenParametricHand" />

      <RelatedInternship work={internships.CREATEInternship} alt="CREATE Lab, EPFL" />

      <Certificates
        pages={[
          {
            src: "/Photos/CREATE_Lab/Internship_Certificate_CREATE.png",
            alt: "EPFL Internship Certificate",
          },
        ]}
      />
    </DetailPage>
  );
}

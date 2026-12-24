import ProjectEvidence from "@/components/detail/ProjectEvidence";
import RelatedResearch from "@/components/detail/RelatedResearch";
import { projects } from "@/data/projects";
import { internships } from "@/data/internships";
import TechStack from "@/components/detail/TechStack";
import Certificates from "@/components/detail/Certificates";
import CaseStudy from "@/components/detail/CaseStudy";
import StudySteps from "@/components/detail/StudySteps";
import HandDemonstration from "@/components/HandDemonstration";

export default function OpenParametricHandPage() {
  return (
    <CaseStudy
      sections={[
        ["in-a-nutshell", "Overview"],
        ["project-details", "Grasp control"],
        ["experiments", "Results"],
        ["tech-stack", "Tools"],
        ["related-research", "Research"],
        ["certificate", "Certificate"],
      ]}
      project={projects.OpenParametricHand}
      image="/Photos/CREATE_Lab/DP_OpenParametricHand.png"
      related={{
        title: internships.CREATEInternship.company + " internship at EPFL",
        href: internships.CREATEInternship.href,
      }}
      facts={[
        ["Platform", "Open Parametric Hand"],
        ["Actuation", "Five gear motors"],
        ["Controller", "Teensy 4.1"],
        ["Input", "Voice commands"],
      ]}
    >
      <section id="in-a-nutshell" className="grid gap-7 md:grid-cols-2 md:gap-12">
        <div>
          <h2 className="text-2xl font-semibold">A voice interface for a tendon-driven hand</h2>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            A single spoken command selects a grasp. Five motors then pull the tendons that flex the
            printed fingers. The hand can change gestures without the user pulling the tendons
            manually or supplying a muscle signal.
          </p>
        </div>
        <div id="importance">
          <h2 className="text-2xl font-semibold">Design constraints</h2>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            The motors and linkages had to fit inside the palm of the customisable, 3D-printed hand.
            The challenge was to keep the tendon paths clear while the fingers moved through
            different combinations of bends.
          </p>
        </div>
      </section>
      <StudySteps
        title="Controlling a grasp"
        steps={[
          [
            "Select a gesture",
            "The voice recognition module sends a command to the Teensy 4.1. The controller translates it into a set of finger positions for that gesture.",
          ],
          [
            "Adjust tendon travel",
            "Each motor pulls a tendon through the hand. I used PID feedback to correct the motion as the mechanical response changed through the bend.",
          ],
          [
            "Test under load",
            "I tuned the control loops while testing the grip under load, balancing the force needed to hold an object against the limits of the printed parts.",
          ],
        ]}
      >
        <HandDemonstration />
      </StudySteps>
      <p className="max-w-[78ch] leading-relaxed text-muted-foreground">
        We completed the hardware in July 2026. Our collaboration with CREATE Lab continues on the
        manuscript submitted to IEEE RoboSoft 2027.
      </p>
      <ProjectEvidence project="OpenParametricHand" />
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

      <Certificates
        pages={[
          {
            src: "/Photos/CREATE_Lab/Internship_Certificate_CREATE.png",
            width: 2480,
            height: 3508,
            alt: "EPFL Internship Certificate",
          },
        ]}
      />
    </CaseStudy>
  );
}

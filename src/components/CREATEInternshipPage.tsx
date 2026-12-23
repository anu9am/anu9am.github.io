import CaseStudy from "@/components/detail/CaseStudy";
import StudySteps from "@/components/detail/StudySteps";
import { internships } from "@/data/internships";
import TechStack from "@/components/detail/TechStack";
import References from "@/components/detail/References";
import Certificates from "@/components/detail/Certificates";
import { projects } from "@/data/projects";
import RobotFigures from "@/components/detail/RobotFigures";
import HandDemonstration from "@/components/HandDemonstration";

export default function CREATEInternshipPage() {
  const work = internships.CREATEInternship;
  const photos = [
    { src: "/Photos/CREATE_Lab/The_OPH.png", alt: "Open Parametric Hand with a motorised forearm" },
    {
      src: "/Photos/CREATE_Lab/Load_Test.png",
      alt: "Testing the prosthetic grip by lifting a weight from a strap",
    },
    {
      src: "/Photos/CREATE_Lab/Team.png",
      alt: "CREATE Lab collaborators demonstrating the prosthetic hand",
    },
  ];

  return (
    <CaseStudy
      sections={[
        ["about", "Overview"],
        ["project", "Control system"],
        ["photos", "Testing"],
        ["tech-stack", "Tools"],
        ["certificate", "Certificate"],
        ["reference", "References"],
      ]}
      work={work}
      related={projects.OpenParametricHand}
      facts={[
        ["Role", work.title],
        ["Supervisor", work.supervisor],
        ["Research area", "Prosthetic hands"],
        ["Control", "Tendon actuation"],
      ]}
    >
      <section id="about">
        <h2 className="text-2xl font-semibold">Motorising the Open Parametric Hand</h2>
        <p className="mt-3 max-w-[76ch] text-pretty leading-relaxed text-muted-foreground">
          The original hand closes when a person pulls its tendons. At CREATE Lab I developed a way
          to pull those same tendons with motors, so a spoken command could move several fingers
          together. We completed the hardware in July 2026 and continue to collaborate on the
          manuscript submitted to IEEE RoboSoft 2027.
        </p>
      </section>
      <StudySteps
        id="project"
        title="From a voice command to a grasp"
        steps={[
          [
            "Fitting the motors",
            "I integrated five small metal gear motors into the printed hand. The layout had to leave space for the tendons to travel as the fingers curled.",
          ],
          [
            "Coordinating the fingers",
            "I connected the speech recognition module to a Teensy 4.1 and mapped commands to grasp patterns. The controller used feedback to adjust how far each motor pulled.",
          ],
          [
            "Testing the grip",
            "We hung a weight from a strap held by the hand. I used load tests to tune the response of the motors as the fingers took up the load.",
          ],
        ]}
      >
        <HandDemonstration />
      </StudySteps>
      <section id="photos">
        <h2 className="text-2xl font-semibold">Hardware and load testing</h2>
        <RobotFigures figures={photos} />
      </section>
      <TechStack
        technologies={[
          "PID Control",
          "C++",
          "OpenSCAD",
          "Fusion 360",
          "Teensy 4.1",
          "Voice Recognition",
        ]}
      />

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

      <References
        people={[
          {
            name: "Prof. Josie Hughes",
            role: "Head of CREATE Lab, EPFL",
            email: "josie.hughes@epfl.ch",
            photo: "/Photos/CREATE_Lab/Prof_Josie.png",
          },
          {
            name: "Dr. Kieran Gilday",
            role: "Postdoctoral Researcher at CREATE Lab, EPFL",
            email: "kieran.gilday@epfl.ch",
            photo: "/Photos/CREATE_Lab/Dr_Kieran.png",
          },
        ]}
      />
    </CaseStudy>
  );
}

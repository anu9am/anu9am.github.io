import CaseStudy from "@/components/detail/CaseStudy";
import StudySteps from "@/components/detail/StudySteps";
import { internships } from "@/data/internships";
import TechStack from "@/components/detail/TechStack";
import References from "@/components/detail/References";
import Certificates from "@/components/detail/Certificates";
import { projects } from "@/data/projects";
import RobotFigures from "@/components/detail/RobotFigures";
import NavigationDemos from "@/components/detail/NavigationDemos";

export default function eYantraInternshipPage() {
  const work = internships.eYantraInternship;
  const photos = [
    {
      src: "/Photos/eYantra/Photo_1.png",
      alt: "Measuring the distance between two ArUco markers on camera",
    },
    {
      src: "/Photos/eYantra/Photo_2.png",
      alt: "Two-wheeled robot on a branching line track in the lab",
    },
    { src: "/Photos/eYantra/Photo_3.png", alt: "Anupam at the entrance to IIT Bombay" },
  ];

  return (
    <CaseStudy
      sections={[
        ["about", "Overview"],
        ["project", "Trials"],
        ["photos", "Lab photos"],
        ["certificate", "Certificate"],
        ["reference", "References"],
      ]}
      work={work}
      related={projects.AutonomousSBR}
      facts={[
        ["Role", work.title],
        ["Supervisor", work.supervisor],
        ["Research area", "Robot navigation"],
        ["Control", "LQR and PID"],
      ]}
    >
      <section id="about">
        <h2 className="text-2xl font-semibold">Teaching a balancing robot to follow a route</h2>
        <p className="mt-3 max-w-[76ch] text-pretty leading-relaxed text-muted-foreground">
          At IIT Bombay I worked on two ways to guide the same two-wheeled robot. An overhead camera
          could see the whole course, while sensors on the robot could follow a track directly. Both
          approaches had to leave the balance controller free to correct a lean at any point in a
          turn.
        </p>
      </section>
      <StudySteps
        id="project"
        title="Navigation trials in the lab"
        steps={[
          [
            "Calibrating the overhead camera",
            "I calibrated the camera and used OpenCV to detect ArUco markers. Their positions gave me a reference for locating the robot and planning a path across the arena.",
          ],
          [
            "Following a painted line",
            "I used a three-channel optical array to follow black and white lines. The PID controller adjusted steering as the line moved away from the centre of the array.",
          ],
          [
            "Following a magnetic track",
            "I designed a five-channel Hall effect array to sense the track magnetically. This gave us a way to test line following independently of changes in room lighting.",
          ],
        ]}
      >
        <NavigationDemos />
      </StudySteps>
      <section id="photos">
        <h2 className="text-2xl font-semibold">Inside the e-Yantra lab</h2>
        <RobotFigures figures={photos} />
      </section>
      <TechStack technologies={["OpenCV", "Python", "C++", "PID & LQR Control", "Sensor Fusion"]} />

      <Certificates
        layout="compact"
        pages={[
          {
            src: "/Photos/eYantra/Certificate_Page1.png",
            width: 2480,
            height: 3508,
            alt: "e-Yantra Certificate Page 1",
          },
        ]}
      />

      <References
        people={[
          {
            name: "Prof. Kavi Arya",
            role: "Professor (Rtd.), IIT Bombay",
            email: "kavi@cse.iitb.ac.in",
            photo: "/Photos/eYantra/Prof_Kavi_Arya.png",
          },
        ]}
      />
    </CaseStudy>
  );
}

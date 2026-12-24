import ProjectEvidence from "@/components/detail/ProjectEvidence";
import RelatedResearch from "@/components/detail/RelatedResearch";
import { projects } from "@/data/projects";
import { internships } from "@/data/internships";
import TechStack from "@/components/detail/TechStack";
import Certificates from "@/components/detail/Certificates";
import CaseStudy from "@/components/detail/CaseStudy";
import StudySteps from "@/components/detail/StudySteps";
import NavigationDemos from "@/components/detail/NavigationDemos";

export default function AutonomousSBRPage() {
  return (
    <CaseStudy
      sections={[
        ["in-a-nutshell", "Overview"],
        ["project-details", "Navigation"],
        ["experiments", "Results"],
        ["related-research", "Research"],
        ["certificate", "Certificate"],
      ]}
      project={projects.AutonomousSBR}
      image="/Photos/eYantra/DP_AutoSBR.png"
      related={{
        title: internships.eYantraInternship.company + " internship at IIT Bombay",
        href: internships.eYantraInternship.href,
      }}
      facts={[
        ["Platform", "Two wheels"],
        ["Balance", "LQR"],
        ["Steering", "PID"],
        ["Feedback", "IMU and encoders"],
      ]}
    >
      <section id="in-a-nutshell" className="grid gap-7 md:grid-cols-2 md:gap-12">
        <div>
          <h2 className="text-2xl font-semibold">Balancing while steering</h2>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            The robot has to move its wheels to catch a fall, even when the navigation system wants
            it to turn. An MPU6050 measures body motion and encoders track the wheels. The linear
            quadratic regulator (LQR) uses that feedback to keep the body upright.
          </p>
        </div>
        <div id="importance">
          <h2 className="text-2xl font-semibold">Separating the control loops</h2>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            The navigation loop estimates how far the robot has strayed from the route. A PID
            controller turns that error into a steering correction. Keeping balance control
            independent let us change the source of guidance on the same chassis.
          </p>
        </div>
      </section>
      <StudySteps
        title="Three ways to sense the route"
        steps={[
          [
            "Overhead vision",
            "OpenCV detects ArUco markers in a calibrated overhead camera view. Their positions locate the robot relative to its path without an onboard camera.",
          ],
          [
            "Optical tracking",
            "A three-channel reflectance array reads the contrast between the line and the floor. It supports both black and white tracks.",
          ],
          [
            "Magnetic tracking",
            "A five-channel analogue Hall effect array follows a magnetic strip. This gives the robot a track reference when changes in ambient light affect optical readings.",
          ],
        ]}
      >
        <NavigationDemos />
      </StudySteps>
      <ProjectEvidence project="AutonomousSBR" />
      <TechStack technologies={["Python", "C++", "OpenCV", "LQR & PID", "MPU6050"]} />

      <RelatedResearch project="AutonomousSBR" />

      <Certificates
        pages={[
          {
            src: "/Photos/eYantra/Certificate_Page1.png",
            width: 2480,
            height: 3508,
            alt: "Autonomous SBR Certificate",
          },
        ]}
      />
    </CaseStudy>
  );
}

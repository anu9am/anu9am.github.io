import ProjectEvidence from "@/components/detail/ProjectEvidence";
import { competitionCertificates } from "@/data/competitionCertificates";
import { achievementDetails, achievementHref } from "@/data/achievements";
import { projects } from "@/data/projects";
import TechStack from "@/components/detail/TechStack";
import Certificates from "@/components/detail/Certificates";
import CaseStudy from "@/components/detail/CaseStudy";
import StudySteps from "@/components/detail/StudySteps";
import RobotFigures from "@/components/detail/RobotFigures";

export default function FastLFRPage() {
  const event = achievementDetails["technoxian"];
  return (
    <CaseStudy
      sections={[
        ["in-a-nutshell", "Overview"],
        ["project-details", "Steering"],
        ["experiments", "Results"],
        ["tech-stack", "Tools"],
        ["certificate", "Certificate"],
      ]}
      project={projects.FastLFR}
      image="/Photos/Projects/LineFollower/DP_LineFollowerRobot.png"
      related={{ title: event.title + " (AICRA)", href: achievementHref("technoxian") }}
      facts={[
        ["Controller", "STM32"],
        ["Sensing", "16 infrared channels"],
        ["Steering", "PID"],
        ["Feedback", "Motor encoders"],
      ]}
    >
      <section id="in-a-nutshell" className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <h2 className="text-2xl font-semibold">Catching a turn before the wheels reach it</h2>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            The sensor bar sits ahead of the drive wheels. As the robot enters a bend, the line
            shifts across the bar, giving the controller time to change the wheel speeds before the
            axle reaches the turn.
          </p>
          <p id="importance" className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            At higher speeds the robot travels farther between readings. A late correction can carry
            it off the track, while too much steering makes it swing across the line.
          </p>
        </div>
        <RobotFigures figures={[event.photos[0]]} />
      </section>
      <StudySteps
        title="From reflectance to steering"
        steps={[
          [
            "Sample the line",
            "I used the STM32 analogue-to-digital converter to sample the Pololu QTRX-16MD array. Direct memory access moved the readings into memory for processing in embedded C.",
          ],
          [
            "Correct the heading",
            "The controller estimates the line position across the 16 channels. A PID loop adjusts the difference between the left and right wheel speeds to bring the line back towards the centre.",
          ],
          [
            "Tune for the track",
            "I used encoder feedback to check wheel speed through turns and on straights. A low chassis and silicone tyres helped maintain traction. Tracking was less consistent on the competition layout than on our practice course.",
          ],
        ]}
      >
        <RobotFigures figures={[event.photos[2], event.photos[3]]} />
      </StudySteps>
      <ProjectEvidence project="FastLFR" />
      <TechStack technologies={["STM32", "PID Control", "Embedded C"]} />

      <Certificates {...competitionCertificates.FastLFR} />
    </CaseStudy>
  );
}

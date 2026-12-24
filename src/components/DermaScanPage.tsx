import ProjectEvidence from "@/components/detail/ProjectEvidence";
import { competitionCertificates } from "@/data/competitionCertificates";
import { achievementDetails, achievementHref } from "@/data/achievements";
import { projects } from "@/data/projects";
import TechStack from "@/components/detail/TechStack";
import Certificates from "@/components/detail/Certificates";
import CaseStudy from "@/components/detail/CaseStudy";
import StudySteps from "@/components/detail/StudySteps";
import RobotFigures from "@/components/detail/RobotFigures";

export default function DermaScanPage() {
  const event = achievementDetails["medha-2024"];
  return (
    <CaseStudy
      sections={[
        ["in-a-nutshell", "Overview"],
        ["project-details", "Image processing"],
        ["experiments", "Results"],
        ["tech-stack", "Tools"],
        ["certificate", "Certificate"],
      ]}
      project={projects.DermaScan}
      image="/Photos/Projects/DermaScan/DP_DermaScan.png"
      related={{ title: event.menuTitle + " at IIT Bombay", href: achievementHref("medha-2024") }}
      facts={[
        ["Platform", "Raspberry Pi"],
        ["Input", "Macro camera"],
        ["Model", "Convolutional network"],
        ["Result", "Best Prototype"],
      ]}
    >
      <section id="in-a-nutshell" className="grid gap-7 md:grid-cols-2 md:gap-12">
        <div>
          <h2 className="text-2xl font-semibold">Classifying skin images offline</h2>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            We built a handheld prototype that captures a close-up image of skin and displays a
            predicted class and confidence score. Running the model on the device lets the prototype
            work without an internet connection.
          </p>
        </div>
        <div id="importance">
          <h2 className="text-2xl font-semibold">From bench to handheld prototype</h2>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            Our first setup used an Arduino and an LCD to test the display. Moving the camera and
            model onto a battery-powered Raspberry Pi brought image capture, inference and review
            into one enclosure.
          </p>
        </div>
      </section>
      <StudySteps
        title="The image processing pipeline"
        steps={[
          [
            "Capture",
            "A macro camera takes close-up images. I built a Python interface to capture an image and review the result on the device.",
          ],
          [
            "Train",
            "I curated and preprocessed skin images for a convolutional neural network, using TensorFlow and PyTorch during development.",
          ],
          [
            "Run locally",
            "I quantised the model to reduce the computational load on the Raspberry Pi CPU. The interface shows the predicted class alongside the model’s confidence score.",
          ],
        ]}
      >
        <RobotFigures figures={event.photos} />
      </StudySteps>
      <ProjectEvidence project="DermaScan" />
      <TechStack technologies={["Raspberry Pi", "CNN", "Python"]} />

      <Certificates {...competitionCertificates.DermaScan} />
    </CaseStudy>
  );
}

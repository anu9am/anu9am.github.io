import DetailPage from "@/components/detail/DetailPage";
import { internships } from "@/data/internships";
import TechStack from "@/components/detail/TechStack";
import References from "@/components/detail/References";
import InternshipHero from "@/components/detail/InternshipHero";
import Certificates from "@/components/detail/Certificates";
import SectionBadge from "@/components/SectionBadge";
import PhotoGallery from "@/components/PhotoGallery";
import BlurFade from "@/components/magicui/blur-fade";

export default function CREATEInternshipPage() {
  const photos = [
    { src: "/Photos/CREATE_Lab/The_OPH.png", alt: "Open Parametric Hand with a motorized forearm" },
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
    <DetailPage type="INTERNSHIP">
      <InternshipHero work={internships.CREATEInternship} />

      <section id="about">
        <SectionBadge label="About the Internship" />
        <BlurFade>
          <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
            <p>
              I am working as a Research Intern at CREATE Lab, EPFL (École Polytechnique Fédérale de
              Lausanne) under the supervision of Prof. Josie Hughes. I developed the control and
              actuation system for the Open Parametric Hand (OPH). We completed the hardware build
              in July 2026 and continue to collaborate on our manuscript submitted to IEEE RoboSoft
              2027.
            </p>
          </div>
        </BlurFade>
      </section>

      <section id="project">
        <SectionBadge label="The Project" />
        <div className="flex flex-col gap-6">
          <BlurFade>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
              <p>
                The Voice-Controlled Open Parametric Hand is a compact, lightweight, tendon-driven
                bionic hand designed to replicate the anatomical structure and movement of the human
                hand. Unlike the manually operated OPH platform, this project aimed to create a
                fully motorized version using five micro metal gear motors with integrated voice
                control, enabling users to perform multiple grasping patterns and gestures through a
                single input source. By combining biomimetic tendon routing, intelligent actuation,
                and voice-based interaction, the project explores an accessible, high-performance
                alternative to conventional body-powered and EMG-controlled prosthetic hands. The
                OPH platform is highly customizable, lightweight, and intended for advanced
                prosthetic and robotic manipulation applications.
              </p>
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

      <section id="photos">
        <SectionBadge label="Photos" />
        <PhotoGallery photos={photos} layout="photos" />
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
    </DetailPage>
  );
}

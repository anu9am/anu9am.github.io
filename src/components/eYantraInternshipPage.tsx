import DetailPage from "@/components/detail/DetailPage";
import { internships } from "@/data/internships";
import TechStack from "@/components/detail/TechStack";
import References from "@/components/detail/References";
import InternshipHero from "@/components/detail/InternshipHero";
import Certificates from "@/components/detail/Certificates";
import SectionBadge from "@/components/SectionBadge";
import PhotoGallery from "@/components/PhotoGallery";
import BlurFade from "@/components/magicui/blur-fade";

export default function eYantraInternshipPage() {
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
    <DetailPage type="INTERNSHIP">
      <InternshipHero work={internships.eYantraInternship} />

      <section id="about">
        <SectionBadge label="About the Internship" />
        <BlurFade>
          <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
            <p>
              Conducted a Research Internship at the e-Yantra Lab, IIT Bombay under Prof. Kavi Arya,
              focusing on autonomous navigation for a two-wheeled self-balancing robot. My work
              involved developing vision-based and line-based navigation techniques while the robot
              maintained dynamic balance using LQR and PID control.
            </p>
          </div>
        </BlurFade>
      </section>

      <section id="project">
        <SectionBadge label="The Project" />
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

      <section id="photos">
        <SectionBadge label="Photos" />
        <PhotoGallery photos={photos} layout="photos" />
      </section>

      <TechStack technologies={["OpenCV", "Python", "C++", "PID & LQR Control", "Sensor Fusion"]} />

      <Certificates
        layout="compact"
        pages={[
          { src: "/Photos/eYantra/Certificate_Page1.png", alt: "e-Yantra Certificate Page 1" },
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
    </DetailPage>
  );
}

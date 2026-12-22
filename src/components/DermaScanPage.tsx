import { achievementHref } from "@/data/achievements";
import DetailPage from "@/components/detail/DetailPage";
import { projects } from "@/data/projects";
import TechStack from "@/components/detail/TechStack";
import SignalHero from "@/components/SignalHero";
import Certificates from "@/components/detail/Certificates";
import SectionBadge from "@/components/SectionBadge";
import BlurFade from "@/components/magicui/blur-fade";

export default function DermaScanPage() {
  return (
    <DetailPage
      hero={
        <SignalHero
          label="Project"
          title={projects.DermaScan.title}
          image="/Photos/Projects/DermaScan/DP_DermaScan.png"
          alt="Derma Scan Profile"
        />
      }
    >
      <section id="in-a-nutshell">
        <SectionBadge label="In a Nutshell" />
        <BlurFade>
          <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
            <p>
              Derma Scan is a portable dermatological screening device powered by a Raspberry Pi and
              a high-resolution camera module. It utilizes a custom-trained Convolutional Neural
              Network (CNN) to perform on-device image classification of various skin conditions,
              offering a rapid, non-invasive diagnostic aid.
            </p>
          </div>
        </BlurFade>
      </section>

      <section id="importance">
        <SectionBadge label="Why this Project is Important" />
        <BlurFade>
          <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
            <p>
              Access to specialized dermatological care is often limited in remote or underserved
              areas. By bringing AI-assisted diagnosis directly to the edge, Derma Scan bridges this
              gap. Performing inference locally on a low-cost microcomputer ensures patient privacy,
              reduces latency by eliminating the need for a cloud connection, and lowers the barrier
              to early medical screening.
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
                  <strong>Hardware Integration:</strong> Assembled a compact, battery-powered
                  Raspberry Pi system paired with a macro-focusing camera to capture high-fidelity
                  skin images.
                </li>
                <li>
                  <strong>Machine Learning Pipeline:</strong> Curated and preprocessed a dataset of
                  dermatological images to train a robust CNN classifier using TensorFlow and
                  PyTorch.
                </li>
                <li>
                  <strong>Edge Optimization:</strong> Quantized and optimized the trained neural
                  network to run efficiently on the Raspberry Pi's CPU, achieving near real-time
                  inference without thermal throttling.
                </li>
                <li>
                  <strong>User Interface:</strong> Developed a lightweight, intuitive GUI in Python
                  that allows healthcare workers to easily capture images and view diagnostic
                  probabilities.
                </li>
              </ul>
            </div>
          </BlurFade>
        </div>
      </section>

      <TechStack technologies={["Raspberry Pi", "CNN", "Python"]} />

      <section id="demonstrated-at">
        <SectionBadge label="Demonstrated At" />
        <div className="flex flex-col gap-2">
          <BlurFade>
            <div className="institution-row">
              <img
                src="/Logos/BETIC.svg"
                alt="Medical Device Hackathon"
                className="institution-logo"
              />
              <div className="flex-1 min-w-0 gap-1 flex flex-col">
                <div className="font-semibold text-lg leading-none">
                  <a
                    className="underline decoration-muted-foreground/50 underline-offset-4 hover:decoration-current"
                    href={achievementHref("medha-2024")}
                  >
                    Medical Device Hackathon
                  </a>
                </div>
                <div className="font-sans text-sm font-medium text-foreground">
                  BETIC Lab, IIT Bombay, India
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  <span className="portfolio-date">{projects.DermaScan.dates}</span>{" "}
                  <span className="block sm:inline">(Best Prototype Award)</span>
                </div>
              </div>
            </div>
          </BlurFade>
        </div>
      </section>

      <Certificates
        layout="full"
        pages={[
          {
            src: "/Photos/Projects/DermaScan/MEDHA_Certificate1.png",
            alt: "MEDHA Certificate Page 1",
          },
          {
            src: "/Photos/Projects/DermaScan/MEDHA_Certificate2.png",
            alt: "MEDHA Certificate Page 2",
          },
        ]}
      />
    </DetailPage>
  );
}

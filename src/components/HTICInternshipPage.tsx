import DetailPage from "@/components/detail/DetailPage";
import { internships } from "@/data/internships";
import TechStack from "@/components/detail/TechStack";
import References from "@/components/detail/References";
import InternshipHero from "@/components/detail/InternshipHero";
import Certificates from "@/components/detail/Certificates";
import SectionBadge from "@/components/SectionBadge";
import { Images, Presentation } from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";

export default function HTICInternshipPage() {
  return (
    <DetailPage
      hero={
        <InternshipHero
          work={internships.HTICInternship}
          title="Advanced Cardiovascular Technology (ACT) Lab"
        />
      }
    >
      <section id="about">
        <SectionBadge label="About the Internship" />
        <BlurFade>
          <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
            <p>
              I worked as a Research Intern at the Advanced Cardiovascular Technology (ACT) Lab at
              IIT Madras, under the supervision of Prof. Jayaraj Joseph and Dr. Raj Kiran V. My
              research was deeply focused on biomedical instrumentation, specifically configuring
              and characterizing the MAX30009 Bioimpedance (BioZ) analog front-end. The internship
              required a strong intersection of analog circuit design, signal processing, and
              physiological analysis to improve the capture and integrity of cardiac-induced
              biosignals.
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
                The primary objective of the project was to optimize the acquisition parameters and
                signal conditioning for physiological waveform capture. I developed and tuned analog
                and digital signal-conditioning stages—including high-pass and low-pass filter
                design, programmable gain configurations, baseline drift removal, and offset
                calibration. Beyond the hardware setup, I analyzed complex Bioimpedance waveforms to
                study cardiac-induced impedance variations. This involved rigorous testing to
                evaluate noise under varying electrode placements and assessing how hardware
                artifacts impacted overall signal quality, ultimately enhancing the reliability of
                the diagnostic data.
              </p>
            </div>
          </BlurFade>
          <BlurFade>
            <div className="grid justify-items-center gap-3 rounded-xl border border-dashed bg-muted/40 px-6 py-10 text-center text-sm text-muted-foreground">
              <Presentation className="size-7" aria-hidden="true" />
              <p>The bioimpedance signal analysis demo will be added soon.</p>
            </div>
          </BlurFade>
        </div>
      </section>

      <section id="photos">
        <SectionBadge label="Photos" />
        <BlurFade>
          <div className="grid justify-items-center gap-3 rounded-xl border border-dashed bg-muted/40 px-6 py-10 text-center text-sm text-muted-foreground">
            <Images className="size-7" aria-hidden="true" />
            <p>Photos from ACT Lab will be added soon.</p>
          </div>
        </BlurFade>
      </section>

      <TechStack
        technologies={[
          "MAX30009 AFE",
          "Analog Circuits",
          "Signal Processing",
          "MATLAB",
          "Python",
          "C/C++",
        ]}
      />

      <Certificates
        pages={[
          {
            src: "/Photos/IIT_Madras/Internship_Certificate_HTIC.png",
            alt: "IIT Madras Internship Certificate",
          },
        ]}
      />

      <References
        people={[
          {
            name: "Prof. Jayaraj Joseph",
            role: "Associate Professor, IIT Madras",
            email: "jayaraj@ee.iitm.ac.in",
            photo: "/Photos/IIT_Madras/Prof_Jayaraj.png",
          },
          {
            name: "Dr. Raj Kiran V",
            role: "Principal Project Scientist, HTIC, IIT Madras",
            email: "rajkiran.v@htic.iitm.ac.in",
            photo: "/Photos/IIT_Madras/Dr_Raj.png",
          },
        ]}
      />
    </DetailPage>
  );
}

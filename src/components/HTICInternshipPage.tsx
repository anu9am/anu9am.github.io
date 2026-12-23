import CaseStudy from "@/components/detail/CaseStudy";
import StudySteps from "@/components/detail/StudySteps";
import { internships } from "@/data/internships";
import TechStack from "@/components/detail/TechStack";
import References from "@/components/detail/References";
import Certificates from "@/components/detail/Certificates";

export default function HTICInternshipPage() {
  const work = internships.HTICInternship;
  return (
    <CaseStudy
      sections={[
        ["about", "Overview"],
        ["project", "Measurements"],
        ["tech-stack", "Tools"],
        ["certificate", "Certificate"],
        ["reference", "References"],
      ]}
      work={work}
      facts={[
        ["Role", work.title],
        ["Supervisor", work.supervisor],
        ["Research area", "Bioimpedance"],
        ["Front end", "MAX30009"],
      ]}
    >
      <section id="about">
        <h2 className="text-2xl font-semibold">Isolating the heartbeat in a bioimpedance signal</h2>
        <p className="mt-3 max-w-[76ch] text-pretty leading-relaxed text-muted-foreground">
          Each heartbeat produces a small change in the electrical impedance measured across tissue.
          At IIT Madras I worked with Prof. Jayaraj Joseph and Dr. Raj Kiran V to distinguish those
          changes from baseline drift, electrode placement effects and noise in the measurement
          circuit.
        </p>
      </section>
      <StudySteps
        id="project"
        title="Characterising the measurement system"
        steps={[
          [
            "Setting the input range",
            "I configured the MAX30009 analogue front end, adjusted the programmable gain and calibrated the offset before comparing recordings.",
          ],
          [
            "Filtering the waveform",
            "I tuned high-pass and low-pass filters to reduce slow baseline drift and high-frequency noise while retaining the changes associated with each beat.",
          ],
          [
            "Checking electrode placement",
            "I compared the waveforms across electrode positions and examined how hardware artefacts affected the signal.",
          ],
        ]}
      >
        <aside className="rounded-xl border bg-muted/30 p-6">
          <h3 className="portfolio-date">Signal path</h3>
          <ol className="mt-3 divide-y">
            {[
              ["Electrodes", "Measure changes in tissue impedance"],
              ["MAX30009", "Acquire the signal with adjustable gain"],
              ["Signal conditioning", "Remove offset, drift and high-frequency noise"],
              ["Waveform analysis", "Compare beat patterns across recordings"],
            ].map(([stage, purpose]) => (
              <li key={stage} className="py-3">
                <strong className="font-semibold">{stage}</strong>
                <p className="mt-1 text-sm text-muted-foreground">{purpose}</p>
              </li>
            ))}
          </ol>
        </aside>
      </StudySteps>
      <section id="photos" className="border-l-2 pl-4 text-sm text-muted-foreground">
        <p>The signal analysis demo and photos from ACT Lab will be added soon.</p>
      </section>
      <TechStack
        technologies={[
          "MAX30009 AFE",
          "Analogue Circuits",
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
            width: 2480,
            height: 3508,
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
    </CaseStudy>
  );
}

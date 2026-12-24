import ProjectEvidence from "@/components/detail/ProjectEvidence";
import { competitionCertificates } from "@/data/competitionCertificates";
import CaseStudy from "@/components/detail/CaseStudy";
import { projects } from "@/data/projects";
import TechStack from "@/components/detail/TechStack";
import HardwareStack from "@/components/detail/HardwareStack";
import EYantraTeam from "@/components/detail/EYantraTeam";
import { seasons, seasonHref } from "@/data/achievements";
import Certificates from "@/components/detail/Certificates";
import RobotFigures from "@/components/detail/RobotFigures";
import RobotRun from "@/components/detail/RobotRun";

const folder = "/Photos/Projects/MazeSolver/";

export default function MazeSolverBotPage() {
  const season = "2025-26";
  return (
    <CaseStudy
      sections={[
        ["robot-run", "Maze run"],
        ["project-details", "Navigation"],
        ["sampling", "Sampling"],
        ["validation", "Testing"],
        ["experiments", "Results"],
        ["hardware-stack", "Hardware"],
        ["certificate", "Certificate"],
        ["team", "Team"],
      ]}
      project={projects.MazeSolverBot}
      image={folder + "DP_MazeSolverBot.png"}
      related={{ title: seasons[season].menuTitle + " at IIT Bombay", href: seasonHref(season) }}
      facts={[
        ["Controller", "Cyclone IV FPGA"],
        ["Navigation", "Wall following"],
        ["Measurements", "Soil and air"],
        ["Theme result", seasons[season].win],
      ]}
    >
      <section id="in-a-nutshell">
        <h2 className="text-2xl font-semibold">Navigation and sensing on one FPGA</h2>
        <p className="mt-3 max-w-[76ch] text-pretty leading-relaxed text-muted-foreground">
          A dead end can be a measuring station. Our robot checks for a flag before turning back. At
          a marked stop it lowers a soil probe, measures the air and sends the readings to a laptop.
          We wrote the controller in Verilog for the Cyclone IV FPGA on a DE0-Nano board.
        </p>
      </section>
      <RobotRun run="maze" />
      <section id="importance">
        <h2 className="text-2xl font-semibold">Reading the run log</h2>
        <p className="mt-3 max-w-[78ch] text-pretty leading-relaxed text-muted-foreground">
          The command centre groups incoming messages by station. At 228.59 seconds on its clock,
          the robot reported flag 9. At 232.64 seconds, the laptop logged both measurements for that
          flag. These three messages show how a physical stop becomes a record.
        </p>
        <dl className="mt-5 grid gap-3 md:grid-cols-3">
          {[
            ["MPIM-9-#", "Flag detected", "The robot identified measuring point 9."],
            ["MM-9-D-#", "Soil moisture", "The probe classified the soil as dry."],
            [
              "TH-9-25-53-#",
              "Air conditions",
              "The DHT11 reported 25 °C and 53% relative humidity.",
            ],
          ].map(([packet, label, meaning]) => (
            <div key={packet} className="rounded-xl border bg-muted/40 p-5">
              <dt className="font-semibold">{label}</dt>
              <dd>
                <code className="my-2 block text-sm text-blue-800 dark:text-sky-300">{packet}</code>
                <p className="text-sm leading-relaxed text-muted-foreground">{meaning}</p>
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <section id="project-details" className="border-t pt-7">
        <h2 className="text-2xl font-semibold">How the hardware divides the work</h2>
        <div className="mt-3 grid gap-5 text-pretty leading-relaxed text-muted-foreground md:grid-cols-2">
          <p>
            We split the design into hardware modules with different timing requirements. Ultrasonic
            interfaces measure echo pulses to locate walls. Motor logic generates pulse-width
            modulation for the left and right wheels. The navigation state machine uses the ranges
            to follow a corridor, turn or stop.
          </p>
          <p>
            At a flag, the robot stops the drive and moves the probe. A separate state machine reads
            the DHT11’s single-wire signal. The UART transmitter serialises the measurements for the
            HC-05 Bluetooth link while the FPGA continues to sample its inputs.
          </p>
        </div>
        <RobotFigures
          figures={[
            {
              src: folder + "DE0NanoFPGA.png",
              alt: "The DE0-Nano development kit used for our Verilog design",
            },
            {
              src: folder + "CustomPCB.png",
              alt: "Top and bottom views of the FPGA extension board",
            },
            {
              src: folder + "QuartusSimulation.jpg",
              alt: "Logic diagram and timing traces used to check module behaviour in Quartus",
            },
          ]}
        />
      </section>
      <section id="sampling" className="border-t pt-7">
        <h2 className="text-2xl font-semibold">Reaching into a soil container</h2>
        <p className="mt-3 max-w-[78ch] text-pretty leading-relaxed text-muted-foreground">
          The chassis had to fit inside a 12 × 12 × 20 cm envelope, with exceptions for the probe
          assembly and DHT11. We mounted the probe on a servo arm so it could reach over the rim of
          a 10 × 5 cm container. Only the capacitive probe enters the soil. The air sensor stays
          above it.
        </p>
        <RobotFigures
          figures={[
            {
              src: folder + "CADRender.jpg",
              alt: "CAD model showing probe reach over the container wall",
            },
            {
              src: folder + "HardwareAssembly.jpg",
              alt: "The open chassis with the extension board and servo wiring",
            },
            {
              src: folder + "PhysicalRobot.jpg",
              alt: "The assembled robot with the probe lowered into a container",
            },
          ]}
        />
      </section>
      <section id="validation" className="border-t pt-7">
        <h2 className="text-2xl font-semibold">Testing in a full-size maze</h2>
        <p className="mt-3 max-w-[78ch] text-pretty leading-relaxed text-muted-foreground">
          We built the walls on the printed competition map to test the robot in 25 cm corridors.
          The physical maze let us check two separate problems at each dead end. Could the robot
          stop square to the wall, and would that position put the probe inside the container when
          the arm swung down?
        </p>
        <RobotFigures
          figures={[
            {
              src: folder + "MazeBuilding.png",
              alt: "Positioning walls on the printed floor plan",
            },
            {
              src: folder + "TheCompleteMaze.jpg",
              alt: "Completed warehouse maze with the entry and exit marked",
            },
          ]}
        />
      </section>
      <ProjectEvidence project="MazeSolverBot" />
      <TechStack
        technologies={["Verilog HDL", "Intel Quartus Prime", "Autodesk Fusion", "KiCad"]}
      />

      <HardwareStack
        rows={[
          {
            component: "DE0-Nano · Intel Cyclone IV",
            purpose: "Runs navigation, sensor interfaces, motor control and UART logic.",
          },
          {
            component: "Three HC-SR04 ultrasonic sensors",
            purpose: "Measure distances to the corridor walls and obstacles.",
          },
          {
            component: "Digital IR sensors",
            purpose: "Detect the flags that identify measuring points.",
          },
          {
            component: "Two N20 geared motors and motor drivers",
            purpose: "Steer by changing the relative speed of the wheels.",
          },
          {
            component: "MG90S servo and capacitive probe",
            purpose: "Lower the probe into the soil and classify it as moist or dry.",
          },
          {
            component: "DHT11",
            purpose: "Measures air temperature and relative humidity at each station.",
          },
          {
            component: "HC-05 Bluetooth module",
            purpose: "Carries UART messages between the FPGA and the laptop.",
          },
          {
            component: "FPGA extension board",
            purpose: "Routes power and signals between the DE0-Nano and robot peripherals.",
          },
        ]}
      />
      <Certificates {...competitionCertificates.MazeSolverBot} />

      <EYantraTeam />
    </CaseStudy>
  );
}

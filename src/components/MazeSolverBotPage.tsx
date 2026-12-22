import DetailPage from "@/components/detail/DetailPage";
import { projects } from "@/data/projects";
import TechStack from "@/components/detail/TechStack";
import HardwareStack from "@/components/detail/HardwareStack";
import EYantraTeam from "@/components/detail/EYantraTeam";
import EYantraHero from "@/components/detail/EYantraHero";
import Certificates from "@/components/detail/Certificates";
import SectionBadge from "@/components/SectionBadge";
import PhotoGallery from "@/components/PhotoGallery";
import BlurFade from "@/components/magicui/blur-fade";

export default function MazeSolverBotPage() {
  const mazePhotos = [
    { src: "/Photos/Projects/MazeSolver/MazeBuilding.png", alt: "Maze Building Phase" },
    { src: "/Photos/Projects/MazeSolver/TheCompleteMaze.jpg", alt: "Complete Maze" },
  ];

  return (
    <DetailPage
      hero={
        <EYantraHero
          title={projects.MazeSolverBot.title}
          image="/Photos/Projects/MazeSolver/DP_MazeSolverBot.png"
          season="2025-2026"
          result="Top 10 Rank among 680+ teams"
        />
      }
    >
      <section id="in-a-nutshell">
        <SectionBadge label="In a Nutshell" />
        <BlurFade>
          <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
            <p>
              The <strong>FPGA-based Agricultural Warehouse Navigator (MazeSolver Bot)</strong> is
              an autonomous mobile robot developed for the e-Yantra Robotics Competition. Built
              around the <strong>DE0-Nano FPGA</strong>, the robot autonomously navigates a
              warehouse-inspired maze while collecting environmental data such as soil moisture,
              temperature, and humidity. The entire control system was implemented in{" "}
              <strong>Verilog HDL</strong>, showcasing hardware-level parallel processing for
              real-time navigation, sensing, motor control, and wireless communication.
            </p>
          </div>
        </BlurFade>
      </section>

      <section id="importance">
        <SectionBadge label="Why this Project is Important" />
        <BlurFade>
          <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
            <p>
              Traditional embedded robots rely on microcontrollers that execute tasks sequentially.
              In contrast, FPGA-based systems enable true hardware-level parallelism, allowing
              multiple subsystems to operate simultaneously with deterministic timing. This project
              demonstrates the use of FPGA technology to integrate autonomous navigation,
              environmental monitoring, motor control, and wireless communication into a single
              real-time robotic platform for smart agricultural warehouse applications.
            </p>
          </div>
        </BlurFade>
      </section>

      <section id="project-details">
        <SectionBadge label="Project Details" />
        <div className="flex flex-col gap-8">
          <BlurFade>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert mb-4">
              <h3 className="text-foreground font-semibold mb-2">FPGA-Based Robot Controller</h3>
              <p>
                Designed and implemented the complete robot controller in{" "}
                <strong>Verilog HDL</strong> on the Intel Cyclone IV FPGA. Dedicated hardware
                modules were developed for sensor acquisition, motor control, navigation logic,
                environmental sensing, and wireless communication, enabling parallel execution of
                all robotic subsystems.
              </p>
            </div>
            <div className="w-full max-w-md mx-auto rounded-xl overflow-hidden border shadow-sm ring-2 ring-border bg-muted">
              <img
                src="/Photos/Projects/MazeSolver/DE0NanoFPGA.png"
                alt="DE0-Nano FPGA"
                className="w-full h-auto object-cover"
              />
            </div>
          </BlurFade>

          <BlurFade>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert mb-4">
              <h3 className="text-foreground font-semibold mb-2">Custom PCB Design</h3>
              <p>
                Designed a custom KiCad extension board for the DE0-Nano FPGA to simplify hardware
                integration and peripheral interfacing. The PCB serves as an interface between the
                FPGA and the robot's sensors, motor drivers, communication modules, and power
                circuitry, significantly reducing wiring complexity while improving system
                reliability and modularity.
              </p>
            </div>
            <div className="w-full max-w-md mx-auto rounded-xl overflow-hidden border shadow-sm ring-2 ring-border bg-muted">
              <img
                src="/Photos/Projects/MazeSolver/CustomPCB.png"
                alt="Custom PCB Layout"
                className="w-full h-auto object-cover"
              />
            </div>
          </BlurFade>

          <BlurFade>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert mb-4">
              <h3 className="text-foreground font-semibold mb-2">Autonomous Maze Navigation</h3>
              <p>
                Developed a real-time maze-solving algorithm capable of detecting walls, identifying
                blocked paths, and autonomously navigating dynamically changing warehouse layouts
                using onboard distance sensors.
              </p>
            </div>
            <PhotoGallery photos={mazePhotos} layout="maze" />
          </BlurFade>

          <BlurFade>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert mb-4">
              <h3 className="text-foreground font-semibold mb-2">Environmental Monitoring</h3>
              <p>
                Integrated temperature, humidity, and soil moisture sensing to collect microclimate
                data from designated sensing zones. A servo-actuated sensing mechanism was developed
                to automate soil moisture measurements during navigation.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="w-full rounded-xl overflow-hidden border shadow-sm ring-2 ring-border bg-muted">
                <img
                  src="/Photos/Projects/MazeSolver/HardwareAssembly.jpg"
                  alt="Hardware Assembly"
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="w-full rounded-xl overflow-hidden border shadow-sm ring-2 ring-border bg-muted">
                <img
                  src="/Photos/Projects/MazeSolver/PhysicalRobot.jpg"
                  alt="Physical Robot"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </BlurFade>

          <BlurFade>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert mb-4">
              <h3 className="text-foreground font-semibold mb-2">Wireless Communication</h3>
              <p>
                Implemented Bluetooth communication between the robot and the Central Control Unit
                (CCU), enabling real-time transmission of environmental measurements and navigation
                updates for warehouse monitoring.
              </p>
            </div>
            <div className="w-full max-w-md mx-auto rounded-xl overflow-hidden border shadow-sm ring-2 ring-border bg-muted">
              <img
                src="/Photos/Projects/MazeSolver/MazeSolverBot.png"
                alt="Maze Solver Bot"
                className="w-full h-auto object-cover"
              />
            </div>
          </BlurFade>

          <BlurFade>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert mb-4">
              <h3 className="text-foreground font-semibold mb-2">
                FPGA Implementation & Hardware Validation
              </h3>
              <p>
                Designed, synthesized, and deployed the complete FPGA design using{" "}
                <strong>Intel Quartus Prime</strong>, validating the robot on the DE0-Nano FPGA
                development board under real-world operating conditions.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="w-full rounded-xl overflow-hidden border shadow-sm ring-2 ring-border bg-muted flex items-center justify-center aspect-video relative">
                <img
                  src="/Photos/Projects/MazeSolver/QuartusSimulation.jpg"
                  alt="Quartus Simulation"
                  className="w-full h-full object-cover absolute inset-0"
                />
              </div>
              <div className="w-full rounded-xl overflow-hidden border shadow-sm ring-2 ring-border bg-muted flex items-center justify-center aspect-video relative">
                <video
                  src="/Photos/Projects/MazeSolver/HardwareDemo.mp4"
                  aria-label="Maze Solver Bot navigating the warehouse maze"
                  controls
                  muted
                  playsInline
                  className="w-full h-full object-cover absolute inset-0"
                />
              </div>
            </div>
          </BlurFade>

          <BlurFade>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
              <h3 className="text-foreground font-semibold mb-2">Implementation</h3>
              <ul className="list-disc pl-6 space-y-1">
                <li>Autonomous FPGA-based mobile robot</li>
                <li>Hardware implementation on the DE0-Nano FPGA development board</li>
                <li>Hardware-level parallel processing using Verilog HDL</li>
                <li>Wireless communication with the Central Control Unit (CCU)</li>
              </ul>
            </div>
          </BlurFade>
        </div>
      </section>

      <TechStack
        technologies={["Verilog HDL", "Intel Quartus Prime", "Autodesk Fusion", "KiCad"]}
      />

      <HardwareStack
        rows={[
          {
            component: "DE0-Nano FPGA Development Board (Intel Cyclone IV)",
            purpose:
              "Primary processing platform implementing the complete robot control architecture in Verilog HDL.",
          },
          {
            component: "HC-SR04 Ultrasonic Sensor",
            purpose:
              "Detects walls and measures obstacle distances for autonomous maze navigation.",
          },
          {
            component: "Digital IR Sensor",
            purpose: "Detects navigation flags and waypoint markers within the warehouse arena.",
          },
          {
            component: "600 RPM N20 Geared Motors with Encoders (×2)",
            purpose:
              "Provide differential drive locomotion and encoder feedback for accurate motion control.",
          },
          {
            component: "TB6612FNG Dual Motor Driver",
            purpose: "Controls the bidirectional operation of both DC drive motors.",
          },
          {
            component: "Capacitive Soil Moisture Sensor",
            purpose: "Measures soil moisture levels at designated sensing locations.",
          },
          {
            component: "MG90S Servo Motor",
            purpose: "Actuates the sensing arm for automated soil moisture measurement.",
          },
          {
            component: "HC-05 Bluetooth Module",
            purpose:
              "Enables wireless communication with the Central Control Unit (CCU) for transmitting sensor readings and navigation data.",
          },
          {
            component: "Custom PCB",
            purpose:
              "Integrates the FPGA interfaces, motor driver circuitry, power distribution, and peripheral connections into a compact embedded platform.",
          },
        ]}
      />

      <Certificates
        layout="compact"
        pages={[
          {
            src: "/Photos/Projects/MazeSolver/eYRC25_Certificate_1.png",
            alt: "eYRC Certificate Page 1",
          },
          {
            src: "/Photos/Projects/MazeSolver/eYRC25_Certificate_2.png",
            alt: "eYRC Certificate Page 2",
          },
        ]}
      />

      <EYantraTeam />
    </DetailPage>
  );
}

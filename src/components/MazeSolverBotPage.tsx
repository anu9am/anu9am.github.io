import CountryFlag from "@/components/CountryFlag";
import SectionBadge from "@/components/SectionBadge";
import PhotoGallery from "@/components/PhotoGallery";
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { Icons } from "@/components/icons";

export default function MazeSolverBotPage() {
  const mazePhotos = [
    { src: "/Photos/Projects/MazeSolver/MazeBuilding.png", alt: "Maze Building Phase" },
    { src: "/Photos/Projects/MazeSolver/TheCompleteMaze.jpg", alt: "Complete Maze" },
  ];

  return (
    <div className="min-h-dvh flex flex-col gap-8 relative">

      <div aria-hidden="true" className="detail-watermark">PROJECT</div>
      
      {/* 1. HERO SECTION */}
      <section id="hero" className="mt-8 md:mt-10">
        <div className="mx-auto w-full space-y-8">
          <div className="gap-2 gap-y-6 flex flex-col md:flex-row justify-between items-start md:items-center">
            <div className="gap-2 flex flex-col order-2 md:order-1 flex-1">
              <BlurFadeText
                className="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl"
                text="Maze Solver Bot"
              />
              <BlurFade>
                <p className="text-amber-800 dark:text-amber-400 font-medium italic text-sm mt-3">
                  Demonstrated at:
                </p>
                <div className="group flex items-start gap-4 w-full text-left mt-2">
                  <img
                    src="/Logos/eYantra.svg"
                    alt=""
                    className="size-14 md:size-16 p-1 border rounded-xl shadow ring-2 ring-border overflow-hidden object-contain flex-none bg-muted"
                  />
                  <div className="flex-1 min-w-0 gap-1 flex flex-col justify-center">
                    <div className="font-semibold text-base md:text-lg leading-none">
                      e-Yantra Robotics Competition
                    </div>
                    <div className="font-sans text-sm font-medium text-foreground flex items-center gap-1.5">
                      IIT Bombay, India
                      <CountryFlag country="IN" />
                    </div>
                    <div className="font-sans text-sm italic text-muted-foreground mt-1">
                      2025-2026 Season <span className="block sm:inline">(Top 10 Rank among 680+ teams)</span>
                    </div>
                  </div>
                </div>
              </BlurFade>
            </div>
            <BlurFade className="order-1 md:order-2 shrink-0">
              <div className="size-28 md:size-36 border rounded-full shadow-lg ring-4 ring-muted flex items-center justify-center bg-white overflow-hidden">
                <img 
                  alt="Maze Solver Bot Profile" 
                  src="/Photos/Projects/MazeSolver/DP_MazeSolverBot.png" 
                  className="w-full h-full object-cover" 
                />
              </div>
            </BlurFade>
          </div>
        </div>
      </section>

      {/* 2. IN A NUTSHELL */}
      <section id="in-a-nutshell">
        <SectionBadge label="In a Nutshell" />
        <BlurFade>
          <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
            <p>
              The <strong>FPGA-based Agricultural Warehouse Navigator (MazeSolver Bot)</strong> is an autonomous mobile robot developed for the e-Yantra Robotics Competition. Built around the <strong>DE0-Nano FPGA</strong>, the robot autonomously navigates a warehouse-inspired maze while collecting environmental data such as soil moisture, temperature, and humidity. The entire control system was implemented in <strong>Verilog HDL</strong>, showcasing hardware-level parallel processing for real-time navigation, sensing, motor control, and wireless communication.
            </p>
          </div>
        </BlurFade>
      </section>

      {/* 3. WHY THIS PROJECT IS IMPORTANT */}
      <section id="importance">
        <SectionBadge label="Why this Project is Important" />
        <BlurFade>
          <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
            <p>
              Traditional embedded robots rely on microcontrollers that execute tasks sequentially. In contrast, FPGA-based systems enable true hardware-level parallelism, allowing multiple subsystems to operate simultaneously with deterministic timing. This project demonstrates the use of FPGA technology to integrate autonomous navigation, environmental monitoring, motor control, and wireless communication into a single real-time robotic platform for smart agricultural warehouse applications.
            </p>
          </div>
        </BlurFade>
      </section>

      {/* 4. PROJECT DETAILS */}
      <section id="project-details">
        <SectionBadge label="Project Details" />
        <div className="flex flex-col gap-8">
          
          <BlurFade>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert mb-4">
              <h3 className="text-foreground font-semibold mb-2">FPGA-Based Robot Controller</h3>
              <p>
                Designed and implemented the complete robot controller in <strong>Verilog HDL</strong> on the Intel Cyclone IV FPGA. Dedicated hardware modules were developed for sensor acquisition, motor control, navigation logic, environmental sensing, and wireless communication, enabling parallel execution of all robotic subsystems.
              </p>
            </div>
            <div className="w-full max-w-md mx-auto rounded-xl overflow-hidden border shadow-sm ring-2 ring-border bg-muted">
              <img src="/Photos/Projects/MazeSolver/DE0NanoFPGA.png" alt="DE0-Nano FPGA" className="w-full h-auto object-cover" />
            </div>
          </BlurFade>

          <BlurFade>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert mb-4">
              <h3 className="text-foreground font-semibold mb-2">Custom PCB Design</h3>
              <p>
                Designed a custom KiCad extension board for the DE0-Nano FPGA to simplify hardware integration and peripheral interfacing. The PCB serves as an interface between the FPGA and the robot's sensors, motor drivers, communication modules, and power circuitry, significantly reducing wiring complexity while improving system reliability and modularity.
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
                Developed a real-time maze-solving algorithm capable of detecting walls, identifying blocked paths, and autonomously navigating dynamically changing warehouse layouts using onboard distance sensors.
              </p>
            </div>
            <PhotoGallery photos={mazePhotos} layout="maze" />
          </BlurFade>

          <BlurFade>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert mb-4">
              <h3 className="text-foreground font-semibold mb-2">Environmental Monitoring</h3>
              <p>
                Integrated temperature, humidity, and soil moisture sensing to collect microclimate data from designated sensing zones. A servo-actuated sensing mechanism was developed to automate soil moisture measurements during navigation.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="w-full rounded-xl overflow-hidden border shadow-sm ring-2 ring-border bg-muted">
                <img src="/Photos/Projects/MazeSolver/HardwareAssembly.jpg" alt="Hardware Assembly" className="w-full h-auto object-cover" />
              </div>
              <div className="w-full rounded-xl overflow-hidden border shadow-sm ring-2 ring-border bg-muted">
                <img src="/Photos/Projects/MazeSolver/PhysicalRobot.jpg" alt="Physical Robot" className="w-full h-auto object-cover" />
              </div>
            </div>
          </BlurFade>
          
          <BlurFade>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert mb-4">
              <h3 className="text-foreground font-semibold mb-2">Wireless Communication</h3>
              <p>
                Implemented Bluetooth communication between the robot and the Central Control Unit (CCU), enabling real-time transmission of environmental measurements and navigation updates for warehouse monitoring.
              </p>
            </div>
            <div className="w-full max-w-md mx-auto rounded-xl overflow-hidden border shadow-sm ring-2 ring-border bg-muted">
              <img src="/Photos/Projects/MazeSolver/MazeSolverBot.png" alt="Maze Solver Bot" className="w-full h-auto object-cover" />
            </div>
          </BlurFade>

          <BlurFade>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert mb-4">
              <h3 className="text-foreground font-semibold mb-2">FPGA Implementation & Hardware Validation</h3>
              <p>
                Designed, synthesized, and deployed the complete FPGA design using <strong>Intel Quartus Prime</strong>, validating the robot on the DE0-Nano FPGA development board under real-world operating conditions.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="w-full rounded-xl overflow-hidden border shadow-sm ring-2 ring-border bg-muted flex items-center justify-center aspect-video relative">
                <img src="/Photos/Projects/MazeSolver/QuartusSimulation.jpg" alt="Quartus Simulation" className="w-full h-full object-cover absolute inset-0" />
              </div>
              <div className="w-full rounded-xl overflow-hidden border shadow-sm ring-2 ring-border bg-muted flex items-center justify-center aspect-video relative">
                <video src="/Photos/Projects/MazeSolver/HardwareDemo.mp4" aria-label="Maze Solver Bot navigating the warehouse maze" controls muted playsInline className="w-full h-full object-cover absolute inset-0" />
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

      {/* 5. TECH STACK */}
      <section id="tech-stack">
        <SectionBadge label="Tech Stack" />
        <div className="flex flex-wrap gap-3 justify-center md:justify-start">
          {[
            { name: "Verilog HDL", icon: "/Icons/hardware.png" },
            { name: "Intel Quartus Prime", icon: "/Icons/control.png" },
            { name: "Autodesk Fusion", icon: "/Icons/fusion.png" },
            { name: "KiCad", icon: null },
          ].map((tech) => (
            <BlurFade key={tech.name}>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-muted/50 hover:bg-muted transition-colors border border-border rounded-lg text-sm font-medium text-foreground">
                {tech.icon ? (
                  <img src={tech.icon} alt="" className="size-5 object-contain" />
                ) : (
                  <span
                    role="img"
                    aria-label="Icon coming soon"
                    title="Icon coming soon"
                    className="grid size-5 place-items-center rounded border border-dashed border-muted-foreground/60 text-xs text-muted-foreground"
                  >
                    …
                  </span>
                )}
                <span>{tech.name}</span>
              </div>
            </BlurFade>
          ))}
        </div>
      </section>

      {/* 6. HARDWARE STACK */}
      <section id="hardware-stack">
        <SectionBadge label="Hardware Stack" />
        <BlurFade>
          <div className="overflow-x-auto rounded-xl border border-border" role="region" aria-label="Hardware specifications" tabIndex={0}>
            <table className="min-w-[28rem] w-full text-sm text-left text-muted-foreground">
              <thead className="text-xs text-foreground uppercase bg-muted/50">
                <tr>
                  <th scope="col" className="px-6 py-4 border-b border-border">Component</th>
                  <th scope="col" className="px-6 py-4 border-b border-border">Purpose</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-background border-b border-border hover:bg-muted/20 transition-colors">
                  <td className="px-6 py-4 font-medium text-foreground min-w-[200px]">DE0-Nano FPGA Development Board (Intel Cyclone IV)</td>
                  <td className="px-6 py-4 leading-relaxed">Primary processing platform implementing the complete robot control architecture in Verilog HDL.</td>
                </tr>
                <tr className="bg-background border-b border-border hover:bg-muted/20 transition-colors">
                  <td className="px-6 py-4 font-medium text-foreground min-w-[200px]">HC-SR04 Ultrasonic Sensor</td>
                  <td className="px-6 py-4 leading-relaxed">Detects walls and measures obstacle distances for autonomous maze navigation.</td>
                </tr>
                <tr className="bg-background border-b border-border hover:bg-muted/20 transition-colors">
                  <td className="px-6 py-4 font-medium text-foreground min-w-[200px]">Digital IR Sensor</td>
                  <td className="px-6 py-4 leading-relaxed">Detects navigation flags and waypoint markers within the warehouse arena.</td>
                </tr>
                <tr className="bg-background border-b border-border hover:bg-muted/20 transition-colors">
                  <td className="px-6 py-4 font-medium text-foreground min-w-[200px]">600 RPM N20 Geared Motors with Encoders (×2)</td>
                  <td className="px-6 py-4 leading-relaxed">Provide differential drive locomotion and encoder feedback for accurate motion control.</td>
                </tr>
                <tr className="bg-background border-b border-border hover:bg-muted/20 transition-colors">
                  <td className="px-6 py-4 font-medium text-foreground min-w-[200px]">TB6612FNG Dual Motor Driver</td>
                  <td className="px-6 py-4 leading-relaxed">Controls the bidirectional operation of both DC drive motors.</td>
                </tr>
                <tr className="bg-background border-b border-border hover:bg-muted/20 transition-colors">
                  <td className="px-6 py-4 font-medium text-foreground min-w-[200px]">Capacitive Soil Moisture Sensor</td>
                  <td className="px-6 py-4 leading-relaxed">Measures soil moisture levels at designated sensing locations.</td>
                </tr>
                <tr className="bg-background border-b border-border hover:bg-muted/20 transition-colors">
                  <td className="px-6 py-4 font-medium text-foreground min-w-[200px]">MG90S Servo Motor</td>
                  <td className="px-6 py-4 leading-relaxed">Actuates the sensing arm for automated soil moisture measurement.</td>
                </tr>
                <tr className="bg-background border-b border-border hover:bg-muted/20 transition-colors">
                  <td className="px-6 py-4 font-medium text-foreground min-w-[200px]">HC-05 Bluetooth Module</td>
                  <td className="px-6 py-4 leading-relaxed">Enables wireless communication with the Central Control Unit (CCU) for transmitting sensor readings and navigation data.</td>
                </tr>
                <tr className="bg-background hover:bg-muted/20 transition-colors">
                  <td className="px-6 py-4 font-medium text-foreground min-w-[200px]">Custom PCB</td>
                  <td className="px-6 py-4 leading-relaxed">Integrates the FPGA interfaces, motor driver circuitry, power distribution, and peripheral connections into a compact embedded platform.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </BlurFade>
      </section>

      {/* 7. CERTIFICATE */}
      <section id="certificate">
        <SectionBadge label="Certificate" />
        <div className="flex flex-col md:flex-row justify-center items-center gap-6">
          <BlurFade className="flex-1 w-full max-w-[400px]">
            <div className="w-full rounded-xl overflow-hidden border shadow-sm ring-2 ring-border bg-muted">
              <img 
                src="/Photos/Projects/MazeSolver/eYRC25_Certificate_1.png" 
                alt="eYRC Certificate Page 1" 
                className="w-full h-auto object-contain" 
              />
            </div>
          </BlurFade>
          <BlurFade className="flex-1 w-full max-w-[400px]">
            <div className="w-full rounded-xl overflow-hidden border shadow-sm ring-2 ring-border bg-muted">
              <img 
                src="/Photos/Projects/MazeSolver/eYRC25_Certificate_2.png" 
                alt="eYRC Certificate Page 2" 
                className="w-full h-auto object-contain" 
              />
            </div>
          </BlurFade>
        </div>
      </section>

      {/* 8. TEAM SECTION */}
      <section id="team">
        <SectionBadge label="Team" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 sm:gap-y-6 w-full max-w-xl mx-auto mt-6">
          <BlurFade>
            <div className="flex items-center gap-4 w-full text-left py-2">
              <img
                src="/Photos/Team_Members/Anupam.png"
                alt=""
                className="size-16 md:size-20 border rounded-full shadow-lg ring-4 ring-muted overflow-hidden object-cover flex-none bg-white"
              />
              <div className="flex-1 min-w-0 gap-1 flex flex-col">
                <div className="font-semibold text-lg leading-none">
                  Anupam Chatterjee
                </div>
                <a
                  href="https://www.linkedin.com/in/anu9am/"
                  aria-label="Anupam Chatterjee on LinkedIn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-sm font-medium text-primary hover:underline flex items-center gap-1.5 mt-1.5 w-fit"
                >
                  <Icons.linkedin aria-hidden="true" className="size-4" />
                  LinkedIn
                </a>
              </div>
            </div>
          </BlurFade>

          <BlurFade>
            <div className="flex items-center gap-4 w-full text-left py-2">
              <img
                src="/Photos/Team_Members/Arpita.jpg"
                alt=""
                className="size-16 md:size-20 border rounded-full shadow-lg ring-4 ring-muted overflow-hidden object-cover flex-none bg-white"
              />
              <div className="flex-1 min-w-0 gap-1 flex flex-col">
                <div className="font-semibold text-lg leading-none">
                  Arpita Kumari
                </div>
                <a
                  href="https://www.linkedin.com/in/OkayArpita/"
                  aria-label="Arpita Kumari on LinkedIn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-sm font-medium text-primary hover:underline flex items-center gap-1.5 mt-1.5 w-fit"
                >
                  <Icons.linkedin aria-hidden="true" className="size-4" />
                  LinkedIn
                </a>
              </div>
            </div>
          </BlurFade>
        </div>
      </section>

    </div>
  );
}

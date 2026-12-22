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

export default function BalancingBuilderBotPage() {
  const stabilizationPhotos = [
    { src: "/Photos/Projects/BalancingBuilder/InvertedPendulum.png", alt: "Inverted Pendulum" },
    { src: "/Photos/Projects/BalancingBuilder/PIDControl.png", alt: "PID Control" },
    { src: "/Photos/Projects/BalancingBuilder/LQRControl.png", alt: "LQR Control" },
  ];

  return (
    <DetailPage
      hero={
        <EYantraHero
          title={projects.BalancingBuilderBot.title}
          image="/Photos/Projects/BalancingBuilder/DP_BalancingBuilderBot.png"
          season="2024-2025"
          result="4th Place Internationally"
        />
      }
    >
      <section id="in-a-nutshell">
        <SectionBadge label="In a Nutshell" />
        <BlurFade>
          <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
            <p>
              The Balancing Builder Bot is a two-wheeled self-balancing mobile manipulator developed
              for the e-Yantra Robotics Competition. The robot combines inverted-pendulum
              stabilization with a servo-actuated pick-and-place mechanism, enabling an operator to
              transport and manipulate construction blocks while maintaining dynamic balance. The
              complete system was designed, simulated, and validated through both virtual and
              hardware implementations.
            </p>
          </div>
        </BlurFade>
      </section>

      <section id="importance">
        <SectionBadge label="Why this Project is Important" />
        <BlurFade>
          <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
            <p>
              Operating a manipulator on a dynamically unstable two-wheeled platform is a
              challenging control problem. Every arm movement and payload transfer shifts the
              robot's center of mass, introducing disturbances that can destabilize the balancing
              controller. This project demonstrates the integration of real-time control, embedded
              systems, and mechanical design to achieve stable teleoperated manipulation while
              continuously maintaining balance.
            </p>
          </div>
        </BlurFade>
      </section>

      <section id="project-details">
        <SectionBadge label="Project Details" />
        <div className="flex flex-col gap-8">
          <BlurFade>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert mb-4">
              <h3 className="text-foreground font-semibold mb-2">Dynamic Stabilization</h3>
              <p>
                Designed and tuned PID and LQR controllers to stabilize the inverted-pendulum
                platform. The controller continuously compensates for disturbances caused by
                manipulator motion, payload transfer, and external perturbations.
              </p>
            </div>
            <PhotoGallery photos={stabilizationPhotos} layout="diagrams" />
          </BlurFade>

          <BlurFade>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert mb-4">
              <h3 className="text-foreground font-semibold mb-2">State Estimation</h3>
              <p>
                Implemented IMU-based attitude estimation by fusing accelerometer and gyroscope
                measurements to obtain accurate, low-latency tilt estimation for closed-loop
                balancing.
              </p>
              <p className="mt-2">
                The MPU6050 complementary filter leverages the strengths of both sensors:
              </p>
              <ul className="list-disc pl-6 space-y-1 mt-1">
                <li>
                  <strong>Accelerometers</strong> are stable but noisy.
                </li>
                <li>
                  <strong>Gyroscopes</strong> are precise but drift over time.
                </li>
              </ul>
              <p className="mt-4 font-semibold text-foreground">
                Arduino Code for Complementary Filter:
              </p>
              <pre
                tabIndex={0}
                className="p-4 rounded-lg bg-muted text-xs overflow-x-auto border border-border my-2 font-mono leading-relaxed"
              >
                <span className="text-blue-800 dark:text-sky-400">float</span>{" "}
                <span className="text-emerald-800 dark:text-emerald-400">complementaryFilter</span>(
                <span className="text-blue-800 dark:text-sky-400">float</span> gyroAngle,{" "}
                <span className="text-blue-800 dark:text-sky-400">float</span> accelAngle) {"{"}
                <br />
                &nbsp;&nbsp;<span className="text-purple-800 dark:text-purple-400">
                  return
                </span>{" "}
                (gyroAngle * <span className="text-amber-800 dark:text-amber-400">0.98</span>) +
                (accelAngle * <span className="text-amber-800 dark:text-amber-400">0.02</span>);
                <br />
                {"}"}
              </pre>
              <p className="mt-2">
                This method is computationally efficient and suitable for real-time angle
                measurement applications.
              </p>
            </div>
          </BlurFade>

          <BlurFade>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert mb-4">
              <h3 className="text-foreground font-semibold mb-2">Custom PCB Design</h3>
              <p>
                Designed a custom PCB in <strong>KiCad</strong> that integrates the robot's core
                electronics into a compact control board, reducing wiring complexity and improving
                system reliability. The board incorporates an Arduino Nano carrier, an integrated
                dual-channel motor driver, configurable jumper-based routing, onboard 5 V and 7.4 V
                power distribution, an HC-05 Bluetooth interface, and extended GPIO headers. The PCB
                was optimized for thermal performance and compact chassis integration, enabling a
                robust and modular embedded control system.
              </p>
            </div>
            <div className="w-full max-w-md md:max-w-xs mx-auto rounded-xl overflow-hidden border shadow-sm ring-2 ring-border bg-muted">
              <img
                src="/Photos/Projects/BalancingBuilder/CustomPCB.png"
                alt="Custom PCB Layout"
                className="w-full h-auto object-cover"
              />
            </div>
          </BlurFade>

          <BlurFade>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert mb-4">
              <h3 className="text-foreground font-semibold mb-2">Mobile Manipulation</h3>
              <p>
                Designed a lightweight 3D-printed robotic arm and servo-driven gripper capable of
                picking, transporting, and placing construction blocks while minimizing the impact
                on the robot's stability.
              </p>
            </div>
            <div className="w-full max-w-md mx-auto rounded-xl overflow-hidden border shadow-sm ring-2 ring-border bg-muted">
              <img
                src="/Photos/Projects/BalancingBuilder/Manipulator.png"
                alt="Manipulator"
                className="w-full h-auto object-cover"
              />
            </div>
          </BlurFade>

          <BlurFade>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert mb-4">
              <h3 className="text-foreground font-semibold mb-2">Wireless Teleoperation</h3>
              <p>
                Developed a custom Android application using MIT App Inventor to wirelessly control
                both the robot's locomotion and manipulator via Bluetooth UART communication. The
                interface enabled intuitive real-time operation while the balancing controller
                maintained platform stability.
              </p>
            </div>
            <div className="w-full max-w-md md:max-w-xs mx-auto rounded-xl overflow-hidden border shadow-sm ring-2 ring-border bg-muted">
              <img
                src="/Photos/Projects/BalancingBuilder/ControllerApp.png"
                alt="Controller App"
                className="w-full h-auto object-cover"
              />
            </div>
          </BlurFade>

          <BlurFade>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert mb-4">
              <h3 className="text-foreground font-semibold mb-2">
                Simulation & Hardware Validation
              </h3>
              <p>
                Developed and validated the robot in CoppeliaSim before deploying the control
                algorithms to the physical platform, allowing efficient controller tuning and system
                verification prior to hardware implementation.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="w-full rounded-xl overflow-hidden border shadow-sm ring-2 ring-border bg-muted">
                <video
                  src="/Photos/Projects/BalancingBuilder/SimulationDemo.mp4"
                  aria-label="Balancing Builder Bot simulation in CoppeliaSim"
                  controls
                  muted
                  playsInline
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="w-full rounded-xl overflow-hidden border shadow-sm ring-2 ring-border bg-muted">
                <video
                  src="/Photos/Projects/BalancingBuilder/HardwareDemo.mp4"
                  aria-label="Balancing Builder Bot performing a hardware trial"
                  controls
                  muted
                  playsInline
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </BlurFade>

          <BlurFade>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
              <h3 className="text-foreground font-semibold mb-2">Implementation</h3>
              <ul className="list-disc pl-6 space-y-1">
                <li>Physics-based simulation in CoppeliaSim</li>
                <li>Hardware implementation on a custom-built two-wheeled balancing robot</li>
                <li>Bluetooth UART-based teleoperation through a custom Android application</li>
                <li>Real-time embedded control on Arduino</li>
              </ul>
            </div>
          </BlurFade>
        </div>
      </section>

      <TechStack
        technologies={[
          "PID & LQR Control",
          "C/C++",
          "Python",
          "CoppeliaSim",
          "MIT App Inventor",
          "Autodesk Fusion",
          "KiCad",
        ]}
      />

      <HardwareStack
        rows={[
          {
            component: "Arduino Nano (ATmega328P)",
            purpose:
              "Primary embedded controller executing the balancing, manipulator, and communication algorithms.",
          },
          {
            component: "MPU-6050 IMU",
            purpose:
              "6-axis inertial measurement unit providing accelerometer and gyroscope data for real-time tilt estimation and closed-loop balancing.",
          },
          {
            component: "300 RPM N20 Geared Motors with Encoders (×2)",
            purpose:
              "Differential drive actuators providing propulsion and encoder feedback for precise motor control.",
          },
          {
            component: "L298N Dual H-Bridge Motor Driver",
            purpose: "Drives and controls the bidirectional motion of both DC motors.",
          },
          {
            component: "MG90S Servo Motor",
            purpose: "Actuates the robotic manipulator for pick-and-place operations.",
          },
          {
            component: "HC-05 Bluetooth Module",
            purpose:
              "Enables wireless UART communication with the custom Android controller application.",
          },
          {
            component: "Custom PCB",
            purpose:
              "Integrates the power distribution, motor driver, voltage regulation, and interface circuitry into a compact embedded control board.",
          },
          {
            component: "7805 Voltage Regulator",
            purpose:
              "Provides a regulated 5 V supply for the controller and peripheral electronics.",
          },
        ]}
      />

      <Certificates
        layout="compact"
        pages={[
          {
            src: "/Photos/Projects/BalancingBuilder/eYRC24_Certificate_1.png",
            alt: "eYRC Certificate Page 1",
          },
          {
            src: "/Photos/Projects/BalancingBuilder/eYRC24_Certificate_2.png",
            alt: "eYRC Certificate Page 2",
          },
        ]}
      />

      <EYantraTeam />
    </DetailPage>
  );
}

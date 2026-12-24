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

const folder = "/Photos/Projects/BalancingBuilder/";

export default function BalancingBuilderBotPage() {
  const season = "2024-25";
  return (
    <CaseStudy
      sections={[
        ["robot-run", "Final run"],
        ["importance", "Balance"],
        ["project-details", "Tilt estimation"],
        ["simulation", "Simulation"],
        ["integration", "Gripper"],
        ["experiments", "Results"],
        ["hardware-stack", "Hardware"],
        ["certificate", "Certificate"],
        ["team", "Team"],
      ]}
      project={projects.BalancingBuilderBot}
      image={folder + "DP_BalancingBuilderBot.png"}
      related={{ title: seasons[season].menuTitle + " at IIT Bombay", href: seasonHref(season) }}
      facts={[
        ["Controller", "Arduino Nano"],
        ["Motion", "Two-wheel balance"],
        ["Operator link", "Bluetooth"],
        ["Theme result", seasons[season].win],
      ]}
    >
      <section id="in-a-nutshell">
        <h2 className="text-2xl font-semibold">Keeping the wheels under a moving load</h2>
        <p className="mt-3 max-w-[76ch] text-pretty leading-relaxed text-muted-foreground">
          When the gripper reaches out, the robot starts to tip forward. Closing the jaws around a
          block shifts its centre of mass again. We gave the operator control over steering and the
          arm, while an Arduino Nano continuously adjusted the wheels to keep the robot upright.
        </p>
      </section>
      <RobotRun run="builder" />
      <section id="importance">
        <h2 className="text-2xl font-semibold">From a pendulum to a feedback controller</h2>
        <div className="mt-3 grid gap-5 text-pretty leading-relaxed text-muted-foreground md:grid-cols-2">
          <p>
            We modelled the chassis as an inverted pendulum. The axle is the moving pivot. When the
            body leans forward, the motors roll the pivot forward to catch it. Stopping the wheels
            too soon lets the body fall, while driving too far makes it swing back.
          </p>
          <p>
            We explored two ways to make that correction. Cascaded PID loops use position and
            velocity errors to set a target lean, then correct the tilt. A linear quadratic
            regulator (LQR) combines position, speed, tilt and angular rate in one feedback
            calculation.
          </p>
        </div>
        <RobotFigures
          figures={[
            {
              src: folder + "InvertedPendulum.png",
              alt: "Inverted pendulum model with a moving pivot and body angle",
            },
            {
              src: folder + "PIDControl.png",
              alt: "Cascaded PID loops for position, velocity and tilt",
            },
            {
              src: folder + "LQRControl.png",
              alt: "LQR state feedback with a limit on the control input",
            },
          ]}
        />
      </section>
      <section id="project-details" className="border-t pt-7">
        <h2 className="text-2xl font-semibold">Estimating tilt on the Arduino Nano</h2>
        <div className="mt-4 grid items-center gap-6 md:grid-cols-2">
          <div className="space-y-3 text-pretty leading-relaxed text-muted-foreground">
            <p>
              The MPU-6050 gyroscope tracks a sudden lean, but integrating its rate accumulates
              drift. The accelerometer supplies a gravity reference, which gets less reliable when
              the wheels accelerate.
            </p>
            <p>
              Our complementary filter predicts the next angle from the last estimate and the gyro
              rate. It then pulls that prediction slightly towards the accelerometer estimate on
              every update.
            </p>
          </div>
          <div className="rounded-xl border bg-muted/40 p-5">
            <p className="portfolio-date">Complementary filter · one update</p>
            <code className="my-4 block text-sm leading-loose">
              prediction = tilt + gyroRate × Δt
              <br />
              tilt = 0.98 × prediction + 0.02 × accelTilt
            </code>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Δt is the time between samples. The 2% correction limits long-term drift without
              passing every acceleration spike into the motor command.
            </p>
          </div>
        </div>
      </section>
      <RobotRun run="simulation" />
      <p className="-mt-5 text-sm text-muted-foreground">
        Simulation scene from e-Yantra’s Balancing Builder Task 2A, IIT Bombay.
      </p>
      <section id="integration">
        <h2 className="text-2xl font-semibold">Driving and gripping over Bluetooth</h2>
        <p className="mt-3 max-w-[78ch] text-pretty leading-relaxed text-muted-foreground">
          We built an Android controller in MIT App Inventor. It sends steering and gripper commands
          over the HC-05 serial link. The Nano reads the IMU locally and drives both wheels through
          the L298N, so it can correct the robot’s lean between operator commands. A servo moves the
          lightweight 3D-printed gripper.
        </p>
        <RobotFigures
          figures={[
            {
              src: folder + "ControllerApp.png",
              alt: "Android controls for driving, picking up and releasing a block",
            },
            {
              src: folder + "CustomPCB.png",
              alt: "e-Yantra carrier board with the Arduino Nano and L298N motor driver",
            },
            {
              src: folder + "Manipulator.png",
              alt: "Geared jaws and servo on the printed gripper",
            },
          ]}
        />
      </section>
      <ProjectEvidence project="BalancingBuilderBot" />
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
            component: "Arduino Nano · ATmega328P",
            purpose: "Runs the balance loop and handles steering and arm commands.",
          },
          {
            component: "MPU-6050 IMU",
            purpose: "Measures acceleration and angular rate for the tilt estimate.",
          },
          {
            component: "Two 300 RPM N20 motors with encoders",
            purpose: "Drive the two wheels and provide motion feedback.",
          },
          {
            component: "L298N dual H-bridge",
            purpose: "Controls the direction and drive of each motor.",
          },
          { component: "MG90S servo", purpose: "Opens and closes the gripper." },
          {
            component: "HC-05 Bluetooth module",
            purpose: "Receives commands from the Android app over UART.",
          },
          {
            component: "e-Yantra controller board · 7805 regulator",
            purpose:
              "Connects the Nano, motor driver and peripherals and provides a regulated 5 V rail.",
          },
        ]}
      />
      <Certificates {...competitionCertificates.BalancingBuilderBot} />

      <EYantraTeam />
    </CaseStudy>
  );
}

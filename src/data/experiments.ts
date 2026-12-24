import type { projects } from "./projects";
import type { Stages } from "@/components/detail/SystemDiagram";

interface Experiment {
  diagram: string;
  stages: Stages;
  title: string;
  observation: string;
  limit: string;
  evidence: [label: string, href: string];
}

export const experiments = {
  OpenParametricHand: {
    diagram: "From speech to finger motion",
    stages: [
      ["Voice input", "Recognised command"],
      ["Teensy 4.1", "Target finger positions"],
      ["Motor control", "PID corrections"],
      ["Tendons", "Coordinated grasp"],
    ],
    title: "Holding a suspended load",
    observation:
      "I tested the grip by lifting a weight on a strap. The fingers closed around the strap and held it under tension. I adjusted the motor response as each tendon took up slack.",
    limit:
      "The load test demonstrates one grasp. The strap and the shape of the contact surface affect the grip, so the test does not establish a maximum payload.",
    evidence: ["Load test photographs", "/CREATEInternship/#photos"],
  },
  AutonomousSBR: {
    diagram: "Vision-guided driving",
    stages: [
      ["Overhead camera", "ArUco detections"],
      ["Path tracking", "Waypoint and heading error"],
      ["Onboard control", "Balance and steering"],
      ["Drive wheels", "Differential motion"],
    ],
    title: "Navigation under two kinds of disturbance",
    observation:
      "The vision system estimates position from above while the onboard controller uses inertial and wheel feedback to balance. We tested guidance under changing light and balance under shifting loads in separate studies.",
    limit:
      "The magnetic guidance study used cascaded PID control. The vision and payload study used LQR for balance. The measurements describe different configurations.",
    evidence: ["Navigation demonstrations", "#project-details"],
  },
  MazeSolverBot: {
    diagram: "One measuring station",
    stages: [
      ["Wall and flag sensors", "Detect a marked stop"],
      ["FPGA controller", "Stop the wheels and lower the probe"],
      ["Soil probe and DHT11", "Sample soil and air"],
      ["UART over Bluetooth", "Log the station on the laptop"],
    ],
    title: "Five reports in one warehouse run",
    observation:
      "The Task 6 recording shows the first moisture reading at 0:50 and the fifth station at 3:47. At 3:59 the command centre displays all five reports.",
    limit:
      "The maze had nine possible sampling locations. This run covered the five assigned stops. The probe depended on the chassis stopping square to the wall.",
    evidence: ["Watch the Task 6 run", "#robot-run"],
  },
  BalancingBuilderBot: {
    diagram: "Onboard balance loop",
    stages: [
      ["IMU", "Body motion"],
      ["Arduino Nano", "Estimate tilt and compute correction"],
      ["L298N driver", "Control wheel motors"],
      ["Two wheels", "Move the base under the load"],
    ],
    title: "Balancing during manual manipulation",
    observation:
      "The final recording shows the robot negotiating a raised section at 0:52 and approaching the pickup zone at 1:44. The Arduino corrected the tilt while the operator steered and moved the gripper over Bluetooth.",
    limit:
      "The CoppeliaSim sequence demonstrates a simulated pick and place. In the physical run, the operator chose when to approach and grip the block.",
    evidence: ["Watch the physical run", "#robot-run"],
  },
  FastLFR: {
    diagram: "Steering on the STM32",
    stages: [
      ["Reflectance array", "16 sensor channels"],
      ["Line position", "Offset from the centre"],
      ["PID controller", "Steering correction"],
      ["Motor drive", "Left and right wheel speeds"],
    ],
    title: "Transferring the controller to a new track",
    observation:
      "On the practice course I tuned the steering through tight turns and long straights. On the competition layout the robot followed the line less consistently, even after adjustments at the venue.",
    limit:
      "The layouts differed in their dimensions. A useful follow-up would hold the gains and speed fixed and compare departures from the line on both courses.",
    evidence: ["Practice and competition tracks", "/achievements/technoxian/#gallery"],
  },
  DermaScan: {
    diagram: "On-device inference",
    stages: [
      ["Macro camera", "Close-up image"],
      ["Python interface", "Capture and prepare the image"],
      ["Raspberry Pi", "Run the quantised CNN"],
      ["Local display", "Predicted class and confidence"],
    ],
    title: "Running the complete pipeline offline",
    observation:
      "The first bench setup tested the display with an Arduino. On the Raspberry Pi prototype, we captured an image, ran the model and displayed a prediction without a network connection.",
    limit:
      "The exercise tested integration on a handheld device. The displayed confidence score is a model output and does not measure clinical accuracy.",
    evidence: ["Prototype photographs", "/achievements/medha-2024/#gallery"],
  },
} satisfies Record<keyof typeof projects, Experiment>;

export const projects = {
  OpenParametricHand: {
    title: "Open Parametric Hand",
    href: "/OpenParametricHand",
    dates: "Mar 2026 - Jul 2026",
    description:
      "Developed closed-loop control for a voice-controlled, tendon-driven prosthetic hand. The hardware build finished in July 2026. Our collaboration continues on the RoboSoft 2027 manuscript.",
    tags: ["C++", "PID Control", "Teensy 4.1", "Voice Recognition"],
    image: "/Photos/CREATE_Lab/OpenParametricHand.png",
  },
  AutonomousSBR: {
    title: "Autonomous Self-Balancing Robot",
    href: "/AutonomousSBR",
    dates: "May 2025 - Jul 2025",
    description:
      "Implemented vision-based and line-based navigation on a two-wheeled self-balancing robot using an MPU6050, motor encoders and LQR/PID control loops.",
    tags: ["Python", "C++", "OpenCV", "LQR & PID", "MPU6050"],
    image: "/Photos/eYantra/AutoSBR.png",
  },
  MazeSolverBot: {
    title: "Maze Solver Bot",
    href: "/MazeSolverBot",
    dates: "Aug 2025 - Mar 2026",
    description:
      "Developed an FPGA-based autonomous maze-solving robot using Verilog HDL for post-harvest agricultural optimization. Implemented full hardware pipeline for real-time navigation and microclimate monitoring.",
    tags: ["FPGA", "Verilog HDL", "Motor Control"],
    image: "/Photos/Projects/MazeSolver/MazeSolverBot.png",
  },
  BalancingBuilderBot: {
    title: "Balancing Builder Bot",
    href: "/BalancingBuilderBot",
    dates: "Aug 2024 - Mar 2025",
    description:
      "Developed a two-wheeled self-balancing robot integrating inverted-pendulum dynamics, IMU-based state estimation, and an autonomous pick-and-place mechanism themed for smart-city infrastructure.",
    tags: ["PID Control", "LQR Control", "IMU Sensor"],
    image: "/Photos/Projects/BalancingBuilder/BalancingBuilderBot.png",
  },
  FastLFR: {
    title: "Fast Line Follower",
    href: "/FastLFR",
    dates: "Aug 2025 - Sep 2025",
    description:
      "Built a high-speed STM32-based line-follower robot using Pololu QTRX-16MD sensors and encoder-equipped micro metal-gear motors for precise and responsive navigation.",
    tags: ["STM32", "PID", "Embedded C"],
    image: "/Photos/Projects/LineFollower/LineFollowerRobot.png",
  },
  DermaScan: {
    title: "Derma Scan",
    href: "/DermaScan",
    dates: "Sep 2024 - Oct 2024",
    description:
      "Designed and built a portable dermatological screening device using Raspberry Pi and a camera module. Deployed CNN-based image classification with optimized on-device inference.",
    tags: ["Raspberry Pi", "CNN", "Python"],
    image: "/Photos/Projects/DermaScan/DermaScan.png",
  },
} as const;

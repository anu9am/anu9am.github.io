export const projects = {
  OpenParametricHand: {
    repository: "https://github.com/anu9am/Open_Parametric_Hand",
    title: "Open Parametric Hand",
    href: "/OpenParametricHand/",
    dates: "Mar 2026 – Jul 2026",
    description:
      "Developed closed-loop control for a voice-controlled, tendon-driven prosthetic hand. The hardware build finished in July 2026. Our collaboration continues on the RoboSoft 2027 manuscript.",
    tags: ["C++", "PID Control", "Teensy 4.1", "Voice Recognition"],
    image: "/Photos/CREATE_Lab/OpenParametricHand.png",
  },
  AutonomousSBR: {
    repository: "https://github.com/anu9am/Autonomous_Self_Balancing_Bot",
    title: "Autonomous Self-Balancing Robot",
    href: "/AutonomousSBR/",
    dates: "May 2025 – Jul 2025",
    description:
      "Implemented vision-based and line-based navigation on a two-wheeled self-balancing robot using an MPU6050, motor encoders and LQR/PID control loops.",
    tags: ["Python", "C++", "OpenCV", "LQR & PID", "MPU6050"],
    image: "/Photos/eYantra/AutoSBR.png",
  },
  MazeSolverBot: {
    repository: "https://github.com/anu9am/MazeSolver_Bot",
    title: "Maze Solver Bot",
    href: "/MazeSolverBot/",
    dates: "Aug 2025 – Mar 2026",
    description:
      "Built an autonomous warehouse robot on a DE0-Nano FPGA. Verilog modules handle wall following, soil sampling and wireless reporting of temperature and humidity.",
    tags: ["FPGA", "Verilog HDL", "Motor Control"],
    image: "/Photos/Projects/MazeSolver/MazeSolverBot.png",
  },
  BalancingBuilderBot: {
    repository: "https://github.com/anu9am/Balancing_Builder_Bot",
    title: "Balancing Builder Bot",
    href: "/BalancingBuilderBot/",
    dates: "Aug 2024 – Mar 2025",
    description:
      "Built a two-wheeled robot that balances while a Bluetooth operator steers and moves blocks. The onboard controller uses inertial feedback to compensate as the arm extends.",
    tags: ["PID Control", "LQR Control", "IMU Sensor"],
    image: "/Photos/Projects/BalancingBuilder/BalancingBuilderBot.png",
  },
  FastLFR: {
    repository: "https://github.com/anu9am/Fast_Line_Follower",
    title: "Fast Line Follower",
    href: "/FastLFR/",
    dates: "Aug 2025 – Sep 2025",
    description:
      "Built a high-speed STM32-based line-follower robot using Pololu QTRX-16MD sensors and encoder-equipped micro metal-gear motors for precise and responsive navigation.",
    tags: ["STM32", "PID", "Embedded C"],
    image: "/Photos/Projects/LineFollower/LineFollowerRobot.png",
  },
  DermaScan: {
    repository: "https://github.com/anu9am/Derma_Scan",
    title: "Derma Scan",
    href: "/DermaScan/",
    dates: "Sep 2024 – Oct 2024",
    description:
      "Designed and built a portable dermatological screening device using Raspberry Pi and a camera module. Deployed CNN-based image classification with optimised on-device inference.",
    tags: ["Raspberry Pi", "CNN", "Python"],
    image: "/Photos/Projects/DermaScan/DermaScan.png",
  },
} as const;

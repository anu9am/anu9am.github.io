import { Icons } from "@/components/icons";
import { House, Library } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Golang } from "@/components/ui/svgs/golang";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Kubernetes } from "@/components/ui/svgs/kubernetes";
import { Astro } from "@/components/ui/svgs/astro";

export const DATA = {
  name: "Anupam Chatterjee", //[cite: 6]
  initials: "AC", //[cite: 6]
  url: "https://anu9am.github.io",
  location: "Uttar Pradesh, India", //[cite: 6]
  locationLink: "https://www.google.com/maps/place/Uttar+Pradesh",
  description:
    "Research Collaborator at EPFL's CREATE Lab. I write firmware and control loops for hardware that actually has to move.",
  summary:
    "I am an engineering student at Dr. A. P. J. Abdul Kalam Technical University specializing in robotics, embedded systems, and machine learning[cite: 6]. I collaborate with CREATE Lab at EPFL and have pursued research internships at IIT Madras and IIT Bombay, working on everything from smart actuator control systems to autonomous navigation and bioimpedance signal conditioning[cite: 6]. I also recently filed a patent for a Machine Learning-based skin condition detection system[cite: 6].",
  avatarUrl: "/me.png",
  ogImage: "/og_image.png",
  sections: {
    about: { order: 0, enabled: false, heading: "About" },
    work: { order: 1, enabled: true, heading: "Research & Work Experience", presentLabel: "Present" },
    publications: { order: 2, enabled: true, heading: "Research Publications" },
    projects: {
      order: 3, enabled: true,
      label: "My Projects",
      heading: "Featured Robotics & Edge AI Projects",
      text: "From self-balancing robots to FPGA-based maze solvers, here are some of the hardware and software systems I have built.",
    },
    hackathons: {
      order: 4, enabled: true,
      label: "Competitions",
      heading: "Hackathons & Achievements",
      text: "I actively compete in national and international engineering challenges, building rapid prototypes that solve real-world problems.",
    },
    leadership: { order: 5, enabled: true, heading: "Leadership & Mentorship" },
    education: { order: 6, enabled: true, heading: "Education" },
    skills: { order: 7, enabled: true, heading: "Skills" },
    photos: {
      order: 8, enabled: false,
      heading: "My Recent Travels",
    },
    contact: {
      order: 9, enabled: true,
      label: "Contact",
      heading: "Get in Touch",
      text: "Whether you have a question about my robotics projects, research, or just want to connect, feel free to send me an email!",
    },
  },
  photos: [],
  skills: [
    { name: "ROS 2", icon: "/Icons/ros.png" }, //[cite: 6]
    { name: "C / C++", icon: "/Icons/cpp.png" }, //[cite: 6]
    { name: "Python", icon: "/Icons/python.png" }, //[cite: 6]
    { name: "MATLAB", icon: "/Icons/matlab.png" }, //[cite: 6]
    { name: "Verilog HDL", icon: Nodejs }, //[cite: 6]
    { name: "TensorFlow", icon: NextjsIconDark }, //[cite: 6]
    { name: "PyTorch", icon: Golang }, //[cite: 6]
    { name: "OpenCV", icon: "/Icons/opencv.png" }, //[cite: 6]
    { name: "Git & GitHub", icon: Docker }, //[cite: 6]
    { name: "Embedded Systems", icon: Kubernetes }, //[cite: 6]
  ],
  navbar: [
    { href: "/", icon: House, label: "Home" },
  ],
  contact: {
    email: "anupam.2327ec1095@kiet.edu", //[cite: 6]
    tel: "+91 7366049437", //[cite: 6]
    social: {
      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/anu9am", //[cite: 6]
        icon: Icons.linkedin,
        navbar: true,
      },
      GitHub: {
        name: "GitHub",
        url: "https://github.com/anu9am", //[cite: 6]
        icon: Icons.github,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:anupam.2327ec1095@kiet.edu", //[cite: 6]
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "CREATE Lab",
      href: "/CREATEInternship",
      badges: ["Research Collaboration", "Remote"],
      location: "EPFL, Switzerland",
      title: "Research Collaborator",
      guide: "Prof. Josie Hughes", // Added new custom field
      logoUrl: "/Logos/EPFL.svg",
      start: "Mar 2026",
      end: null,
      description:
        "Working on control and actuation systems for the Open Parametric Hand (OPH) in prosthetic applications. Designing feedback loops for smart actuators, tuning control parameters for stable movements, and integrating actuator systems with overall hardware architecture.",
    },
    {
      company: "Advanced Cardiovascular Technology (ACT) Lab",
      href: "/HTICInternship",
      badges: ["Research Internship", "Onsite"],
      location: "IIT Madras, India",
      title: "Research Intern",
      guide: "Prof. Jayaraj Joseph", // Added new custom field
      logoUrl: "/Logos/IIT_Madras.svg",
      start: "Sep 2025",
      end: "Nov 2025",
      description:
        "Configured and characterized the MAX30009 Bioimpedance (BioZ) analog front-end. Tuned analog and digital signal-conditioning stages including high-pass/low-pass filters and baseline drift removal to improve signal integrity.",
    },
    {
      company: "e-Yantra Lab",
      href: "/eYantraInternship",
      badges: ["Research Internship", "Onsite"],
      location: "IIT Bombay, India",
      title: "Research Intern",
      guide: "Prof. Kavi Arya", // Added new custom field
      logoUrl: "/Logos/IIT_Bombay.svg",
      start: "May 2025",
      end: "Jul 2025",
      description:
        "Designed and implemented dual autonomous navigation systems for a two-wheeled self-balancing robot. Integrated PID control for path tracking and LQR control for balance using differential motor actuation.",
    },
  ],
  education: [
    {
      school: "Dr. A. P. J. Abdul Kalam Technical University",
      degree: "Bachelor of Technology",
      department: "Electronics and Communication Engineering",
      logoUrl: "/Logos/AKTU.svg", // Ensure you have an appropriate logo, or leave blank/remove this line
      start: "Oct 2023",
      end: "Jul 2027",
    },
  ],
  projects: [
    {
      title: "Open Parametric Hand",
      href: "/OpenParametricHand",
      dates: "Mar 2026 - Jul 2026",
      active: true,
      description:
        "Developed control and actuation systems for a bionic hand using biomimetic tendon-driven actuation. Designed smart feedback loops to improve dexterity and responsiveness across different grasping tasks.",
      technologies: ["C++", "PID Control", "Teensy 4.1", "Voice Recognition"],
      links: [],
      image: "/Photos/CREATE_Lab/OpenParametricHand.png", // Add your project image here
      video: "",
    },
    {
      title: "Autonomous Self Balancing Robot",
      href: "/AutonomousSBR",
      dates: "May 2025 - Jul 2025",
      active: true,
      description:
        "Designed and implemented dual autonomous navigation systems (Vision-based and Line-based) on a two-wheeled self-balancing robot utilizing MPU6050, motor encoders, and LQR/PID control loops.",
      technologies: ["Python", "C++", "OpenCV", "LQR & PID", "MPU6050"],
      links: [],
      image: "/Photos/eYantra/AutoSBR.png", // Add your project image here
      video: "",
    },
    {
      title: "Maze Solver Bot",
      href: "/MazeSolverBot",
      dates: "Aug 2025 - Mar 2026",
      active: true,
      description:
        "Developed an FPGA-based autonomous maze-solving robot using Verilog HDL for post-harvest agricultural optimization. Implemented full hardware pipeline for real-time navigation and microclimate monitoring.",
      technologies: ["FPGA", "Verilog HDL", "Motor Control"],
      links: [],
      image: "/Photos/Projects/MazeSolver/MazeSolverBot.png", // Add your project image here
      video: "",
    },
    {
      title: "Balancing Builder Bot",
      href: "/BalancingBuilderBot",
      dates: "Aug 2024 - Mar 2025",
      active: true,
      description:
        "Developed a two-wheeled self-balancing robot integrating inverted-pendulum dynamics, IMU-based state estimation, and an autonomous pick-and-place mechanism themed for smart-city infrastructure.",
      technologies: ["PID Control", "LQR Control", "IMU Sensor"],
      links: [],
      image: "/Photos/Projects/BalancingBuilder/BalancingBuilderBot.png", // Add your project image here
      video: "",
    },
    {
      title: "Fast Line Follower",
      href: "/FastLFR",
      dates: "Aug 2025 - Sep 2025",
      active: true,
      description:
        "Built a high-speed STM32-based line-follower robot using Pololu QTRX-16MD sensors and encoder-equipped micro metal-gear motors for precise and responsive navigation.",
      technologies: ["STM32", "PID", "Embedded C"],
      links: [],
      image: "/Photos/Projects/LineFollower/LineFollowerRobot.png", // Add your project image here
      video: "",
    },
    {
      title: "Derma Scan",
      href: "/DermaScan",
      dates: "Sep 2024 - Oct 2024",
      active: true,
      description:
        "Designed and built a portable dermatological screening device using Raspberry Pi and a camera module. Deployed CNN-based image classification with optimized on-device inference.",
      technologies: ["Raspberry Pi", "CNN", "Python"],
      links: [],
      image: "/Photos/Projects/DermaScan/DermaScan.png", // Add your project image here
      video: "",
    },
  ],
  hackathons: [
    {
      title: "e-Yantra Robotics Competition",
      dates: "2024-2025 and 2025-2026",
      location: "IIT Bombay",
      description: "Participated twice: In 2024-2025, built the Balancing Builder Bot and secured 4th place internationally. In 2025-2026, built the Maze Solver Bot and achieved a top 10 rank among over 680 teams.",
      image: "/Logos/eYantra.svg",
      win: "Multiple International & National Ranks",
      links: [],
    },
    {
      title: "QUEST 2025 Innovation Challenge",
      dates: "Sep 2025 - Nov 2025",
      location: "HMEL",
      description: "Proposed a systems-level concept integrating offshore renewables, desalination, and hydrogen production as Dynamic Floating Hydrogen Islands.",
      image: "/Logos/HMEL.svg",
      win: "2nd Position Nationally",
      links: [],
    },
    {
      title: "Technoxian World Robotics Championship",
      dates: "Aug 2025 - Sep 2025",
      location: "AICRA",
      description: "Competed in the high-speed autonomous navigation challenge by building and programming a custom STM32-based Fast Line Follower robot with yaw stabilization.",
      image: "/Logos/Technoxian.svg",
      win: "",
      links: [],
    },
    {
      title: "Medical Device Hackathon",
      dates: "Sep 2024 - Oct 2024",
      location: "BETIC Lab, IIT Bombay",
      description: "Designed and built the 'Derma Scan', a portable CNN-based dermatological screening device with optimized on-device inference.",
      image: "/Logos/BETIC.svg", // Kept BETIC logo since MEDHA was held there, update if you have a specific MEDHA logo
      win: "Best Prototype",
      links: [],
    },
  ],
  patent: [
    {
      title: "A Dual-Module System for Skin Condition Detection Using Machine Learning",
      status: "Published",
      applicationNumber: "202511061177",
      date: "Filed on Jun 2025",
      logoUrl: "/Logos/Patent.svg",
    }
  ],
  publications: [
    {
      category: "Accepted & Presented Conference Papers",
      items: [
        {
          title:
            "MagNav: A Dual-Core Magnetic Track Guidance Framework for Lighting-Invariant Navigation in Two-Wheeled Robots",
          conference:
            "2026 IEEE International Conference on Intelligent Signal Processing and Effective Communication Technologies (INSPECT)",
          authors: [
            { text: "A. Kumari, " },
            { text: "A. Chatterjee", bold: true },
            { text: ", & R. Srivastava" },
          ],
          preprint: "10.48550/arXiv.2609.36091",
          preprintUrl: "https://doi.org/10.48550/arXiv.2609.36091",
          logoUrl: "/Logos/INSPECT26.svg",
        },
        {
          title:
            "LQR-ArUco Fusion: Robust Hierarchical Control for Navigation and Asymmetric Manipulation in Two-Wheeled Robots",
          conference:
            "2026 IEEE International Conference on Computational Intelligence and Network Systems (CINS)",
          authors: [
            { text: "A. Chatterjee", bold: true },
            { text: " & A. Kumari" },
          ],
          preprint: "10.48550/arXiv.2609.35700",
          preprintUrl: "https://doi.org/10.48550/arXiv.2609.35700",
          logoUrl: "/Logos/CINS26.svg",
        },
      ],
    },
    {
      category: "Manuscripts Under Review",
      items: [
        {
          title:
            "Accessible Prosthetics: An Underactuated, Compliant Hand with Voice Control",
          conference:
            "Submitted to: 2027 IEEE International Conference on Soft Robotics (RoboSoft)",
          authors: [
            { text: "A. Chatterjee*", bold: true },
            { text: ", A. Kumari*, K. Gilday, & J. Hughes (*Equal contribution)" },
          ],
          logoUrl: "/Logos/RoboSoft27.svg",
        },
      ],
    },
  ],
  leadership: [
    {
      title: "Global Soft Robotics Day 2026 (IEEE RAS Technical Committee on Soft Robotics)",
      role: "Co-Organiser of India Hub",
      date: "20th November 2026",
      location: "Delhi-NCR, India",
      description:
        "Co-organised the India Hub, aligning with international hubs in Switzerland, Boston, Mexico, Australia, and Nigeria to direct speaker coordination, young researcher presentations, and national participant outreach for in-person technical events at KIET Deemed to be University.",
      logoUrl: "",
    },
  ],
} as const;

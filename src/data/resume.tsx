import { Icons } from "@/components/icons";
import { CircuitBoard, Cpu, House } from "lucide-react";

const email = "anupam.2327ec1095@kiet.edu";

export const DATA = {
  name: "Anupam Chatterjee",
  location: "Delhi-NCR, India",
  description:
    "Research Intern at EPFL's CREATE Lab. I write firmware and control loops for hardware that actually has to move.",
  summary:
    "I am an engineering student at Dr. A. P. J. Abdul Kalam Technical University specializing in robotics, embedded systems, and machine learning. I have pursued research internships at EPFL, IIT Madras, and IIT Bombay, working on everything from smart actuator control systems to autonomous navigation and bioimpedance signal conditioning. I also filed a patent application for a machine learning system that detects skin conditions.",
  cvUrl: "/Curriculum Vitae - Anupam Chatterjee.pdf",
  avatarUrl: "/me.png",
  ogImage: "/og_image.png",
  sections: {
    about: { order: 0, enabled: false, heading: "About" },
    work: { order: 1, enabled: true, heading: "Research & Work Experience" },
    publications: { order: 2, enabled: true, heading: "Research Publications" },
    projects: {
      order: 3,
      enabled: true,
      label: "My Projects",
      heading: "Featured Robotics & Edge AI Projects",
      text: "From self-balancing robots to FPGA-based maze solvers, here are some of the hardware and software systems I have built.",
    },
    hackathons: {
      order: 4,
      enabled: true,
      label: "Competitions",
      heading: "Hackathons & Achievements",
      text: "I actively compete in national and international engineering challenges, building rapid prototypes that solve real-world problems.",
    },
    patent: { order: 5, enabled: true, heading: "Patent & Intellectual Property" },
    leadership: { order: 6, enabled: true, heading: "Leadership & Mentorship" },
    education: { order: 7, enabled: true, heading: "Education" },
    skills: { order: 8, enabled: true, heading: "Skills" },
    contact: {
      order: 9,
      enabled: true,
      label: "Contact",
      heading: "Get in Touch",
    },
  },
  skills: [
    { name: "ROS 2", icon: "/Icons/ros.png" },
    { name: "C / C++", icon: "/Icons/cpp.png" },
    { name: "Python", icon: "/Icons/python.png" },
    { name: "MATLAB", icon: "/Icons/matlab.png" },
    { name: "Verilog HDL", icon: Cpu },
    { name: "TensorFlow", icon: "/Icons/tensorflow.svg" },
    { name: "PyTorch", icon: "/Icons/pytorch.svg" },
    { name: "OpenCV", icon: "/Icons/opencv.png" },
    { name: "Git & GitHub", icon: Icons.github },
    { name: "Embedded Systems", icon: CircuitBoard },
  ],
  navbar: [{ href: "/", icon: House, label: "Home" }],
  contact: {
    email,
    tel: "+91-7366049437",
    social: {
      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/anu9am",
        icon: Icons.linkedin,
        navbar: true,
      },
      GitHub: {
        name: "GitHub",
        url: "https://github.com/anu9am",
        icon: Icons.github,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: `mailto:${email}`,
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  education: [
    {
      school: "Dr. A. P. J. Abdul Kalam Technical University",
      degree: "Bachelor of Technology",
      department: "Electronics and Communication Engineering",
      logoUrl: "/Logos/AKTU.svg",
      start: "Oct 2023",
      end: "Aug 2027",
    },
  ],
  hackathons: [
    {
      title: "e-Yantra Robotics Competition",
      dates: "2024-2025 and 2025-2026",
      location: "IIT Bombay",
      description:
        "Participated twice: In 2024-2025, built the Balancing Builder Bot and secured 4th place internationally. In 2025-2026, built the Maze Solver Bot and achieved a top 10 rank among over 680 teams.",
      image: "/Logos/eYantra.svg",
      win: "Multiple International & National Ranks",
    },
    {
      title: "QUEST 2025 Innovation Challenge",
      dates: "Sep 2025 - Nov 2025",
      location: "HMEL",
      description:
        "Proposed a systems-level concept integrating offshore renewables, desalination, and hydrogen production as Dynamic Floating Hydrogen Islands.",
      image: "/Logos/HMEL.svg",
      win: "2nd Position Nationally",
    },
    {
      title: "Technoxian World Robotics Championship",
      dates: "Aug 2025 - Sep 2025",
      location: "AICRA",
      description:
        "Competed in the high-speed autonomous navigation challenge by building and programming a custom STM32-based Fast Line Follower robot with yaw stabilization.",
      image: "/Logos/Technoxian.svg",
      win: "",
    },
    {
      title: "Medical Device Hackathon",
      dates: "Sep 2024 - Oct 2024",
      location: "BETIC Lab, IIT Bombay",
      description:
        "Designed and built the 'Derma Scan', a portable CNN-based dermatological screening device with optimized on-device inference.",
      image: "/Logos/BETIC.svg",
      win: "Best Prototype",
    },
  ],
  patent: [
    {
      title: "A Dual-Module System for Skin Condition Detection Using Machine Learning",
      status: "Published",
      applicationNumber: "202511061177",
      date: "Filed in Jun 2025",
      logoUrl: "/Logos/Patent.svg",
    },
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
          authors: [{ text: "A. Chatterjee", bold: true }, { text: " & A. Kumari" }],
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
          title: "Accessible Prosthetics: An Underactuated, Compliant Hand with Voice Control",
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
      role: "Co-Lead, India Hub",
      date: "20th November 2026",
      location: "Delhi-NCR, India",
      description:
        "Co-led the India Hub at KIET Deemed to be University. I coordinated speakers, presentations by early-career researchers and national outreach with hubs in Switzerland, the USA, Mexico, Australia and Nigeria.",
      logoUrl: "",
    },
  ],
} as const;

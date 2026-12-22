import { Icons } from "@/components/icons";
import { CircuitBoard } from "lucide-react";

const email = "anupam.2327ec1095@kiet.edu";

export const DATA = {
  name: "Anupam Chatterjee",
  location: "Delhi-NCR, India",
  description:
    "I’m a Research Intern at EPFL’s CREATE Lab. I design feedback controllers for robots, from two-wheeled balancing platforms to a voice-controlled prosthetic hand.",
  summary:
    "I am an engineering student at Dr. A. P. J. Abdul Kalam Technical University specializing in robotics, embedded systems, and machine learning. I have pursued research internships at EPFL, IIT Madras, and IIT Bombay, working on everything from smart actuator control systems to autonomous navigation and bioimpedance signal conditioning. I also filed a patent application for a machine learning system that detects skin conditions.",
  academicProfiles: [
    { name: "ORCID", url: "https://orcid.org/0009-0005-5764-0505", icon: Icons.orcid },
    {
      name: "Google Scholar",
      url: "https://scholar.google.com/citations?user=7ejnUhoAAAAJ&hl=en",
      icon: Icons.scholar,
    },
  ],
  researchInterests: [
    "Optimal and nonlinear control",
    "State estimation and sensor fusion",
    "Compliant robotics",
    "Human–robot interaction",
  ],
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
      heading: "Featured Robotics & Edge AI Projects",
      text: "From self-balancing robots to FPGA-based maze solvers, here are some of the hardware and software systems I have built.",
    },
    hackathons: {
      order: 4,
      enabled: true,
      heading: "Hackathons & Achievements",
      text: "I’ve competed in robotics, renewable energy and medical device challenges.",
    },
    patent: { order: 5, enabled: true, heading: "Patent & Intellectual Property" },
    leadership: { order: 6, enabled: true, heading: "Leadership & Mentorship" },
    education: { order: 7, enabled: true, heading: "Education" },
    skills: { order: 8, enabled: true, heading: "Skills" },
    contact: {
      enabled: true,
      heading: "Get in Touch",
    },
  },
  skills: [
    { name: "ROS 2", icon: "/Icons/ros.svg" },
    { name: "C / C++", icon: "/Icons/cplusplus.svg" },
    { name: "Python", icon: "/Icons/python.svg" },
    { name: "MATLAB", icon: "/Icons/matlab.svg" },
    { name: "Verilog HDL", icon: "/Icons/verilog.svg" },
    { name: "PyTorch", icon: "/Icons/pytorch.svg" },
    { name: "OpenCV", icon: "/Icons/opencv.svg" },
    { name: "Git & GitHub", icon: Icons.github },
    { name: "Embedded Systems", icon: CircuitBoard },
    { name: "Autodesk Fusion", icon: "/Icons/fusion.svg" },
    { name: "LaTeX", icon: "/Icons/latex.svg" },
    { name: "Adobe Photoshop", icon: "/Icons/adobe-photoshop.svg" },
    { name: "Adobe Illustrator", icon: "/Icons/adobe-illustrator.svg" },
    { name: "Adobe Premiere Pro", icon: "/Icons/adobe-premiere.svg" },
    { name: "CorelDRAW", icon: "/Icons/coreldraw.svg" },
  ],
  contact: {
    email,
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
      college: "KIET Group of Institutions",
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
        "Our Balancing Builder Bot placed fourth among 1,008 teams in 2024–25. Our FPGA-based Maze Solver Bot finished in the top 10 among more than 680 teams in 2025–26.",
      image: "/Logos/eYantra.svg",
      win: "4th internationally · Top 10",
    },
    {
      title: "QUEST 2025 Innovation Challenge",
      dates: "Sep 2025 - Nov 2025",
      location: "HMEL",
      description:
        "I proposed Dynamic Floating Hydrogen Islands, an offshore system that uses marine renewable energy to desalinate water and produce green hydrogen.",
      image: "/Logos/HMEL.svg",
      win: "2nd nationally · ₹1,00,000 prize",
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
      win: "Best Prototype · MEDIC selection",
    },
  ],
  patent: [
    {
      title: "A Dual-Module System for Skin Condition Detection Using Machine Learning",
      status: "Published application",
      searchUrl:
        "https://iprsearch.ipindia.gov.in/PublicSearch/PublicationSearch/ApplicationStatus",
      applicationNumber: "202511061177",
      date: "Filed in Jun 2025",
      logoUrl: "/Logos/Patent.svg",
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
      logoUrl: "/Logos/IEEE.svg",
    },
    {
      title: "e-Yantra Mentorship",
      role: "Mentor",
      date: "eYRC 2025–26",
      location: "KIET Group of Institutions",
      description:
        "I organised several sessions at KIET for junior students and robotics enthusiasts interested in the e-Yantra Robotics Competition (eYRC). Drawing on our two entries, I walked them through the steps from simulation to a working robot. Both teams we mentored in 2025–26 shared their experiences. One placed second in the final, and the other finished in the top 10.",
      logoUrl: "/Logos/eYantra.svg",
    },
  ],
} as const;

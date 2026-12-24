import { projects } from "./projects";

export const internships = {
  CREATEInternship: {
    description:
      "I built the tendon control system for a voice-controlled prosthetic hand. We finished the hardware in July 2026 and continue to collaborate on the RoboSoft 2027 manuscript.",
    company: "CREATE Lab",
    labUrl: "https://www.epfl.ch/labs/create/",
    mode: "Remote",
    repository: projects.OpenParametricHand.repository,
    outcome:
      "I integrated the speech interface with the controller for all five motors and tuned the response as tendon slack changed. After the hardware build ended in July 2026, I continued working with the EPFL team on the RoboSoft 2027 submission.",
    evidence: {
      label: "Grasp and load tests",
      href: projects.OpenParametricHand.href + "#experiments",
    },
    href: "/CREATEInternship/",
    location: "EPFL, Switzerland",
    title: "Research Intern",
    supervisor: "Prof. Josie Hughes",
    logoUrl: "/Logos/EPFL.svg",
    start: "Mar 2026",
    end: null,
    country: "CH",
  },
  HTICInternship: {
    description:
      "I tuned the MAX30009 sensor and filtered bioimpedance signals to isolate changes caused by the heartbeat.",
    company: "ACT Lab",
    labUrl: "https://sites.google.com/ee.iitm.ac.in/actlab/home",
    mode: "On site",
    repository: "https://github.com/anu9am/MAX30009_BioZ_Characterization",
    outcome:
      "I configured the excitation current and sampling rate on the MAX30009, then adjusted the gain and filters. I compared recordings across electrode positions to distinguish changes in the setup from beat-to-beat variation.",
    evidence: { label: "Measurement setup", href: "#project" },
    fullName: "Advanced Cardiovascular Technologies (ACT) Lab",
    href: "/HTICInternship/",
    location: "IIT Madras, India",
    title: "Research Intern",
    supervisor: "Prof. Jayaraj Joseph",
    logoUrl: "/Logos/IIT_Madras.svg",
    start: "Sep 2025",
    end: "Nov 2025",
    country: "IN",
  },
  eYantraInternship: {
    description:
      "I developed vision-based and line-based navigation for a two-wheeled robot, using LQR to keep it upright and PID to follow the track.",
    company: "e-Yantra Lab",
    labUrl: "https://e-yantra.org/",
    mode: "On site",
    repository: projects.AutonomousSBR.repository,
    outcome:
      "I calibrated the camera for waypoint navigation and tested how optical and magnetic sensors behaved under changes in lighting. Our later experiments examined illumination and payload disturbances separately.",
    evidence: {
      label: "Navigation experiments",
      href: projects.AutonomousSBR.href + "#experiments",
    },
    href: "/eYantraInternship/",
    location: "IIT Bombay, India",
    title: "Research Intern",
    supervisor: "Prof. Kavi Arya",
    logoUrl: "/Logos/IIT_Bombay.svg",
    start: "May 2025",
    end: "Jul 2025",
    country: "IN",
  },
} as const;

export type Internship = (typeof internships)[keyof typeof internships];

export function internshipDates(work: Internship) {
  return `${work.start} – ${work.end ?? "Present"}`;
}

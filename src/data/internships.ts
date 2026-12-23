export const internships = {
  CREATEInternship: {
    description:
      "I built the tendon control system for a voice-controlled prosthetic hand. We finished the hardware in July 2026 and continue to collaborate on the RoboSoft 2027 manuscript.",
    company: "CREATE Lab",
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
  return `${work.start} - ${work.end ?? "Present"}`;
}

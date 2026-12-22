export const internships = {
  CREATEInternship: {
    description:
      "I developed the control and actuation system for the Open Parametric Hand. The hardware build concluded in July 2026, and our collaboration continues on the RoboSoft 2027 manuscript.",
    company: "CREATE Lab",
    href: "/CREATEInternship",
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
      "Configured and characterized the MAX30009 Bioimpedance (BioZ) analog front-end. Tuned analog and digital signal-conditioning stages including high-pass/low-pass filters and baseline drift removal to improve signal integrity.",
    company: "ACT Lab",
    href: "/HTICInternship",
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
      "Developed vision-based and line-based navigation for a two-wheeled self-balancing robot. Integrated PID control for path tracking and LQR control for balance using differential motor actuation.",
    company: "e-Yantra Lab",
    href: "/eYantraInternship",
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

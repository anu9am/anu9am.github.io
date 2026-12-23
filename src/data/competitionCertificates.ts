import type { projects } from "@/data/projects";

export const competitionCertificates = {
  BalancingBuilderBot: {
    layout: "compact",
    pages: [
      {
        src: "/Photos/Projects/BalancingBuilder/eYRC24_Certificate_1.png",
        width: 2480,
        height: 3508,
        alt: "e-Yantra 2024–25 certificate for Anupam Chatterjee",
      },
      {
        src: "/Photos/Projects/BalancingBuilder/eYRC24_Certificate_2.png",
        width: 2480,
        height: 3508,
        alt: "Theme description and certificate level",
      },
    ],
  },
  MazeSolverBot: {
    layout: "compact",
    pages: [
      {
        src: "/Photos/Projects/MazeSolver/eYRC25_Certificate_1.png",
        width: 2480,
        height: 3508,
        alt: "e-Yantra 2025–26 certificate for Anupam Chatterjee",
      },
      {
        src: "/Photos/Projects/MazeSolver/eYRC25_Certificate_2.png",
        width: 2480,
        height: 3508,
        alt: "Theme description and certificate level",
      },
    ],
  },
  FastLFR: {
    layout: "wide",
    pages: [
      {
        src: "/Photos/Projects/LineFollower/Certificate_Technoxian.png",
        width: 3508,
        height: 2480,
        alt: "TechnoXian certificate",
      },
    ],
  },
  DermaScan: {
    layout: "full",
    pages: [
      {
        src: "/Photos/Projects/DermaScan/MEDHA_Certificate1.png",
        width: 3508,
        height: 2480,
        alt: "MEDHA Certificate Page 1",
      },
      {
        src: "/Photos/Projects/DermaScan/MEDHA_Certificate2.png",
        width: 3508,
        height: 2480,
        alt: "MEDHA Certificate Page 2",
      },
    ],
  },
} as const;

export type CompetitionProject = keyof typeof competitionCertificates & keyof typeof projects;

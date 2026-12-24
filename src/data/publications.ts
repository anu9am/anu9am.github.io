import { projects } from "./projects";

interface Paper {
  id: string;
  title: string;
  conference: string;
  venue: string;
  contribution: string;
  projectAnchor: string;
  year: number;
  authors: string[];
  equalContributors?: string[];
  logoUrl: string;
  relatedProject: keyof typeof projects;
}

export interface Preprint extends Paper {
  status: "Accepted and presented";
  arxiv: string;
}

interface Submission extends Paper {
  status: "Under review";
  arxiv?: never;
}

export type Publication = Preprint | Submission;

export const preprints: Preprint[] = [
  {
    id: "magnav",
    venue: "INSPECT",
    status: "Accepted and presented",
    contribution:
      "We compared optical and magnetic guidance on the same track layout. Under a spotlight above 10,000 lux, the magnetic system completed the course while the optical system lost the line.",
    projectAnchor: "magnav-tests",
    title:
      "MagNav: A Dual-Core Magnetic Track Guidance Framework for Lighting-Invariant Navigation in Two-Wheeled Robots",
    conference:
      "IEEE International Conference on Intelligent Signal Processing and Effective Communication Technologies",
    authors: ["A. Kumari", "A. Chatterjee", "R. Srivastava"],
    arxiv: "2609.36091",
    year: 2026,
    logoUrl: "/Logos/INSPECT26.svg",
    relatedProject: "AutonomousSBR",
  },
  {
    id: "lqr-aruco",
    venue: "CINS",
    status: "Accepted and presented",
    contribution:
      "We combined overhead ArUco tracking with onboard balance control to study how a side-mounted arm affects stability over bumps and a pivoting ramp.",
    projectAnchor: "lqr-aruco-tests",
    title:
      "LQR-ArUco Fusion: Robust Hierarchical Control for Navigation and Asymmetric Manipulation in Two-Wheeled Robots",
    conference: "IEEE International Conference on Computational Intelligence and Network Systems",
    authors: ["A. Chatterjee", "A. Kumari"],
    arxiv: "2609.35700",
    year: 2026,
    logoUrl: "/Logos/CINS26.svg",
    relatedProject: "AutonomousSBR",
  },
];

const underReview: Submission[] = [
  {
    id: "accessible-prosthetics",
    venue: "RoboSoft",
    status: "Under review",
    contribution:
      "We integrated speech recognition and closed-loop tendon control into a compliant prosthetic hand so a single spoken command can coordinate several fingers.",
    projectAnchor: "experiments",
    title: "Accessible Prosthetics: An Underactuated, Compliant Hand with Voice Control",
    conference: "IEEE International Conference on Soft Robotics",
    year: 2027,
    authors: ["A. Chatterjee", "A. Kumari", "K. Gilday", "J. Hughes"],
    equalContributors: ["A. Chatterjee", "A. Kumari"],
    logoUrl: "/Logos/RoboSoft27.svg",
    relatedProject: "OpenParametricHand",
  },
];

export const publicationGroups = [
  { category: "Conference papers", items: preprints },
  { category: "Submitted manuscripts", items: underReview },
];

export function preprintDoi(paper: Preprint) {
  return `10.48550/arXiv.${paper.arxiv}`;
}

// These identifiers refer to the arXiv versions, not conference proceedings.
export function formatBibTeX(paper: Preprint) {
  return `@misc{${paper.id}${paper.year},
  title = {{${paper.title}}},
  author = {${paper.authors.join(" and ")}},
  year = {${paper.year}},
  archivePrefix = {arXiv},
  eprint = {${paper.arxiv}},
  url = {https://arxiv.org/abs/${paper.arxiv}},
  doi = {${preprintDoi(paper)}}
}
`;
}

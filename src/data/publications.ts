import { projects } from "./projects";

export interface Publication {
  id: string;
  title: string;
  conference: string;
  year: number;
  authors: string[];
  equalContributors?: string[];
  logoUrl: string;
  relatedProject: keyof typeof projects;
}

export interface Preprint extends Publication {
  arxiv: string;
}

export const preprints: Preprint[] = [
  {
    id: "magnav",
    title:
      "MagNav: A Dual-Core Magnetic Track Guidance Framework for Lighting-Invariant Navigation in Two-Wheeled Robots",
    conference:
      "IEEE International Conference on Intelligent Signal Processing and Effective Communication Technologies (INSPECT)",
    authors: ["A. Kumari", "A. Chatterjee", "R. Srivastava"],
    arxiv: "2609.36091",
    year: 2026,
    logoUrl: "/Logos/INSPECT26.svg",
    relatedProject: "AutonomousSBR",
  },
  {
    id: "lqr-aruco",
    title:
      "LQR-ArUco Fusion: Robust Hierarchical Control for Navigation and Asymmetric Manipulation in Two-Wheeled Robots",
    conference:
      "IEEE International Conference on Computational Intelligence and Network Systems (CINS)",
    authors: ["A. Chatterjee", "A. Kumari"],
    arxiv: "2609.35700",
    year: 2026,
    logoUrl: "/Logos/CINS26.svg",
    relatedProject: "AutonomousSBR",
  },
];

const underReview: Publication[] = [
  {
    id: "accessible-prosthetics",
    title: "Accessible Prosthetics: An Underactuated, Compliant Hand with Voice Control",
    conference: "Submitted to the IEEE International Conference on Soft Robotics (RoboSoft)",
    year: 2027,
    authors: ["A. Chatterjee", "A. Kumari", "K. Gilday", "J. Hughes"],
    equalContributors: ["A. Chatterjee", "A. Kumari"],
    logoUrl: "/Logos/RoboSoft27.svg",
    relatedProject: "OpenParametricHand",
  },
];

export const publicationGroups = [
  { category: "Accepted & Presented Conference Papers", items: preprints },
  { category: "Manuscripts Under Review", items: underReview },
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
  doi = {${preprintDoi(paper)}}
}
`;
}

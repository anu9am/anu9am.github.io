import type { CompetitionProject } from "@/data/competitionCertificates";
import { projects } from "@/data/projects";

interface Overview {
  title: string;
  menuTitle: string;
  dates: string;
  location: string;
  description: string;
  image: string;
  win?: string;
}

interface Photo {
  src: string;
  alt: string;
  aspect?: "portrait" | "square";
  contain?: boolean;
}

export interface Achievement extends Overview {
  project?: CompetitionProject;
  certificate?: Photo & { width: number; height: number };
  stories: { heading: string; text: string }[];
  photos: [Photo, ...Photo[]];
}

export const eYantra = {
  title: "e-Yantra Robotics Competition",
  menuTitle: "e-Yantra Robotics Competition",
  dates: "2024–25 and 2025–26",
  location: "IIT Bombay",
  description:
    "Our Balancing Builder Bot placed fourth among 1,008 teams in 2024–25. Our FPGA-based Maze Solver Bot finished in the top 10 among 682 teams in 2025–26.",
  image: "/Logos/eYantra.svg",
  win: "4th internationally · Top 10",
};

export const seasons = {
  "2024-25": {
    ...eYantra,
    title: projects.BalancingBuilderBot.title,
    menuTitle: "e-Yantra 2024–25",
    dates: projects.BalancingBuilderBot.dates,
    win: "4th of 1,008 teams",
    description:
      "A two-wheeled robot that had to stay upright while lifting, carrying and placing construction blocks.",
    project: "BalancingBuilderBot",
    arena: {
      src: "/Photos/Competitions/Builder-Arena.png",
      alt: "Example city map with start points S1 and S2, pickup zones, six delivery zones and a ramp",
      caption:
        "Sample run configuration from the Balancing Builder rulebook, e-Yantra, IIT Bombay.",
    },
    official: { label: "Official finalist list", href: "https://eyrc24.e-yantra.org/finale#bb" },
    theme: { label: "Theme film", href: "https://youtu.be/KNQ8Og9buvI" },
    facts: [
      ["Arena", "8 × 8 ft"],
      ["Run limit", "10 minutes"],
      ["Control", "Bluetooth operator"],
    ],
    brief:
      "On a miniature city map, one driver had to steer the robot to a pickup zone, lift a 5 cm foam cube and deliver it to the assigned construction site. Only the wheels could touch the road, even as the arm reached down.",
    rules:
      "A valid run required at least one correct pickup and delivery. Teams could earn extra points by crossing obstacles or a ramp, but dropping a block or leaving the road cost points. The better of two runs counted.",
    stories: [
      {
        heading: "Qualifying in simulation",
        text: "Arpita Kumari and I entered as team BB #2976 from KIET. We first had to keep a virtual robot upright, then drive it through checkpoints and move a block with the arm in CoppeliaSim.",
      },
      {
        heading: "Delivering on the track",
        text: "The hardware round combined driving and manipulation. In Task 5 the brief paired block B12 with delivery zone D3 and B5 with D1. We had to plan the route, make both deliveries and return to a start point.",
      },
      {
        heading: "The IIT Bombay final",
        text: "Five teams reached the Balancing Builder final on 28–29 March 2025. We demonstrated the robot on the competition track and explained our design to the judges. We placed fourth and received a Level 1 Certificate of Merit.",
      },
    ],
    photos: [
      {
        src: "/Photos/Competitions/Builder-Run.jpg",
        alt: "The Balancing Builder arena during our final run at IIT Bombay",
      },
      {
        src: "/Photos/Competitions/Builder-Viva.jpg",
        alt: "Discussing the robot with the judges at the final",
      },
      {
        src: "/Photos/Competitions/Builder-Finalists.jpg",
        alt: "The five Balancing Builder finalist teams",
      },
      {
        src: "/Photos/Competitions/eYantra-Finale.png",
        alt: "Receiving our certificates on stage at the grand finale",
      },
    ],
  },
  "2025-26": {
    ...eYantra,
    title: projects.MazeSolverBot.title,
    menuTitle: "e-Yantra 2025–26",
    dates: projects.MazeSolverBot.dates,
    win: "Top 10 of 682 teams",
    description:
      "An FPGA-controlled robot that navigated a warehouse maze and collected environmental readings at marked stops.",
    project: "MazeSolverBot",
    thumbnail: "/Photos/Competitions/Maze-Anupam.png",
    arena: {
      src: "/Photos/Competitions/Maze-Arena.png",
      alt: "Warehouse maze showing the entry and exit and nine numbered measuring positions at dead ends",
      caption: "Measuring point layout from the MazeSolver Bot rulebook, e-Yantra, IIT Bombay.",
    },
    official: {
      label: "Official competition themes",
      href: "https://eyrc25.e-yantra.org/eyrc-themes",
    },
    theme: { label: "2025–26 season", href: "https://eyrc25.e-yantra.org/" },
    facts: [
      ["Arena", "2.3 × 2.3 m"],
      ["Run limit", "7 minutes"],
      ["Control", "Autonomous FPGA"],
    ],
    brief:
      "The maze represented a warehouse for harvested produce. A laptop sent the number of stations to visit. The robot had to find the flags at dead ends, check the soil at each one, report the local temperature and humidity, then find the exit.",
    rules:
      "The course had nine possible measuring points. The active locations depended on the configuration, so teams had to detect them during the run. The clock stopped when the robot exited and sent its end message.",
    stories: [
      {
        heading: "Qualifying with digital logic",
        text: "Arpita Kumari and I started with simulation tasks in Verilog. The tests covered motor control, ultrasonic ranging, sensor timing and serial communication. Qualifying for the next stage gave us a DE0-Nano FPGA kit.",
      },
      {
        heading: "Building the test arena",
        text: "We printed the floor plan and built 10 cm walls around 25 cm corridors. We tested wall following and flag detection first, then added containers of moist and dry soil for the sensing trials.",
      },
      {
        heading: "The integrated run",
        text: "Task 6 brought navigation, sampling and reporting together. Our recording shows five stations reporting to the laptop. We completed all assigned tasks, received a Level 2 Certificate of Completion and finished in the top 10 of 682 teams.",
      },
    ],
    photos: [
      {
        src: "/Photos/Competitions/Maze-Testing.jpg",
        aspect: "square",
        alt: "Arpita testing the robot in our warehouse maze",
      },
      {
        src: "/Photos/Projects/MazeSolver/DE0NanoFPGA.png",
        aspect: "square",
        alt: "The DE0-Nano kit for the hardware round",
      },
      {
        src: "/Photos/Competitions/Maze-Workbench.jpg",
        alt: "Assembling the Maze Solver Bot at the workbench",
      },
      {
        src: "/Photos/Projects/MazeSolver/PhysicalRobot.jpg",
        alt: "The completed robot with its onboard sensors",
      },
    ],
  },
} satisfies Record<string, Season>;

interface Season extends Achievement {
  thumbnail?: string;
  project: CompetitionProject;
  arena: Photo & { caption: string };
  official: { label: string; href: string };
  theme: { label: string; href: string };
  facts: [string, string][];
  brief: string;
  rules: string;
}

export function seasonThumbnail(season: Season) {
  return season.thumbnail ?? season.photos[0].src;
}

export type SeasonId = keyof typeof seasons;

export const achievementDetails: Record<string, Achievement> = {
  "quest-2025": {
    title: "QUEST 2025 Innovation Challenge",
    menuTitle: "HMEL QUEST 2025",
    dates: "Sep 2025 - Nov 2025",
    location: "HMEL",
    description:
      "We proposed Dynamic Floating Hydrogen Islands, an offshore system that uses renewable energy to desalinate seawater and produce green hydrogen.",
    image: "/Logos/HMEL.svg",
    win: "2nd nationally · ₹1,00,000 prize",
    certificate: {
      src: "/Photos/Competitions/QUEST-Certificate.jpg",
      width: 1280,
      height: 911,
      alt: "HMEL QUEST 2025 second prize for Dynamic Floating Hydrogen Islands, awarded to Anupam Chatterjee and Arpita Kumari on 3 November 2025",
    },
    stories: [
      {
        heading: "Dynamic Floating Hydrogen Islands",
        text: "Could we produce green hydrogen without using scarce coastal land or local freshwater? Arpita Kumari and I entered the Hydrogen Technology track with a proposal for offshore platforms. Solar panels and wind turbines would power desalination and electrolysis on board.",
      },
      {
        heading: "Presenting to HMEL’s R&D team",
        text: "Our written proposal earned us a place in the online final. We presented how the platform would respond to changing wind and sunlight, how six thrusters would hold it in position and how we would store the hydrogen for transfer to shore.",
      },
      {
        heading: "Second prize in Bathinda",
        text: "Our proposal won second prize nationally and ₹1,00,000. On 3 November 2025, we joined the other winning teams at the Guru Gobind Singh Refinery in Bathinda, Punjab, for the award ceremony, a refinery tour and discussions with HMEL engineers.",
      },
    ],
    photos: [
      {
        src: "/Photos/Competitions/QUEST-Award.jpg",
        alt: "Receiving second prize for Dynamic Floating Hydrogen Islands",
      },
      { src: "/Photos/Competitions/QUEST-Team.jpg", alt: "Arpita and me after the award ceremony" },
      {
        src: "/Photos/Competitions/QUEST-Refinery.jpg",
        alt: "A view of the refinery during the tour in Bathinda",
      },
      {
        src: "/Photos/Competitions/QUEST-Winners.jpg",
        alt: "The winning teams with our hosts at HMEL",
      },
    ],
  },
  technoxian: {
    title: "TechnoXian World Robotics Championship",
    menuTitle: "TechnoXian WRC 9.0",
    dates: projects.FastLFR.dates,
    location: "AICRA",
    description:
      "I built and programmed an STM32-based robot for the Fastest Line Follower challenge at TechnoXian.",
    image: "/Logos/Technoxian.svg",
    project: "FastLFR",
    stories: [
      {
        heading: "Fastest Line Follower",
        text: "At the ninth World Robotics Championship, our robot had to follow a winding line on its own. At racing speed, even a brief delay between detecting a bend and steering can take the robot off the line.",
      },
      {
        heading: "Tuning on a homemade track",
        text: "I used an STM32 to read a 16-channel Pololu reflectance sensor and estimate the robot’s position relative to the line. A PID controller adjusted the wheel speeds to steer, with feedback from motor encoders. We tuned the response on tight turns and long straights at home.",
      },
      {
        heading: "What changed on race day",
        text: "The competition track had different dimensions from our practice layout. We adjusted the sensors and controller at the venue, but the robot tracked less reliably during the run. The run showed why it matters to test one set of gains across several layouts.",
      },
    ],
    photos: [
      {
        contain: true,
        src: "/Photos/Competitions/Technoxian-Robot.png",
        alt: "CAD model showing the sensor bar ahead of the drive wheels",
      },
      {
        src: "/Photos/Competitions/Technoxian-Venue.jpg",
        alt: "Competition arenas inside the TechnoXian venue",
      },
      {
        src: "/Photos/Competitions/Technoxian-Practice.jpg",
        alt: "Our homemade practice track",
        aspect: "portrait",
      },
      {
        src: "/Photos/Competitions/Technoxian-Track.jpg",
        alt: "The Fastest Line Follower course at the championship",
        aspect: "portrait",
      },
    ],
  },
  "medha-2024": {
    title: "Medical Device Hackathon",
    menuTitle: "MEDHA 2024",
    dates: projects.DermaScan.dates,
    location: "BETIC Lab, IIT Bombay",
    description:
      "Our team developed Derma Scan, a portable prototype that runs a neural network on the device to classify images of skin conditions.",
    image: "/Logos/BETIC.svg",
    win: "Best Prototype · MEDIC selection",
    project: "DermaScan",
    photos: [
      {
        src: "/Photos/Competitions/DermaScan-Circuit.jpg",
        alt: "Derma Scan bench prototype with a camera module, Arduino and LCD",
      },
      {
        contain: true,
        src: "/Photos/Competitions/DermaScan-Prototype.jpg",
        alt: "Handheld Derma Scan proof of concept with a built-in display",
      },
    ],
    stories: [
      {
        heading: "MEDHA 2024 · Derma Scan",
        text: "We wanted a portable way to capture and review skin images in settings with limited connectivity. Our early bench setup connected a camera module, an Arduino and a small LCD. It let us test how to display a predicted class and confidence score. Derma Scan won Best Prototype at MEDHA.",
      },
      {
        heading: "From MEDHA to MEDIC",
        text: "After selection for MEDIC at IIT Bombay, our team explored how to fit the camera, processor and display into a handheld enclosure. We ran image classification locally on a Raspberry Pi. Feedback from clinicians helped us identify what still needed testing, including accuracy and durability in the field.",
      },
    ],
  },
};

export const achievements: Record<string, Overview> = {
  "e-yantra": eYantra,
  ...achievementDetails,
};

export function achievementHref(slug: string) {
  return "/achievements/" + slug + "/";
}

export function seasonHref(year: SeasonId) {
  return achievementHref("e-yantra/" + year);
}

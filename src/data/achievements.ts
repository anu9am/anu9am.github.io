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
  portrait?: boolean;
  contain?: boolean;
}

export interface Achievement extends Overview {
  project?: keyof typeof projects;
  certificate?: Photo;
  stories: { heading: string; text: string }[];
  photos: [Photo, ...Photo[]];
  source?: string;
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
    stories: [
      {
        heading: "Balancing a moving load",
        text: "The Balancing Builder arena was a miniature city under construction. Arpita Kumari and I had to move blocks between sites on just two wheels. Each time the arm reached forward or released a block, the robot’s centre of mass shifted.",
      },
      {
        heading: "From simulation to hardware",
        text: "We modelled the robot as an inverted pendulum and tested our balance controller in CoppeliaSim. Qualifying for the hardware round brought us an IIT Bombay kit. On the physical robot, we tuned the motor response as the arm moved and the payload changed.",
      },
      {
        heading: "The final at IIT Bombay",
        text: "Five teams made the final in our theme. We ran the robot on the competition arena and explained the design to the judges. We finished fourth internationally among 1,008 teams.",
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
    source: "https://okayarpita.github.io/achievements/e-yantra/2024-25/",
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
    stories: [
      {
        heading: "A warehouse with changing routes",
        text: "In our second season, Arpita Kumari and I built a robot for a simulated agricultural warehouse. It had to navigate around blocked paths and stop at designated points to measure temperature, humidity and soil moisture.",
      },
      {
        heading: "A controller built in hardware",
        text: "After the simulation round, we received a DE0-Nano FPGA kit. We wrote parallel modules in Verilog so the robot could read sensors while driving the wheels. A custom KiCad board connected the FPGA to the motors, sensors and Bluetooth module.",
      },
      {
        heading: "Testing in the maze",
        text: "We built a full maze to test turns, blocked routes and the servo that lowered the sensor at each stop. The robot sent its readings back to a central controller. Our entry finished in the international top 10 among 682 teams.",
      },
    ],
    photos: [
      {
        src: "/Photos/Competitions/Maze-Testing.jpg",
        alt: "Arpita testing the robot in our warehouse maze",
      },
      { src: "/Photos/Competitions/Maze-Kit.jpg", alt: "The DE0-Nano kit for the hardware round" },
      {
        src: "/Photos/Competitions/eYantra-Maze.jpg",
        alt: "Assembling the Maze Solver Bot at the workbench",
      },
      {
        src: "/Photos/Projects/MazeSolver/PhysicalRobot.jpg",
        alt: "The completed robot with its onboard sensors",
      },
    ],
    source: "https://okayarpita.github.io/achievements/e-yantra/2025-26/",
  },
} satisfies Record<string, Achievement>;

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
    source: "https://okayarpita.github.io/achievements/hmel/",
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
        portrait: true,
      },
      {
        src: "/Photos/Competitions/Technoxian-Track.jpg",
        alt: "The Fastest Line Follower course at the championship",
        portrait: true,
      },
    ],
    source: "https://okayarpita.github.io/achievements/technoxian/",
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
  return "/achievements/" + slug;
}

export function seasonHref(year: SeasonId) {
  return achievementHref("e-yantra/" + year);
}

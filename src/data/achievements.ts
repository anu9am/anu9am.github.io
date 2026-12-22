import { projects } from "@/data/projects";

interface Story {
  heading: string;
  text: string;
  photo: string;
  alt: string;
  project?: keyof typeof projects;
}

export interface Achievement {
  title: string;
  menuTitle: string;
  dates: string;
  location: string;
  description: string;
  image: string;
  win?: string;
  certificate?: { src: string; alt: string };
  stories: [Story, ...Story[]];
}

export const achievements: Record<string, Achievement> = {
  "e-yantra": {
    title: "e-Yantra Robotics Competition",
    menuTitle: "e-Yantra Robotics Competition",
    dates: "2024–25 and 2025–26",
    location: "IIT Bombay",
    description:
      "Our Balancing Builder Bot placed fourth among 1,008 teams in 2024–25. Our FPGA-based Maze Solver Bot finished in the top 10 among more than 680 teams in 2025–26.",
    image: "/Logos/eYantra.svg",
    win: "4th internationally · Top 10",
    stories: [
      {
        heading: "2024–25 · Balancing Builder Bot",
        text: "Each time our robot picked up a construction block, its centre of mass shifted. Arpita Kumari and I had to keep it balanced on two wheels while the arm moved. We tested the controller in simulation before taking the physical robot to the final at IIT Bombay, where we placed fourth among 1,008 teams.",
        photo: "/Photos/Competitions/eYantra-Finale.png",
        alt: "Our team on stage at the e-Yantra grand finale at IIT Bombay",
        project: "BalancingBuilderBot",
      },
      {
        heading: "2025–26 · Maze Solver Bot",
        text: "In our second season, the robot had to find its way through a warehouse maze and collect environmental readings at marked stops. We wrote the controller in Verilog so the DE0-Nano FPGA could process sensor inputs while driving the motors. We finished in the top 10 among more than 680 teams.",
        photo: "/Photos/Competitions/eYantra-Maze.jpg",
        alt: "Working on the Maze Solver Bot at the electronics bench",
        project: "MazeSolverBot",
      },
    ],
  },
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
        text: "How could we produce green hydrogen without competing for coastal land or drawing on local freshwater supplies? Arpita Kumari and I proposed a floating platform where wind turbines and solar panels would power seawater desalination and electrolysis.",
        photo: "/Photos/Competitions/QUEST-Team.jpg",
        alt: "Anupam Chatterjee and Arpita Kumari with the QUEST prize cheque",
      },
      {
        heading: "Designing for changing conditions",
        text: "Our proposal paired wind and solar forecasts with a positioning system that used six thrusters to hold the platform steady. We also considered how to store the hydrogen on board and transfer it to shore. Our team won second prize nationally at HMEL’s QUEST 2025, receiving ₹1,00,000.",
        photo: "/Photos/Competitions/QUEST-Award.jpg",
        alt: "The second prize presentation for Dynamic Floating Hydrogen Islands at HMEL",
      },
    ],
  },
  technoxian: {
    title: "Technoxian World Robotics Championship",
    menuTitle: "Technoxian WRC 9.0",
    dates: projects.FastLFR.dates,
    location: "AICRA",
    description:
      "I built and programmed an STM32-based Fast Line Follower for the high-speed autonomous navigation challenge at Technoxian.",
    image: "/Logos/Technoxian.svg",
    stories: [
      {
        heading: "Fast Line Follower · WRC 9.0",
        text: "At speed, a small delay between sensing a bend and turning the wheels can send a robot off the track. I built a low-profile chassis with high-grip tyres and placed a 16-channel infrared sensor array ahead of the wheels to detect bends early.",
        photo: "/Photos/Competitions/Technoxian-Robot.png",
        alt: "CAD model of the two-wheel line follower with the sensor bar at the front",
      },
      {
        heading: "Keeping the robot on the line",
        text: "I used the STM32 to sample the sensor array and estimate how far the line had moved from the centre of the robot. A PID controller adjusted the relative speeds of the wheels to steer back towards the line. Wheel encoders provided speed feedback as the robot accelerated.",
        photo: "/Photos/Competitions/Technoxian-Layout.png",
        alt: "Top view of the line follower showing the drive motors, controller and sensor array",
        project: "FastLFR",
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
    stories: [
      {
        heading: "MEDHA 2024 · Derma Scan",
        text: "We wanted a portable way to capture and review skin images in settings with limited connectivity. Our early bench setup connected a camera module, an Arduino and a small LCD. It let us test how to display a predicted class and confidence score. Derma Scan won Best Prototype at MEDHA.",
        photo: "/Photos/Competitions/DermaScan-Circuit.jpg",
        alt: "Derma Scan bench prototype with a camera module, Arduino and LCD",
      },
      {
        heading: "From MEDHA to MEDIC",
        text: "After selection for MEDIC at IIT Bombay, our team explored how to fit the camera, processor and display into a handheld enclosure. We ran image classification locally on a Raspberry Pi. Feedback from clinicians helped us identify what still needed testing, including accuracy and durability in the field.",
        photo: "/Photos/Competitions/DermaScan-Prototype.jpg",
        alt: "Handheld Derma Scan proof of concept with a built-in display",
        project: "DermaScan",
      },
    ],
  },
};

export function achievementHref(slug: string) {
  return "/achievements/" + slug;
}

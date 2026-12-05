import { type Experience } from "@/types/portfolio-types";

export const EXPERIENCES: Experience[] = [
  {
    title: "Research Intern · Bimanual Robot Learning and Active Perception",
    job: "MIRMI, Technical University of Munich · Munich, Germany",
    url: "https://www.mirmi.tum.de/",
    logo: { src: "/logos/tum.svg", alt: "Technical University of Munich logo" },
    date: "May - Sep 2026",
    contents: [
      "Built a dual-arm safety filter (control barrier functions) for two AgileX Piper arms and ran it on the real robots at 100 Hz.",
      "Built an Isaac Lab task where a camera arm searches for a hidden target and the other arm reaches it, using separate PPO search and reach policies.",
      "Trained a vision module that locates the target to 1.67 mm median 3-D error in simulation.",
      "Integrated the full pipeline in simulation: 50% more targets reached under occlusion by remembering previous camera views.",
    ],
  },
  {
    title: "Intern · Industrial Robotic Arm Modeling and Control",
    job: "SZ METAL · Monastir, Tunisia",
    logo: { src: "/logos/sartex-szmetal.png", alt: "Sartex Group logo (SZ METAL)" },
    date: "July 2025",
    contents: [
      "Modeled and simulated a robotic arm (URDF, kinematics).",
      "Built a robot-agnostic MATLAB control framework.",
    ],
  },
  {
    title: "Production Intern",
    job: "Watts Electronics · Monastir, Tunisia",
    logo: { src: "/logos/watts.png", alt: "Watts logo" },
    date: "July 2024",
    contents: [
      "Electronics production workflows, quality constraints and shop-floor practices.",
    ],
  },
];

export const EDUCATION: Experience[] = [
  {
    title: "Engineering Master's Degree in Mechanical Engineering",
    job: "SIGMA Clermont, Clermont Auvergne INP · Clermont-Ferrand, France",
    url: "https://www.sigma-clermont.fr/",
    logo: { src: "/logos/sigma-clermont.svg", alt: "SIGMA Clermont logo" },
    date: "2025 - 2027 (expected)",
    contents: [
      "Specialisation: Innovative Mechanisms and Robots (English-taught), double degree with ENISO.",
      "Rank: 7/182 in semester 7, 8/175 in semester 8.",
      "Relevant courses: ROS 2, Robot Kinematics, Computer Vision, Machine Learning, Reinforcement Learning.",
    ],
  },
  {
    title: "Engineering Master's Degree in Mechatronics Engineering",
    job: "National Engineering School of Sousse (ENISO) · Sousse, Tunisia",
    url: "https://www.eniso.rnu.tn/",
    logo: { src: "/logos/eniso.svg", alt: "ENISO logo" },
    date: "2023 - 2027 (expected)",
    contents: [
      "Rank: 5/51.",
      "Relevant courses: Control Systems, Mechanical Design, Sensor Calibration, Microcontrollers, Assembly language.",
    ],
  },
];

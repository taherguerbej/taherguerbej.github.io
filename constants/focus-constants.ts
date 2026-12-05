import { type FocusArea } from "@/types/portfolio-types";
import { FOCUS_DETAILS } from "@/constants/focus-details";

/** Replaces the template's "Services". Every bullet maps to a CV line.
 *  The orbit layout shows title, description, keywords and applied-in. */
export const FOCUS_AREAS: FocusArea[] = [
  {
    id: 1,
    title: "Robot learning",
    description:
      "Training robot behaviours with reinforcement learning in simulation, and checking why a policy fails before trusting it.",
    icon: "M3 6a2 2 0 1 0 4 0a2 2 0 1 0-4 0M3 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0M17 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0M7 6.5l10 4.5M7 17.5l10-4.5M5 8v8",
    keywords: ["PPO", "Isaac Lab", "DQN"],
    details: FOCUS_DETAILS[0],
    bullets: [
      "PPO search and reach policies in Isaac Lab",
      "Replaced a fragile single dual-arm policy with separate modules",
      "DQN, Policy Gradient and Actor-Critic compared on a TurtleBot3",
    ],
    appliedIn: ["MIRMI, TU Munich", "TurtleBot3 RL project"],
  },
  {
    id: 2,
    title: "Perception",
    description:
      "Turning camera, depth and LiDAR data into positions a robot can act on, from learned vision modules to calibrated sensors and sensor fusion.",
    icon: "M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0",
    keywords: ["RGB-D", "LiDAR", "Sensor fusion", "Hand-eye calibration"],
    details: FOCUS_DETAILS[1],
    bullets: [
      "Learned keypoint + range module: 1.67 mm median 3-D error (simulation)",
      "Depth-based localization and hand-eye calibration on a UR3e",
      "ZED X stereo camera on a Jetson Orin with ROS 2",
    ],
    appliedIn: ["MIRMI, TU Munich", "REMAIN shoe inspection", "Boundary detection project"],
  },
  {
    id: 3,
    title: "Safe control",
    description:
      "Keeping robots inside safe limits while a policy or an operator drives them, with a filter that changes commands only when needed.",
    icon: "M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3zM9 12l2 2 4-4",
    keywords: ["Control barrier functions", "Visual servoing", "Collision avoidance"],
    details: FOCUS_DETAILS[2],
    bullets: [
      "Control-barrier-function safety filter for two Piper arms at 100 Hz",
      "Joint-limit, self- and inter-arm collision constraints, on real robots",
      "LiDAR-based safety supervision for a mobile robot (simulation)",
    ],
    appliedIn: ["MIRMI, TU Munich", "Boundary detection project"],
  },
  {
    id: 4,
    title: "Planning & integration",
    description:
      "Connecting perception, planning and hardware into one working ROS 2 system, in simulation first and then on the robot.",
    icon: "M4 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0M16 6a2 2 0 1 0 4 0a2 2 0 1 0-4 0M8 18h5a3 3 0 0 0 0-6h-2a3 3 0 0 1 0-6h5",
    keywords: ["Modular design", "MoveIt 2", "Nav2", "ROS 2"],
    details: FOCUS_DETAILS[3],
    bullets: [
      "MoveIt 2 collision-aware planning for multiple camera viewpoints",
      "SLAM mapping and an analysis of Nav2 limitations",
      "Sim-to-real deployment on a physical UR3e",
    ],
    appliedIn: ["REMAIN shoe inspection", "Boundary detection project"],
  },
];

/**
 * Focus orbit (desktop), in the SVG's own units: the stage is 16:10, the
 * chip sits at (cx, cy), and the four nodes sit on the ellipse at ±NODE_ANGLE
 * from the horizontal: top-left, top-right, bottom-left, bottom-right.
 */
export const FOCUS_ORBIT = {
  width: 1600,
  height: 1000,
  cx: 800,
  cy: 560,
  rx: 416,
  ry: 220,
  nodeAngle: (43 * Math.PI) / 180,
} as const;

export const focusNodePoint = (index: number) => {
  const { cx, cy, rx, ry, nodeAngle } = FOCUS_ORBIT;
  const sideX = index % 2 === 0 ? -1 : 1;
  const sideY = index < 2 ? -1 : 1;
  return {
    x: cx + sideX * rx * Math.cos(nodeAngle),
    y: cy + sideY * ry * Math.sin(nodeAngle),
  };
};

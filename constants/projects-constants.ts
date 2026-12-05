import { type Transition } from "motion/react";
import { type OtherProject, type Project } from "@/types/portfolio-types";

/**
 * Flagship projects for the pinned showcase.
 * Facts come from pfe_2027/cv_en_2027.tex and the project reports.
 * Label every simulation result as such. Add media under public/media/.
 */
export const MY_PROJECTS: Project[] = [
  {
    id: 1,
    title: "Active Perception for Bimanual Manipulation",
    category: "Research internship · MIRMI, TU Munich",
    period: "May - Sep 2026",
    status: "Completed",
    description:
      "Two robot arms work as a team: one moves a wrist camera to find a target hidden behind leaves, the other reaches it, and a safety filter checks every command before it reaches the motors.",
    subDescription: [
      "Built a 12-DOF dual-arm safety filter (control barrier functions) for two AgileX Piper arms, running at 100 Hz between every policy and the motors.",
      "Ran it on the real robots: a replayed RL trajectory ended within 0.002 rad, and a simulated twin matched the hardware within 0.033 rad.",
      "Built an Isaac Lab task where an eye-in-hand camera arm searches for a target hidden by leaves and the other arm reaches it; replaced a fragile single dual-arm policy with separate PPO search and reach policies.",
      "Trained a supervised vision module (keypoint head + measured range): 1.67 mm median 3-D error in simulation, 13.6× better than direct regression.",
      "Integrated the full search-and-reach pipeline in simulation: every target reached without occlusion, and 50% more targets reached under occlusion by remembering previous camera views.",
      "Brought up a ZED X stereo camera on a Jetson Orin with ROS 2 (depth within 1 cm of a tape-measured reference).",
    ],
    tags: [
      "Isaac Lab",
      "PPO",
      "PyTorch",
      "Control barrier functions",
      "ROS 2",
      "Jetson Orin",
      "ZED X",
      "AgileX Piper",
    ],
    accent: "from-aqua/40 to-royal/10",
    media: {
      type: "video",
      src: "/media/mirmi/dual-piper-real.mp4",
      poster: "/media/mirmi/dual-piper-real.jpg",
      alt: "Two real AgileX Piper robot arms moving among the leaves of a plant in the MIRMI lab, with a small yellow target among the leaves.",
      caption:
        "Real robots: the two AgileX Piper arms at MIRMI working among the leaves of a plant, with a yellow target among the leaves.",
    },
    gallery: [
      {
        type: "video",
        src: "/media/mirmi/active-search.mp4",
        poster: "/media/mirmi/active-search.jpg",
        alt: "Simulated dual-arm robot: a wrist camera searches for a red ball among leaves, then the second arm reaches it.",
        caption:
          "Simulation (Isaac Sim): the camera arm searches for the red target, then the other arm reaches it. Left: outside view. Right: wrist camera.",
      },
      {
        type: "image",
        src: "/media/mirmi/dual-piper-rig.jpg",
        alt: "Two AgileX Piper robot arms on a table inside the MIRMI lab cage.",
        caption: "Real robots: the dual-Piper rig at MIRMI.",
      },
      {
        type: "video",
        src: "/media/mirmi/hidden-target-reach.mp4",
        poster: "/media/mirmi/hidden-target-reach.jpg",
        alt: "Simulated search where the target is hidden behind leaves, found by the camera arm and reached by the other arm.",
        caption:
          "Simulation (Isaac Sim): the target is hidden behind leaves; the camera arm finds it and the other arm reaches it.",
      },
    ],
    subprojects: [
      {
        title: "Dual-arm safety filter (OSCBF)",
        description:
          "A safety layer between every policy and the motors: it changes a command only as much as needed to respect joint limits and avoid collisions.",
        bullets: [
          "12-DOF control-barrier-function filter for two AgileX Piper arms, running at 100 Hz.",
          "Joint-limit, table, self-collision and inter-arm collision constraints.",
          "Run on the real robots, between the learned policy and the motors.",
        ],
        media: {
          type: "video",
          src: "/media/mirmi/safety-filter-off-vs-on.mp4",
          poster: "/media/mirmi/safety-filter-off-vs-on.jpg",
          alt: "Two simulated Piper arms side by side moving toward a red box; with the filter on, the arm stops before the box.",
          caption:
            "Simulation (Genesis): safety filter off (left) and on (right) with a box obstacle.",
        },
        credit:
          "Built on the open-source OSCBF and CBFpy libraries by Daniel Morton and Marco Pavone (Stanford ASL, MIT licence). My part: the Piper and dual-arm models, the constraints and the deployment.",
      },
    ],
    credits: [
      "Safety filter built on OSCBF / CBFpy (D. Morton, M. Pavone, Stanford ASL).",
    ],
  },
  {
    id: 5,
    title: "Assistive Bottle Opening with Visual Servoing on a UR3e",
    category: "Group project · SIGMA Clermont (Project-3A)",
    period: "Since Oct 2026",
    status: "Ongoing",
    team: "Team of 5 students · project coordinator",
    description:
      "A UR3e with a camera on its wrist will help a person who can use only one hand to open a bottle: find the bottle and its cap, follow them with visual servoing, then grasp and unscrew the cap.",
    subDescription: [
      "Coordinating the team (weekly meetings, task board, step reports to the professors) and maintaining the shared codebase.",
      "Built the shared perception pipeline in ROS 2 on an Intel RealSense D435: ArUco detection at 60 Hz with sub-pixel corner refinement, used by both servoing groups.",
      "Built a hybrid colour-geometry cap detector (HSV regions + ellipse fitting on the cap rim): 169 of 175 test images correct (97%), against 157 (90%) with colour alone, and no false detection on 59 images without a cap.",
      "Developed 3D pose estimation from the marker (PnP with nonlinear refinement) and benchmarked robustness, frame rate and latency.",
      "Ran the first closed-loop PBVS trials on the real UR3e with an ArUco cube: the camera reached its target pose within 2 mm, with a MoveIt self-collision check that stopped the arm before any predicted contact.",
      "Built a project dashboard (React, TypeScript) and tools for the team (camera viewer with detection overlays, colour tuner, RViz digital twin), improved after teammates' feedback.",
      "Next: servoing on the bottle cap itself, then grasping and unscrewing; a deep-learning cap detector is in development, to be compared with the classical methods on the same test images.",
    ],
    tags: [
      "ROS 2",
      "Visual servoing (PBVS/IBVS)",
      "OpenCV",
      "RealSense D435",
      "ArUco",
      "PnP",
      "MoveIt 2",
      "UR3e",
    ],
    accent: "from-royal/40 to-aqua/10",
    media: {
      type: "video",
      src: "/media/bottle/pbvs-combined.mp4",
      poster: "/media/bottle/pbvs-combined.jpg",
      alt: "Left: real UR3e arm above a checkerboard while a hand moves an ArUco cube. Right: the wrist-camera image with the detected marker, the arm in RViz and the servo status panel.",
      caption:
        "Real robot: first PBVS trials. Left: the UR3e follows the ArUco cube moved by hand. Right: screen during a trial: wrist-camera view with the detected marker (top), live robot state in RViz and servo status (bottom). The two sides are not synchronized. 1.5× speed.",
    },
    gallery: [
      {
        type: "image",
        src: "/media/bottle/cap-detection-distractors.jpg",
        alt: "Top view of a blue bottle cap with its rim fitted by a cyan ellipse; a blue pencil case and a blue mouse next to it are rejected.",
        caption:
          "Real camera image (D435): the hybrid detector picks the cap (cyan rim) and rejects same-colour objects (pencil case, mouse).",
      },
    ],
  },
  {
    id: 2,
    title: "Vision-Guided Shoe Inspection with a UR3e",
    category: "Group project · REMAIN (Interreg Sudoe)",
    period: "2025 - 2026",
    team: "Team of 8 students",
    description:
      "A UR3e with a RealSense camera on its wrist finds a shoe, moves the camera to viewpoints around it without collisions and photographs it for defect detection: first in Gazebo, then on the real robot.",
    subDescription: [
      "Developed a UR3e inspection simulation with ROS 2, Gazebo, URDF/XACRO and MoveIt 2.",
      "Collision-aware motion planning for multiple camera viewpoints.",
      "Contributed to sim-to-real deployment on a physical UR3e.",
      "Integrated RealSense depth-based localization and hand-eye calibration.",
      "ROS 2 pipeline with a U-Net for defect segmentation and a CNN for hole/scratch classification.",
    ],
    links: [
      { label: "Project report (PDF)", href: "/reports/shoe-inspection-report.pdf" },
      { label: "Code (GitHub)", href: "https://github.com/taherguerbej/shoe-inspection-ur3e" },
    ],
    tags: [
      "ROS 2",
      "Gazebo",
      "MoveIt 2",
      "URDF/XACRO",
      "RealSense",
      "Hand-eye calibration",
      "U-Net",
      "CNN",
    ],
    accent: "from-royal/40 to-lavender/10",
    media: {
      type: "video",
      src: "/media/remain/inspection-combined.mp4",
      poster: "/media/remain/inspection-combined.jpg",
      alt: "Left: real UR3e arm with a RealSense camera on its wrist moving around a black shoe in the lab. Right: the simulation, with RViz on top and Gazebo with the live camera image below.",
      caption:
        "Left, real robot: the UR3e moves its wrist camera between inspection viewpoints around the shoe. Right, simulation: RViz (top) and Gazebo with the camera image (bottom). Two separate runs, not synchronized; simulation at 1.5× speed.",
    },
    gallery: [
      {
        type: "video",
        src: "/media/remain/shoe-inspection-sim-window.mp4",
        poster: "/media/remain/shoe-inspection-sim-window.jpg",
        alt: "Screen recording: RViz showing the UR3e model on the left; Gazebo on the right with the robot on a table and the wrist camera image of the shoe.",
        caption:
          "Simulation: the UR3e moves its wrist camera from one viewpoint to the next around the shoe. Left: RViz. Right: Gazebo, with the live camera image in the side panel. 1.5× speed.",
      },
      {
        type: "image",
        src: "/media/remain/sim-captured-viewpoints.jpg",
        alt: "Three simulated camera images of a dark shoe: seen from the top, from the front left and from the right side.",
        caption:
          "Simulation (Gazebo): three of the five viewpoints reached and photographed by the wrist camera (top, front left, right side).",
      },
      {
        type: "image",
        src: "/media/remain/viewpoints-follow-shoe.jpg",
        alt: "Four 3-D views of a box-shaped shoe model with five coloured cone markers around it; between views the shoe is shifted and rotated and the markers move with it.",
        caption:
          "Simulation: the five viewpoints are defined in the shoe's own frame, so they move and turn with it (here shifted by up to 0.2 m and rotated by 52°).",
      },
      {
        type: "image",
        src: "/media/remain/handeye-calibration.jpg",
        alt: "Left: camera image of an ArUco marker on a cardboard box. Right: the easy_handeye2 calibration window with the Tsai-Lenz method selected and a computed translation.",
        caption:
          "Real robot: eye-in-hand calibration. Left: the wrist camera sees the ArUco marker. Right: easy_handeye2 solving with the Tsai-Lenz method.",
      },
      {
        type: "image",
        src: "/media/remain/segmentation-front.jpg",
        alt: "Front view of a worn black shoe on a box, with the damaged area along the front of the sole highlighted in blue.",
        caption:
          "Defect segmentation (U-Net, blue overlay), smartphone photo, front view: the damage along the sole is outlined cleanly.",
      },
      {
        type: "image",
        src: "/media/remain/segmentation-smartphone.jpg",
        alt: "Side view of the worn black shoe in the lab, with the damaged sole highlighted in blue.",
        caption:
          "Smartphone photo, side view: the defective sole is segmented. On the robot camera's images the same model failed (different viewpoint and lighting).",
      },
    ],
    subprojects: [
      {
        title: "From simulation to the real UR3e",
        description:
          "Second semester: the simulated pipeline was moved to a real UR3e with an Intel RealSense D435 mounted on the wrist (ROS 2 Humble, MoveIt 2).",
        bullets: [
          "Eye-in-hand calibration with an ArUco marker and the Tsai-Lenz method (easy_handeye2). A first, physically impossible result was rejected and traced to wrong marker settings.",
          "Shoe localization from the depth image: table-plane estimate, object mask, contour filtering, then projection to a 3-D position and yaw.",
          "Five viewpoints on an elliptical dome around the shoe, with the camera turned to face it at each one; table, shoe and camera body registered as collision objects; RRT* planning at 15 % of maximum speed.",
          "The camera orientation is computed at each viewpoint so it looks straight at the shoe, correcting for the camera's mounting offset of about 90° on the wrist.",
          "Result: 4 of 5 viewpoints photographed on the real robot (3 of 5 in simulation, limited by the arm's 500 mm reach).",
          "Problems found and fixed on the real robot: a missing world-to-base_link transform, a self-collision caused by a missing touch link, and failed IK on the side poses, traced to the table sitting below the robot's mounting plane.",
          "Defect detection node: a U-Net segments damage and a CNN labels each region as hole or scratch. Reliable on smartphone photos; on robot images it drops because of viewpoint and lighting changes, so the next step is training on images from the robot's camera.",
        ],
        credit: "Team result (8 students, Clermont-Auvergne INP SIGMA), April 2026 report.",
      },
    ],
  },
  {
    id: 3,
    title: "Reinforcement Learning for Obstacle Avoidance",
    category: "Course project · SIGMA Clermont",
    description:
      "Teaching a TurtleBot3 to avoid obstacles from its LiDAR readings alone, comparing three families of reinforcement-learning algorithms in ROS 2 and Gazebo.",
    subDescription: [
      "Wrapped the simulated TurtleBot3 Burger (ROS 2 Humble, Gazebo) in a custom Gymnasium environment: velocity commands, LiDAR and odometry topics, and simulation resets.",
      "Designed the learning problem: 24 normalised LiDAR readings as the state, five discrete motion commands, and a reward for free motion with a penalty that grows near obstacles and on collision.",
      "Implemented REINFORCE, DQN and Advantage Actor-Critic (A2C) in PyTorch and compared them under the same environment and reward.",
      "Improved DQN over four versions: removed a reward-hacking behaviour (spinning in place) with reward shaping, moved to Double DQN with a deeper network and Huber loss, then added a LiDAR safety override that turns toward the more open side below 0.25 m.",
      "Added Generalised Advantage Estimation to A2C, and made training more robust: a safe reset that never spawns the robot in collision, and checkpoints chosen on the moving-average reward.",
      "Result: the final DQN led the evaluation, with about twice the average reward of REINFORCE (307 vs 155) and twice the survival time (244 vs 128 steps).",
      "Limit: every evaluation episode still ended in a collision after 500 to 1,500 training episodes on a CPU; longer training and PPO or SAC are the next steps.",
    ],
    links: [
      { label: "Project report (PDF)", href: "/reports/rl-obstacle-avoidance-report.pdf" },
      { label: "Code (GitHub)", href: "https://github.com/taherguerbej/turtlebot3-rl-obstacle-avoidance" },
    ],
    tags: [
      "Reinforcement learning",
      "DQN / Double DQN",
      "REINFORCE",
      "A2C",
      "PyTorch",
      "Gymnasium",
      "ROS 2",
      "Gazebo",
    ],
    accent: "from-lavender/40 to-aqua/10",
    media: {
      type: "video",
      src: "/media/rl/obstacle-avoidance.mp4",
      poster: "/media/rl/obstacle-avoidance.jpg",
      alt: "Top view of a simulated TurtleBot3 driving between white cylinder obstacles inside a hexagonal arena, with its LiDAR scan drawn as a blue fan.",
      caption:
        "Simulation (Gazebo): the TurtleBot3 drives between the obstacles; the blue fan is its LiDAR scan.",
    },
    gallery: [
      {
        type: "image",
        src: "/media/rl/gazebo-arena.jpg",
        alt: "Gazebo view of a hexagonal arena with green blocks at the corners and white cylinder obstacles; the robot's LiDAR rays fan out in blue.",
        caption:
          "Simulation (Gazebo): the training arena. White cylinders are the obstacles; the blue rays are the 360° LiDAR scan the agent learns from.",
      },
      {
        type: "image",
        src: "/media/rl/training-comparison.jpg",
        alt: "Four plots of episode reward over 500 episodes for REINFORCE, DQN and Actor-Critic, and an overlay of their moving averages.",
        caption:
          "Simulation: training reward over 500 episodes for the first versions of REINFORCE, DQN and A2C, before the improvements described above; bottom right, their moving averages overlaid.",
      },
    ],
  },
  {
    id: 4,
    title: "Boundary Detection and Safety Control for a Mobile Robot",
    category: "PFR project · ROS 2 simulation",
    description:
      "A mobile robot patrols a bounded area and must stop before holes and cliff-like edges, using LiDAR and odometry for safety supervision and SLAM for mapping.",
    subDescription: [
      "ROS 2 safety supervision from LiDAR and odometry: the robot freezes when it detects a hole, resumes after a cooldown and stops for good after repeated detections.",
      "SLAM occupancy grid and CSV-based boundary refinement.",
      "Circular patrol strategy, adapted after analysing the first results.",
      "Analysis of Nav2 limitations for this task.",
    ],
    links: [
      { label: "Project report (PDF)", href: "/reports/pfr-boundary-safety-report.pdf" },
      { label: "SLAM annex (PDF)", href: "/reports/slam-mapping-report.pdf" },
      { label: "Code (GitHub)", href: "https://github.com/taherguerbej/mobile-robot-boundary-safety" },
    ],
    tags: ["ROS 2", "Gazebo", "LiDAR", "SLAM", "Nav2", "Python"],
    accent: "from-aqua/40 to-lavender/10",
    media: {
      type: "video",
      src: "/media/pfr/hole-detection.mp4",
      poster: "/media/pfr/hole-detection.jpg",
      alt: "Simulated mobile robot patrolling inside a walled area; next to it, the detector log reports holes one by one, then a permanent stop.",
      caption:
        "Simulation (Gazebo): the robot patrols; each detected hole stops it, patrol resumes after a cooldown, and after repeated holes it stops for good (log on the right).",
    },
    gallery: [
      {
        type: "video",
        src: "/media/pfr/slam-mapping.mp4",
        poster: "/media/pfr/slam-mapping.jpg",
        alt: "RViz view of an occupancy-grid map growing as the mobile robot is driven around the area.",
        caption:
          "Simulation (RViz): the SLAM occupancy grid builds up as the robot is driven around the area.",
      },
      {
        type: "image",
        src: "/media/pfr/boundary-map.png",
        alt: "Two plots: a noisy boundary recorded by manual mapping, and the cleaned polygon after post-processing.",
        caption:
          "Simulation: boundary recorded by manual mapping (left) and after post-processing (right).",
      },
    ],
  },
];

/** Secondary collection. Descriptions are short until details are added. */
export const OTHER_PROJECTS: OtherProject[] = [
  {
    title: "Autonomous Navigation with Nav2",
    context: "Group course project · simulation",
    period: "2024 - 2025",
    description:
      "A TurtleBot3 in Gazebo: mapping with Cartographer, localization with AMCL, then comparing Nav2 planners (NavFn, SmacPlanner2D) and controllers (DWB, Regulated Pure Pursuit before and after tuning, MPPI with a rotation shim and an adjusted footprint).",
    tags: ["ROS 2", "Nav2", "Gazebo", "Cartographer", "AMCL", "TurtleBot3"],
  },
  {
    title: "MiR100 Autonomous Navigation",
    context: "Academic project",
    description:
      "Autonomous navigation of a MiR100 mobile robot in Webots, using LiDAR and computer vision.",
    tags: ["Webots", "Python", "LiDAR", "Computer vision"],
  },
  {
    title: "UR10 Robotic 3D Printing",
    context: "Academic project",
    status: "Ongoing",
    description:
      "Integrating a 3D printing head with an industrial UR10 robot arm.",
    tags: ["UR10", "Industrial robotics", "3D printing"],
  },
  {
    title: "Computer Vision Mini-Projects",
    context: "Course mini-projects",
    description:
      "A live sketch effect on a webcam stream, and counting circles and ellipses in images.",
    tags: ["OpenCV", "Python", "Jupyter"],
  },
];

export const TILT_SPRING: Transition = { stiffness: 200, damping: 18 };

export const TILT_RANGE: { x: [number, number]; y: [number, number] } = {
  x: [10, -10],
  y: [-14, 14],
};

export const TRACK_SPRING: Transition = { stiffness: 60, damping: 20 };

export const PREVIEW_WINDOW = 1;

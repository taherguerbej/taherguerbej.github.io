import { type FocusDetails } from "@/types/portfolio-types";

/**
 * What opens when a Focus card is clicked: the techniques behind each area,
 * explained briefly, with the numbers from the projects. Facts must match
 * projects-constants.ts and the reports; general explanations describe the
 * method, not a result. Order matches FOCUS_AREAS.
 */
export const FOCUS_DETAILS: FocusDetails[] = [
  {
    lead: "How I train policies in simulation, and how I decide whether to trust them on hardware.",
    topics: [
      {
        title: "Massively parallel PPO (Isaac Lab)",
        points: [
          "PPO trained on 4,096 copies of the scene at once on a single laptop GPU, each copy with its own random target.",
          "Search and reach as two separate policies, each trained on one job, instead of one policy driving both arms.",
          "Why the split: the single dual-arm policy was fragile. Two policies with clear roles trained reliably and are easier to debug.",
          "Search remembers previous camera views: 50% more targets reached under occlusion (simulation).",
        ],
      },
      {
        title: "Value-based and policy-gradient methods",
        points: [
          "TurtleBot3 wrapped in a custom Gymnasium environment around ROS 2 and Gazebo: 24 normalised LiDAR readings in, five discrete motion commands out.",
          "REINFORCE, DQN and A2C compared under the same environment and reward.",
          "Double DQN to curb over-estimated Q-values, a deeper network, and Huber loss for steadier updates.",
          "A2C with Generalised Advantage Estimation (GAE), which trades bias against variance in the advantage.",
        ],
      },
      {
        title: "Reward design and its traps",
        points: [
          "Reward hacking found and removed: the agent learned to spin in place to collect reward; reward shaping fixed it.",
          "A penalty that grows near obstacles, so the agent learns to keep a margin, not only to avoid contact.",
          "Checkpoints chosen on the moving-average reward, not on one lucky episode.",
        ],
      },
      {
        title: "From simulation to the real robot",
        points: [
          "Simulated twin checked against the hardware: it matched the real Piper arms within 0.033 rad.",
          "A replayed RL trajectory ended within 0.002 rad on the real robots.",
          "Every learned command passes through the safety filter before it reaches the motors (see Safe control).",
          "Honest limit: on the TurtleBot3, every evaluation episode still ended in a collision after 500 to 1,500 training episodes on a CPU. Longer training, and PPO or SAC, come next.",
        ],
      },
    ],
  },
  {
    lead: "From camera, depth and LiDAR data to positions a robot can act on, and knowing when not to trust them.",
    topics: [
      {
        title: "RGB vs RGB-D",
        points: [
          "RGB is colour only: good for detecting and recognising things, but one image has no metric scale, so how far away an object is stays ambiguous unless its size is known.",
          "RGB-D adds a depth value to every pixel, so a detected pixel becomes a 3-D point directly. Used here: the network finds the target in the image, and the range is read from the depth image at that pixel.",
          "Depth comes in several kinds: passive stereo (the ZED X matches two views and needs texture), active stereo with an infrared pattern (the RealSense D435), time-of-flight and structured light.",
          "Depth has its own limits: noise grows with distance, there is a minimum range, and shiny, transparent or dark surfaces leave holes. Hence checking it against ground truth (ZED X within 1 cm of a tape measure).",
          "A marker is the exception for plain RGB: with its known size, PnP recovers the full pose from colour alone.",
        ],
      },
      {
        title: "LiDAR and sensor fusion",
        points: [
          "LiDAR measures distance directly with laser pulses, in 2-D or 3-D, whatever the lighting: it is what mobile robots use to map, localise and avoid obstacles.",
          "TurtleBot3: the 360° scan reduced to 24 normalised readings as the RL agent's input, plus a LiDAR safety override below 0.25 m.",
          "Boundary patrol: LiDAR and odometry together to detect holes and cliff-like edges, and a SLAM occupancy grid built from the scans.",
          "Sensor fusion combines sensors that fail in different ways. AMCL, used with Nav2, fuses odometry (smooth but drifting) with LiDAR scans matched to the map (absolute but noisy) in a particle filter.",
          "On the arms: colour gives the pixel, depth gives the range, and joint encoders plus the hand-eye calibration bring the point into the robot's frame.",
          "MiR100 in Webots: navigation from LiDAR and computer vision together.",
        ],
      },
      {
        title: "Geometry: markers and PnP",
        points: [
          "ArUco markers detected at 60 Hz on a RealSense D435, with sub-pixel corner refinement.",
          "Perspective-n-Point (PnP): from the marker's corners in the image and its known size, solve the marker's 6-DoF pose in the camera frame, then refine it by minimising the reprojection error.",
          "Robustness, frame rate and latency benchmarked. This pose drives the PBVS loop, which aligned the camera within 2 mm on the real UR3e.",
        ],
      },
      {
        title: "Classical computer vision",
        points: [
          "Bottle-cap detector: HSV colour regions, then an ellipse fitted to the cap's rim, so objects of the same colour (a pencil case, a mouse) are rejected by their shape.",
          "169 of 175 test images correct (97%), against 157 (90%) with colour alone, and no false detection on 59 images without a cap.",
          "Shoe localisation from depth: estimate the table plane, mask the object, filter contours, then compute a 3-D position and yaw.",
        ],
      },
      {
        title: "Deep learning",
        points: [
          "Keypoint CNN (5 layers, 407 k parameters) with a spatial-softmax head: it predicts where the target is in the image, plus a confidence. The range is read from the depth image near that pixel.",
          "1.67 mm median 3-D error, against 22.6 mm when regressing (x, y, z) directly: predicting a pixel and using measured depth beats asking the network for metric coordinates.",
          "U-Net to segment defects on shoes, and a CNN to label each region as a hole or a scratch.",
          "A learned bottle-cap detector is in development, to be compared with the classical one on the same test images.",
        ],
      },
      {
        title: "Calibration",
        points: [
          "Eye-in-hand (camera on the wrist, as on the UR3e and the Pipers): solve the camera-to-gripper transform from many robot poses that view a fixed marker. Eye-to-hand (fixed camera) solves camera-to-base instead.",
          "Done with easy_handeye2 and the Tsai-Lenz method. A first, physically impossible result was rejected and traced to wrong marker settings: always sanity-check the numbers.",
          "Depth checked against ground truth: ZED X depth within 1 cm of a tape-measured reference.",
          "Network labels expressed in the camera frame, so hand-eye error never enters the training data.",
        ],
      },
      {
        title: "Datasets and their limits",
        points: [
          "5,000 simulated RGB-D frames at any camera roll, from a simulated twin of the ZED X (same field of view, mount and housing).",
          "The twin had to be fixed first: its mount looked 90° away and the housing filled 61.6% of the image. A wrong twin quietly produces a wrong dataset.",
          "Domain shift: the U-Net worked on smartphone photos but failed on the robot camera's images (other viewpoint and lighting). The fix is training on images from the robot's own camera.",
          "Negatives in the test set: 59 images without a cap measure false detections, not only hits.",
          "A release gate before the arm moves: confidence ≥ 0.90, target at least 20 px from the image border, no arm in the line of sight, stable for 10 frames. Precision of 1.000, in simulation only.",
        ],
      },
    ],
  },
  {
    lead: "Letting a policy or an operator drive while the limits always hold, and changing commands only when needed.",
    topics: [
      {
        title: "Control barrier functions (OSCBF)",
        points: [
          "Each constraint is a function h(q) ≥ 0, such as the distance to a limit. Every tick, the filter solves a small quadratic program: the command closest to the requested one that keeps ḣ ≥ −α·h, so the robot may approach a limit but slows down before reaching it.",
          "The gain α sets how close and how fast the arm may approach a boundary: higher is more permissive, lower more cautious.",
          "12-DOF filter for two AgileX Piper arms, solved in 0.13 ms per tick and run at 100 Hz between every policy and the motors.",
        ],
      },
      {
        title: "Modelling the robot with spheres",
        points: [
          "Each arm's collision shape approximated by 17 spheres. Distances between spheres are cheap and smooth, which is what a barrier needs.",
          "Inter-arm safety means one barrier per sphere pair: 17 × 17 = 289 barriers, on top of the self-collision, table and joint-limit constraints.",
          "Sphere size is a trade-off: bigger spheres add margin but also block motions that are actually safe.",
        ],
      },
      {
        title: "Weights and behaviour",
        points: [
          "The quadratic program's cost decides how an unsafe command is corrected. Joint-space mode keeps the closest joint velocities (used on the rig).",
          "Operational-space mode weights the gripper's motion first: the gripper stays within 0.2 cm of its commanded line while the rest of the arm absorbs the correction.",
          "In simulation with a random policy: violating steps fell from 1,156 to 10 (of 1,200), steps inside an obstacle box from 579 to 0 (of 600), the arms never collided, and 99.4% of safe commands passed unchanged.",
        ],
      },
      {
        title: "MoveIt, SRDF and planning-level safety",
        points: [
          "The SRDF describes the robot for MoveIt: its planning groups, and which link pairs can be skipped in self-collision checks (adjacent links, or links that can never touch), so checks stay fast without hiding real contacts.",
          "Planning scene with the table, the object and the camera body as collision objects. Touch links tell MoveIt which links may touch an attached object: a missing one caused a false self-collision on the UR3e, found and fixed.",
          "Collision-aware RRT* planning at 15% of maximum speed on the real arm, and a MoveIt self-collision check in the visual-servoing loop that stops the UR3e before any predicted contact.",
        ],
      },
      {
        title: "Safety supervision on mobile robots",
        points: [
          "LiDAR and odometry supervisor: freeze when a hole is detected, resume after a cooldown, stop for good after repeated detections.",
          "RL agent with a LiDAR safety override that turns toward the more open side below 0.25 m.",
        ],
      },
    ],
  },
  {
    lead: "Getting perception, learning, planning and hardware to work as one system: modules with written interfaces, tested in simulation first, then on the robot.",
    topics: [
      {
        title: "A modular architecture",
        points: [
          "MIRMI system: one perception network feeds two policies through written interfaces. A bearing source steers the camera arm (searcher); a release gate latches the target before the reaching arm (reacher) moves.",
          "A written contract fixes what passes between modules, and what deliberately does not: no camera-arm state reaches the reacher, and neither policy sees the other's actions; the searcher only receives the clearance between the arms.",
          "Every defect belongs to one layer (action space, plant, reward or policy loss) and is fixed there. The action space is the safe joint box, 0.9 of the URDF range, the same box the deployment filter enforces; a test checks that simulation and deployment agree to 10⁻⁹.",
          "The training plant reproduces the deployment bridge (gain 5, 0.15 rad/s clamp): a step-response test against the deployment stack agreed within 4.9% on rise time.",
        ],
      },
      {
        title: "Exploring methods: teacher-student and beyond",
        points: [
          "Teacher-student (privileged information): train a teacher with what only the simulator knows, here the exact target, then distil it into a student that sees only the camera. This was the starting plan, following ViA.",
          "The single 12-joint teacher stalled at 8.4 cm reach error (3.6 cm for a single-arm baseline): the camera arm's pointing reward kept competing with reaching.",
          "Next, privileged state only in the reward: the policy observed a noisy 3-D estimate (1 cm noise, ±1 cm bias, delay, frozen when occluded) and reached 1.25 cm. Degrading it on purpose gave a written spec for perception: bias ≤ 2 cm, σ ≤ 3 cm, dropout ≤ 10%.",
          "Abandoned after three measured failures: the accuracy came from out-of-range actions, a bounded-increment action space could not learn, and a coupling test showed reach success falling from 1.000 to 0.409 when the camera arm moved. Hence one policy per arm.",
          "Behaviour cloning the searcher from the old policy was also considered and set aside for the same reason.",
        ],
      },
      {
        title: "Motion planning with MoveIt 2",
        points: [
          "Five inspection viewpoints on an elliptical dome around the shoe, defined in the shoe's own frame so they move and turn with it.",
          "Camera orientation computed at each viewpoint to look straight at the shoe, correcting the camera's mounting offset of about 90° on the wrist.",
          "4 of 5 viewpoints reached on the real UR3e (3 of 5 in simulation, limited by the arm's 500 mm reach).",
        ],
      },
      {
        title: "Navigation with Nav2",
        points: [
          "TurtleBot3: mapping with Cartographer, localisation with AMCL.",
          "Planners compared: NavFn and SmacPlanner2D. Controllers: DWB, Regulated Pure Pursuit before and after tuning, and MPPI with a rotation shim and an adjusted footprint.",
          "Boundary patrol: SLAM occupancy grid, CSV-based boundary refinement, and an analysis of where Nav2 falls short for this task.",
        ],
      },
      {
        title: "Sim-to-real debugging",
        points: [
          "Problems that only showed up on hardware: a missing world → base_link transform, a missing touch link, and IK failing on side poses because the table sat below the robot's mounting plane.",
          "Same code path in simulation and on the robot; an RViz digital twin draws the real UR3e from its live joint readings.",
        ],
      },
      {
        title: "Integration and tooling",
        points: [
          "ZED X stereo camera brought up on a Jetson Orin with ROS 2.",
          "One shared ROS 2 perception pipeline, used by both visual-servoing groups of the bottle project.",
          "Team tools: a project dashboard (React, TypeScript), a camera viewer with detection overlays and a colour tuner.",
          "Closed loop on hardware: PBVS on the UR3e reached its target pose within 2 mm.",
        ],
      },
    ],
  },
];

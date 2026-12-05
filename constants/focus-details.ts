import { type FocusDetails } from "@/types/portfolio-types";

/** Project evidence, technical foundations, current work and future interests. */
export const FOCUS_DETAILS: FocusDetails[] = [
  {
    "lead": "Learning robot behaviours, evaluating their failure modes, and connecting policies to real hardware.",
    "topics": [
      {
        "category": "experience",
        "title": "Reinforcement learning in simulation",
        "points": [
          "At MIRMI, trained separate PPO search and reach policies in Isaac Lab, using 4,096 parallel environments on one laptop GPU. Splitting a fragile dual-arm policy made training and debugging more manageable.",
          "In the integrated simulation, remembering previous camera views increased targets reached under occlusion by 50%. The complete search-and-reach result is a simulation result.",
          "Compared REINFORCE, DQN and A2C on TurtleBot3 in Gazebo. Improved DQN achieved an average reward of 307 versus 155 for REINFORCE, but every evaluation still ended in a collision after 500–1,500 training episodes."
        ]
      },
      {
        "category": "experience",
        "title": "Evaluation and transfer to hardware",
        "points": [
          "Detected reward exploitation when the mobile agent learned to spin in place; changed the reward and selected checkpoints using a moving average rather than one successful episode.",
          "Checked the simulated Piper against the hardware within 0.033 rad. A replayed RL trajectory ended within 0.002 rad on the real robots; this does not establish full autonomous policy transfer."
        ]
      },
      {
        "category": "knowledge",
        "title": "Choosing a learning method",
        "points": [
          "DQN learns action values for discrete choices; policy-gradient methods optimise the policy directly. Actor-critic methods use a value estimate to guide policy updates.",
          "Double DQN reduces overestimation of action values. Generalised Advantage Estimation trades bias against variance; reward design, observation quality and action limits also affect learning."
        ]
      },
      {
        "category": "knowledge",
        "title": "What makes an evaluation useful",
        "points": [
          "Compare success, collisions and task duration under the same conditions, and separate training reward from held-out task performance.",
          "Check whether actions and observations at deployment match training. A low simulated error can hide unrealistic commands, privileged information or dependence on another robot."
        ]
      },
      {
        "category": "current",
        "title": "Present project focus",
        "points": [
          "My current practical work is the UR3e bottle-opening project: perception, pose estimation and visual servoing. The PPO and TurtleBot3 results above describe completed work."
        ]
      },
      {
        "category": "research",
        "title": "Imitation learning, VLA models and embodied AI",
        "points": [
          "I want to explore learning manipulation from demonstrations, starting with behaviour cloning and comparing it with reinforcement learning on the same task.",
          "Vision-language-action (VLA) models interest me as a way to connect visual observations and language instructions to robot actions. These are future research interests; I have not yet trained or deployed a VLA model.",
          "My broader interest in embodied AI is how perception, memory and action can work together on physical robots, with measurable success, robustness and safety constraints."
        ]
      }
    ]
  },
  {
    "lead": "Turning sensor data into usable robot geometry, and checking when an estimate is reliable enough to act on.",
    "topics": [
      {
        "category": "experience",
        "title": "Learned RGB-D perception",
        "points": [
          "At MIRMI, trained a keypoint CNN with 5 layers and 407 k parameters on 5,000 simulated RGB-D frames. The network predicts a pixel and confidence; depth supplies the range.",
          "Median 3D error was 1.67 mm in simulation, versus 22.6 mm for direct coordinate regression. A confidence and visibility gate required ten stable frames before releasing the reaching arm."
        ]
      },
      {
        "category": "experience",
        "title": "Calibration and classical vision",
        "points": [
          "Used depth-based shoe localisation and easy_handeye2 with Tsai–Lenz calibration on the UR3e. Rejected a physically impossible calibration and traced it to marker settings.",
          "Brought up the ZED X on Jetson Orin with ROS 2 and checked depth within 1 cm of a tape-measured reference.",
          "For the bottle project, implemented ArUco detection at 60 Hz and PnP pose estimation. A colour-and-ellipse cap detector classified 169 of 175 test images correctly, with no false detection on 59 images without a cap."
        ]
      },
      {
        "category": "knowledge",
        "title": "Geometry and complementary sensors",
        "points": [
          "RGB alone does not generally provide metric scale. A known marker enables PnP pose estimation; depth plus camera intrinsics allows a pixel to be back-projected to a 3D point.",
          "Passive stereo needs texture; active stereo adds an infrared pattern. Depth remains sensitive to range, occlusion and surface properties.",
          "LiDAR gives range observations and odometry estimates motion. In AMCL, a particle filter uses motion and scan-to-map agreement to estimate the robot pose."
        ]
      },
      {
        "category": "knowledge",
        "title": "Uncertainty and domain shift",
        "points": [
          "Camera intrinsics, hand-eye transforms and time alignment all affect the final position in the robot frame. A good detector alone does not guarantee accurate manipulation.",
          "In the shoe project, U-Net worked on smartphone images but failed on robot-camera images. Changes in viewpoint and lighting must be represented in training and evaluation.",
          "Confidence thresholds need validation against false detections. Report the test conditions and distinguish simulated accuracy from hardware performance."
        ]
      },
      {
        "category": "current",
        "title": "Perception for assistive bottle opening",
        "points": [
          "Developing perception for bottle-cap manipulation on the UR3e, with a learned cap detector in progress for comparison against the classical detector on the same test images.",
          "The next integration step is servoing on the cap itself, followed by grasping and unscrewing; the demonstrated closed-loop trials currently use an ArUco cube."
        ]
      },
      {
        "category": "research",
        "title": "Active and language-guided perception",
        "points": [
          "I want to investigate choosing viewpoints to reduce uncertainty and recover from occlusion, building on the MIRMI search task.",
          "A future direction is connecting language-conditioned visual representations to calibrated geometry for manipulation. I would evaluate grounding errors and failure cases before using them to trigger motion."
        ]
      }
    ]
  },
  {
    "lead": "Designing and evaluating safety filters, with explicit assumptions about the model, sensing and control rate.",
    "topics": [
      {
        "category": "experience",
        "title": "Dual-arm safety filtering",
        "points": [
          "Adapted OSCBF and CBFpy to two AgileX Piper arms: a 12-DOF filter with joint-limit, table, self-collision and inter-arm constraints, deployed at 100 Hz on the real rig.",
          "Approximated each arm with 17 spheres, giving 289 inter-arm barrier constraints. The quadratic programme solved in 0.13 ms per cycle.",
          "In the random-policy simulation evaluation, violating steps fell from 1,156 to 10 out of 1,200; obstacle-box entries fell from 579 to 0 out of 600; 99.4% of safe commands passed unchanged. These results are not a claim of zero violations in every condition."
        ]
      },
      {
        "category": "experience",
        "title": "Planning checks and mobile supervision",
        "points": [
          "Configured collision objects and contact permissions in MoveIt, including fixing a missing touch link on the UR3e.",
          "Used LiDAR and odometry for mobile safety supervision: stop on hole detection, resume after a delay, then stop permanently after repeated detections. The TurtleBot3 RL setup also used a LiDAR override below 0.25 m."
        ]
      },
      {
        "category": "knowledge",
        "title": "Barrier functions and optimisation",
        "points": [
          "A barrier h(q) ≥ 0 represents a safe set. A quadratic programme seeks the closest admissible command subject to a condition such as ḣ ≥ −αh.",
          "The objective determines where corrections occur: joint-space weights preserve joint velocities; operational-space weights prioritise the gripper motion.",
          "The gain, collision geometry and constraints affect the safety margin and feasible motion. Formal guarantees depend on model assumptions, feasibility and how the controller is implemented in time."
        ]
      },
      {
        "category": "knowledge",
        "title": "Limits of a safety layer",
        "points": [
          "A geometric filter can only constrain hazards represented in its model. Calibration errors, latency, discretisation and unmodelled obstacles still matter.",
          "Motion planning checks a proposed path; online filtering adjusts commands during execution. Neither a collision check nor a research safety filter is a safety certification."
        ]
      },
      {
        "category": "current",
        "title": "Visual-servoing checks on the UR3e",
        "points": [
          "The bottle project includes MoveIt self-collision checking in the PBVS loop. Initial real-robot trials reached the camera target pose within 2 mm using an ArUco cube.",
          "The next step is to extend the perception-to-motion chain to the bottle cap while retaining collision checks. Grasping and unscrewing remain upcoming work."
        ]
      },
      {
        "category": "research",
        "title": "Safety around learned policies",
        "points": [
          "I want to study how uncertainty in perception and control delay should influence margins, fallback behaviours and intervention rates.",
          "Another future direction is evaluating safety filters around imitation-learned or VLA-generated actions, including infeasible requests and task failures. I have not yet implemented this combination."
        ]
      }
    ]
  },
  {
    "lead": "Making perception, learning, planning and hardware work together through explicit interfaces and measured system behaviour.",
    "topics": [
      {
        "category": "experience",
        "title": "Modular integration at MIRMI",
        "points": [
          "Connected a perception network to separate search and reach policies. Defined what each module observes and used a validation gate before the reaching arm moves.",
          "Matched the training action limits to deployment: a safe joint box using 0.9 of the URDF range. A consistency check agreed to 10⁻⁹.",
          "Modelled the deployment interface with gain 5 and a 0.15 rad/s clamp. The simulated and deployment step responses agreed within 4.9% on rise time."
        ]
      },
      {
        "category": "experience",
        "title": "Planning, navigation and hardware debugging",
        "points": [
          "Defined five camera viewpoints around a shoe in its own frame and planned with MoveIt 2: four were reached on the real UR3e, versus three in simulation.",
          "Used Cartographer and AMCL, and compared NavFn/SmacPlanner2D with DWB, Regulated Pure Pursuit and MPPI in Nav2.",
          "Resolved hardware integration failures involving a missing world → base_link transform, contact permissions and the table height in the planning scene."
        ]
      },
      {
        "category": "knowledge",
        "title": "Interfaces and coordinate frames",
        "points": [
          "A robot interface needs explicit units, frames, timestamps, action limits and update rates. Compatible message types alone do not ensure compatible behaviour.",
          "Forward and inverse kinematics connect joint configurations to tool poses; planning adds collision constraints, and trajectory execution adds timing and hardware limits."
        ]
      },
      {
        "category": "knowledge",
        "title": "Simulation as an engineering model",
        "points": [
          "A useful digital twin reproduces the properties relevant to the task: geometry, sensing, actuation and timing. Validate those properties against hardware measurements.",
          "Separate errors in perception, frames, planning and execution so that a successful end-to-end demo does not hide a fragile module."
        ]
      },
      {
        "category": "current",
        "title": "Coordinating the bottle-opening system",
        "points": [
          "Coordinating a team of five and maintaining the shared codebase, task board and progress reporting.",
          "Building the shared ROS 2 perception pipeline and tools used by the servoing groups: camera overlays, colour tuning, a project dashboard and a live RViz robot view.",
          "Integration is progressing from marker-based PBVS to cap-based servoing, then grasping and unscrewing."
        ]
      },
      {
        "category": "research",
        "title": "Embodied AI as a complete system",
        "points": [
          "I want to explore how language-conditioned policies can fit into a robot system with explicit perception interfaces, motion limits and recovery behaviours.",
          "Future evaluations would separate task success, generalisation, latency and safety interventions. Imitation learning and VLA integration are directions to explore, rather than completed deployments."
        ]
      }
    ]
  }
];

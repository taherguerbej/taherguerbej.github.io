import { EDUCATION, EXPERIENCES } from "@/constants/experience-constants";
import { FOCUS_AREAS } from "@/constants/focus-constants";
import {
  FLIP_WORDS,
  HERO_AVAILABILITY,
  HERO_LOCATION,
  HERO_ROLE,
  HERO_TAGLINE,
  JOURNEY,
  STATS,
} from "@/constants/hero-constants";
import { MY_PROJECTS, OTHER_PROJECTS } from "@/constants/projects-constants";
import {
  LANGUAGES,
  SKILL_CHIPS,
  SKILL_GROUPS,
} from "@/constants/skills-constants";
import {
  AVAILABILITY,
  CV_FILE_NAME,
  CV_URL,
} from "@/constants/social-constants";
import { type SiteContent } from "@/types/i18n-types";

/** English site: the constants files are the English source. */
export const EN: SiteContent = {
  locale: "en",
  hero: {
    role: HERO_ROLE,
    location: HERO_LOCATION,
    tagline: HERO_TAGLINE,
    availability: HERO_AVAILABILITY,
    relocation: "Open to relocation",
    flipWords: FLIP_WORDS,
  },
  stats: STATS,
  journey: JOURNEY,
  projects: MY_PROJECTS,
  otherProjects: OTHER_PROJECTS,
  focusAreas: FOCUS_AREAS,
  experiences: EXPERIENCES,
  education: EDUCATION,
  skillGroups: SKILL_GROUPS,
  skillChips: SKILL_CHIPS,
  languages: [...LANGUAGES],
  cv: { url: CV_URL, fileName: CV_FILE_NAME },
  ui: {
    nav: [
      { label: "About", href: "#about" },
      { label: "Focus", href: "#focus" },
      { label: "Projects", href: "#work" },
      { label: "Experience", href: "#experience" },
      { label: "Skills", href: "#skills" },
      { label: "Contact", href: "#contact" },
    ],
    toggleMenu: "Toggle menu",
    switchLanguage: "Lire en français",
    downloadCv: "View Resume",
    viewProjects: "View Projects",
    seeProjects: "See projects",
    scroll: "Scroll",
    scrollDown: "Scroll down",
    robotThanks: "Thanks for the visit!",
    loading: "Loading",
    loaderTagline: "Robotics & Mechatronics · Perception · Planning · Control",
    about: {
      eyebrow: "About",
      title: { lead: "Building robots that", accent: "see, decide and move safely." },
      whoIAm: "Who I Am",
      portraitAlt: "Portrait of Taher Guerbej",
      bio: [
        "I am a final-year Master's student in **Robotics and Mechatronics Engineering**, pursuing a double-degree program and currently studying at SIGMA Clermont.",
        "I am passionate about **Physical AI and robot learning**, with the ambition of developing intelligent, adaptable and reliable robotic systems by combining learning-based approaches, robotic perception and control. My goal is to bridge advances in artificial intelligence with real-world robotic applications, particularly to solve industrial automation challenges that are difficult to address using traditional robotic programming approaches.",
        "My experience includes robot learning, active perception and safe bimanual manipulation, combining reinforcement learning, RGB-D perception, simulation and real-world robotic experiments. I have also worked on vision-guided industrial inspection, autonomous navigation, motion planning and robotic safety.",
        "I am currently working on perception-based robotic manipulation, exploring computer vision, pose estimation and visual servoing through an assistive bottle-opening application using a UR3e robot.",
        "Seeking a **six-month final-year internship** in Physical AI, robot learning or robotic perception, starting on 15 March 2027.",
      ],
      toolkit: "Toolkit",
    },
    focus: {
      eyebrow: "My focus",
      title: { accent: "AI", lead: "at the core of robotics" },
      intro:
        "Building intelligent, reliable robots with passion, by combining AI with perception, control, planning and real-world integration.",
      appliedIn: "Applied in",
      categories: {
        experience: "Hands-on experience",
        knowledge: "Technical knowledge",
        current: "Current work",
        research: "Research interests & future directions",
      },
      explore: "Explore",
      close: "Close",
      secret: {
        eyebrow: "Secret component",
        title: "What powers the rest",
        text: "Enthusiasm, curiosity, motivation, creativity and a love of problem solving: a drive toward innovation, and toward industrial and medical automation challenges that feel impossible with traditional methods.",
        traits: ["Enthusiasm", "Curiosity", "Motivation", "Creativity", "Problem solving"],
        reveal: "Reveal",
      },
    },
    projects: {
      eyebrow: "Selected projects",
      title: {
        lead: "Research and engineering work,",
        accent: "in simulation and on real robots.",
      },
      hint: ["Scroll", "Pinned"],
      readCaseStudy: "Read case study",
      caseStudy: "Case study",
      more: "More academic projects",
      badgeSimulation: "Simulation",
      badgeRealRobot: "Real robot",
      badgeVideo: "Video",
      badgeResult: "Result",
      mediaSoon: "Media coming soon",
      whatIDid: "What I did",
      subProject: "Sub-project",
      moreMedia: "More media",
      credits: "Credits:",
      close: "Close",
      enlarge: "View full size",
    },
    experience: {
      eyebrow: "Experience",
      title: { lead: "From the shop floor", accent: "to a robotics research lab." },
    },
    education: {
      eyebrow: "Education",
      title: { lead: "A double degree", accent: "across two countries." },
    },
    skills: {
      eyebrow: "Skills & tools",
      title: { lead: "The toolkit behind", accent: "the projects." },
      languages: "Languages",
    },
    contact: {
      eyebrow: "Contact",
      title: { lead: "Looking for a PFE intern", accent: "in robotics?" },
      intro:
        "I'm available for a 6-month final-year internship from 15 March 2027. Email is the quickest way to reach me.",
      email: "Email",
      basedIn: "Based in",
      cvEyebrow: "PFE internship 2027",
      cvTitle: "Everything on one page.",
      cvText:
        "My CV in English (PDF), with the details of each project and internship.",
      facts: [
        { label: "Start", value: AVAILABILITY.start },
        { label: "Duration", value: AVAILABILITY.duration },
        { label: "Interests", value: AVAILABILITY.interests },
        { label: "Languages", value: "English, French (fluent) · German intermediate" },
      ],
      sendEmail: "Send an email",
    },
    footer: {
      reachMe: "Reach me at",
      builtOn: "Built on",
      template: "Hasnain Irfan's 3D portfolio template",
    },
  },
};

export const STATUS_LABELS = {
  en: { Completed: "Completed", Ongoing: "Ongoing" },
  fr: { Completed: "Terminé", Ongoing: "En cours" },
} as const;

import { MY_PROJECTS } from "@/constants/projects-constants";
import { SKILL_CHIPS, SKILL_GROUPS } from "@/constants/skills-constants";
import { FOCUS_AREAS } from "@/constants/focus-constants";
import { FOCUS_DETAILS_FR } from "@/content/focus-fr";
import { type SiteContent } from "@/types/i18n-types";
import { type Project } from "@/types/portfolio-types";

/**
 * French site. Facts must stay identical to the English constants: only
 * the wording changes. Media paths, tags and accents are reused from the
 * English objects, so a new clip only needs adding in one place.
 */

const [MIRMI, BOTTLE, REMAIN, RL, PFR] = MY_PROJECTS;

/** Technical terms that get a French name in tags and skill lists. */
const TERMS: Record<string, string> = {
  "Control barrier functions": "Fonctions barrières de contrôle",
  "Hand-eye calibration": "Calibration main-œil",
  "Visual servoing (PBVS/IBVS)": "Asservissement visuel (PBVS/IBVS)",
  "Reinforcement learning (PPO, DQN)": "Apprentissage par renforcement (PPO, DQN)",
  "Reinforcement learning": "Apprentissage par renforcement",
  "Deep learning": "Apprentissage profond",
  Kinematics: "Cinématique",
  Assembly: "Assembleur",
  "Robot learning": "Apprentissage robotique",
  Robotics: "Robotique",
  Hardware: "Matériel",
  Programming: "Programmation",
  Tools: "Outils",
  "CAN bus": "Bus CAN",
};

const term = (text: string) => TERMS[text] ?? text;

/** Same media as the English page, picked by file name. */
const pick = (project: Project, file: string) =>
  project.gallery!.find((m) => m.src.endsWith(file))!;

/** Same links as the English page, with French labels. */
const frLinks = (project: Project, labels: string[]) =>
  project.links?.map((link, index) => ({ ...link, label: labels[index] }));

const REPORT_EN = "(PDF, en anglais)";

const FOCUS_KEYWORDS_FR = [
  ["PPO", "Isaac Lab", "DQN"],
  ["RGB-D", "LiDAR", "Fusion de capteurs", "Calibration main-œil"],
  ["Fonctions barrières de contrôle", "Asservissement visuel", "Évitement des collisions"],
  ["Conception modulaire", "MoveIt 2", "Nav2", "ROS 2"],
];

const projects: Project[] = [
  {
    ...MIRMI,
    title: "Perception active pour la manipulation à deux bras",
    category: "Stage de recherche · MIRMI, TU Munich",
    period: "Mai - sept. 2026",
    description:
      "Deux bras robotiques travaillent en équipe : l'un déplace une caméra au poignet pour trouver une cible cachée derrière des feuilles, l'autre l'atteint, et un filtre de sécurité vérifie chaque commande avant qu'elle n'arrive aux moteurs.",
    subDescription: [
      "Développement d'un filtre de sécurité à 12 ddl pour deux bras (fonctions barrières de contrôle) sur deux AgileX Piper, exécuté à 100 Hz entre chaque politique de commande (policy) et les moteurs.",
      "Essais sur les robots réels : une trajectoire RL rejouée s'est terminée à moins de 0,002 rad, et un jumeau simulé a reproduit le matériel à 0,033 rad près.",
      "Création d'une tâche Isaac Lab où un bras équipé d'une caméra au poignet (eye-in-hand) cherche une cible cachée par des feuilles et l'autre bras l'atteint ; une politique unique pour les deux bras, trop fragile, a été remplacée par deux politiques PPO distinctes de recherche et d'atteinte.",
      "Entraînement d'un module de vision supervisé (tête de détection de points clés + distance mesurée) : erreur 3D médiane de 1,67 mm en simulation, 13,6 fois plus faible qu'avec une régression directe.",
      "Intégration de la chaîne complète recherche-atteinte en simulation : toutes les cibles atteintes sans occlusion, et 50 % de cibles atteintes en plus sous occlusion grâce à la mémoire des vues précédentes.",
      "Mise en service d'une caméra stéréo ZED X sur Jetson Orin avec ROS 2 (profondeur à moins de 1 cm d'une référence mesurée au mètre ruban).",
    ],
    tags: MIRMI.tags.map(term),
    media: MIRMI.media && {
      ...MIRMI.media,
      alt: "Deux bras robotiques AgileX Piper réels qui se déplacent parmi les feuilles d'une plante au laboratoire MIRMI, avec une petite cible jaune dans le feuillage.",
      caption:
        "Robots réels : les deux bras AgileX Piper du MIRMI travaillent parmi les feuilles d'une plante, avec une cible jaune dans le feuillage.",
    },
    gallery: [
      {
        ...pick(MIRMI, "active-search.mp4"),
        alt: "Robot à deux bras simulé : une caméra au poignet cherche une balle rouge parmi des feuilles, puis le second bras l'atteint.",
        caption:
          "Simulation (Isaac Sim) : le bras caméra cherche la cible rouge, puis l'autre bras l'atteint. À gauche : vue extérieure. À droite : caméra au poignet.",
      },
      {
        ...pick(MIRMI, "dual-piper-lab.mp4"),
        alt: "Vidéo au téléphone des deux bras Piper noirs sur un établi du MIRMI, qui bougent en même temps.",
        caption:
          "Robots réels (vidéo au téléphone) : les deux bras Piper bougent ensemble sur l'établi du MIRMI. Une personne à l'arrière-plan est floutée.",
      },
      {
        ...pick(MIRMI, "isaaclab-parallel-envs.mp4"),
        alt: "De nombreuses copies de la même scène simulée à deux bras sur un sol quadrillé gris ; dans chacune, les bras blancs se dirigent vers leur propre cible, marquée par de petits axes colorés.",
        caption:
          "Simulation (Isaac Lab) : de nombreuses copies de la scène tournent en même temps, comme pendant l'entraînement PPO (4 096 en parallèle sur un seul GPU d'ordinateur portable). Ici : la politique d'atteinte entraînée, chaque copie avec sa propre cible aléatoire.",
      },
      {
        ...pick(MIRMI, "dual-piper-lab-bench.jpg"),
        alt: "Les deux bras AgileX Piper noirs côte à côte sur un établi en bois, dans la cage grillagée du laboratoire MIRMI, à côté d'une plante en pot et d'une affiche du MIRMI.",
        caption:
          "Robots réels : le banc à deux bras Piper sur son établi au MIRMI, à côté de la plante qui sert de scène feuillue.",
      },
    ],
    subprojects: [
      {
        ...MIRMI.subprojects![0],
        title: "Filtre de sécurité pour deux bras (OSCBF)",
        description:
          "Une couche de sécurité entre chaque politique de commande et les moteurs : elle ne modifie une commande que du strict nécessaire pour respecter les limites articulaires et éviter les collisions.",
        bullets: [
          "Filtre à fonctions barrières de contrôle à 12 ddl pour deux bras AgileX Piper, exécuté à 100 Hz.",
          "Contraintes de limites articulaires, de table, d'auto-collision et de collision entre les bras.",
          "Exécuté sur les robots réels, entre la politique apprise et les moteurs.",
          "Modèle de collision de 17 sphères par bras, soit 289 barrières entre les bras ; le filtre résout le problème pour les deux bras en 0,13 ms par pas de commande.",
          "En simulation avec une politique aléatoire : les pas en violation sont passés de 1 156 à 10 (sur 1 200), les pas à l'intérieur d'une boîte-obstacle de 579 à 0 (sur 600), et les deux bras, qui se heurtent sans le filtre, ne se sont jamais touchés ; 99,4 % des commandes sûres sont passées sans modification.",
          "Deux modes de sortie avec les mêmes barrières : les vitesses articulaires les plus proches (utilisé sur le banc), ou le mouvement de pince le plus proche, qui garde la pince à moins de 0,2 cm de sa ligne commandée.",
        ],
        media: MIRMI.subprojects![0].media && {
          ...MIRMI.subprojects![0].media,
          alt: "Deux simulations côte à côte des deux bras Piper qui se balancent l'un vers l'autre avec les mêmes commandes. À gauche, filtre désactivé : les bras se heurtent, les segments en contact deviennent rouges et un bandeau COLLISION apparaît. À droite, filtre activé : les bras s'arrêtent avant de se toucher.",
          caption:
            "Simulation (PyBullet), vitesse réelle : les deux côtés reçoivent les mêmes commandes sinusoïdales à phases aléatoires, qui balancent les bras l'un vers l'autre. Filtre désactivé (à gauche) : les bras se heurtent, 3,3 s de contact sur 16 s, segments en contact en rouge. Filtre activé (à droite) : aucun contact, et les bras restent toujours à au moins 3 cm l'un de l'autre.",
        },
        credit:
          "Construit sur les bibliothèques open source OSCBF et CBFpy de Daniel Morton et Marco Pavone (Stanford ASL, licence MIT). Ma part : les modèles du Piper et des deux bras, les contraintes et le déploiement.",
      },
      {
        ...MIRMI.subprojects![1],
        title: "Perception : de la caméra au réseau",
        description:
          "Un petit réseau trouve la cible dans l'image RGB-D de la caméra au poignet ; la géométrie transforme ce pixel en direction et en distance, et un critère de validation décide quand le bras d'atteinte peut s'y fier.",
        bullets: [
          "Jumeau simulé de la caméra ZED X au poignet : même champ de vision (224 × 126 à 52,64°), même support et même boîtier, après correction d'une première version où le support regardait à 90° de la bonne direction et où le boîtier occupait 61,6 % de l'image.",
          "Étiquettes exprimées dans le repère de la caméra, pour que l'erreur de calibration main-œil n'entre pas dans le réseau ; 5 000 images simulées, avec n'importe quel roulis de la caméra.",
          "CNN supervisé (5 couches, 407 k paramètres) qui prédit un point clé (softmax spatial) et une confiance ; la distance est lue dans l'image de profondeur autour de ce pixel.",
          "Erreur 3D médiane de 1,67 mm, contre 22,6 mm en régressant directement (x, y, z).",
          "Critère de validation pour le bras d'atteinte : confiance ≥ 0,90, cible à au moins 20 px du bord de l'image et aucun bras sur la ligne de visée, stable pendant 10 images. Précision des détections confiantes : 1,000 en simulation.",
        ],
        media: MIRMI.subprojects![1].media && {
          ...MIRMI.subprojects![1].media,
          alt: "Recherche simulée où la cible est cachée derrière des feuilles : le bras caméra regarde autour de lui jusqu'à ce que le réseau trouve la balle rouge, puis l'autre bras l'atteint. Vue extérieure à gauche, caméra au poignet à droite, avec l'estimation du réseau à côté de la position réelle.",
          caption:
            "Simulation (Isaac Sim), vitesse ×2 : la cible est cachée derrière des feuilles. Le bras caméra cherche jusqu'à ce que le réseau la trouve (croix cyan = estimation du réseau, anneau jaune = position réelle), puis l'autre bras l'atteint.",
        },
      },
    ],
    credits: [
      "Filtre de sécurité construit sur OSCBF / CBFpy (D. Morton, M. Pavone, Stanford ASL).",
    ],
    links: frLinks(MIRMI, [`Rapport de stage ${REPORT_EN}`, "Code (GitHub)"]),
  },
  {
    ...BOTTLE,
    title: "Ouverture de bouteille assistée par asservissement visuel avec un UR3e",
    category: "Projet de groupe · SIGMA Clermont (Projet-3A)",
    period: "Depuis oct. 2026",
    team: "Équipe de 5 étudiants · coordinateur du projet",
    description:
      "Un UR3e équipé d'une caméra au poignet aidera une personne qui ne peut se servir que d'une main à ouvrir une bouteille : repérer la bouteille et son bouchon, les suivre par asservissement visuel, puis saisir et dévisser le bouchon.",
    subDescription: [
      "Coordination de l'équipe (réunions hebdomadaires, tableau des tâches, rapports d'étape aux professeurs) et maintenance du code commun.",
      "Pipeline de perception commun sous ROS 2 avec une Intel RealSense D435 : détection ArUco à 60 Hz avec raffinement sous-pixel des coins, utilisée par les deux groupes d'asservissement.",
      "Détecteur de bouchon hybride couleur-géométrie (régions HSV + ajustement d'ellipse sur le bord du bouchon) : 169 images de test correctes sur 175 (97 %), contre 157 (90 %) avec la couleur seule, et aucune fausse détection sur 59 images sans bouchon.",
      "Estimation de pose 3D à partir du marqueur (PnP avec raffinement non linéaire) et évaluation de la robustesse, de la fréquence et de la latence.",
      "Premiers essais d'asservissement PBVS en boucle fermée sur l'UR3e réel avec un cube ArUco : la caméra a atteint sa pose cible à 2 mm près, avec une vérification d'auto-collision MoveIt qui arrêtait le bras avant tout contact prévu.",
      "Tableau de bord du projet (React, TypeScript) et outils pour l'équipe (visualiseur caméra avec les détections, réglage des couleurs, jumeau numérique sous RViz), améliorés à partir des retours des coéquipiers.",
      "Suite : asservissement sur le bouchon lui-même, puis saisie et dévissage ; un détecteur de bouchon par apprentissage profond est en cours de développement, pour être comparé aux méthodes classiques sur les mêmes images de test.",
    ],
    tags: BOTTLE.tags.map(term),
    media: BOTTLE.media && {
      ...BOTTLE.media,
      alt: "À gauche : bras UR3e réel au-dessus d'un damier pendant qu'une main déplace un cube ArUco. À droite : l'image de la caméra au poignet avec le marqueur détecté, le bras dans RViz et le panneau d'état de l'asservissement.",
      caption:
        "Robot réel : premiers essais PBVS. À gauche : l'UR3e suit le cube ArUco déplacé à la main. À droite : l'écran pendant un essai : image de la caméra au poignet avec le marqueur détecté (en haut), état du robot en direct dans RViz et état de l'asservissement (en bas). Les deux côtés ne sont pas synchronisés. Vitesse ×1,5.",
    },
    gallery: [
      {
        ...pick(BOTTLE, "pbvs-real-robot.mp4"),
        alt: "Bras UR3e réel avec une caméra et une pince au-dessus d'un damier ; une main déplace un cube marqué d'un ArUco et le bras le suit.",
        caption:
          "Robot réel (vidéo au téléphone) : essai PBVS avec un cube ArUco. Le cube est déplacé à la main et l'UR3e garde sa caméra centrée au-dessus. Vitesse réelle.",
      },
      {
        ...pick(BOTTLE, "pbvs-camera-status.mp4"),
        alt: "Image de la caméra au poignet : un cube ArUco sur un damier avec sa pose détectée dessinée dessus, à côté de l'état du contrôleur en direct : erreur en millimètres, état armé et vérification de collision.",
        caption:
          "Robot réel (enregistrement d'écran) : l'image de la caméra au poignet avec la pose détectée du cube, et l'état du contrôleur en direct. L'essai se termine aligné à 2 mm près et l'asservissement se désarme de lui-même. Vitesse ×1,5.",
      },
      {
        ...pick(BOTTLE, "pbvs-rviz.mp4"),
        alt: "Vue RViz du modèle de l'UR3e avec sa caméra et sa pince, et un petit cube ArUco sur la grille en dessous ; le bras bouge quand le cube bouge.",
        caption:
          "Robot réel (RViz, même essai) : ce n'est pas une simulation. RViz dessine l'UR3e à partir de ses positions articulaires en direct, et le cube là où la caméra le détecte. Vitesse ×1,5.",
      },
      {
        ...pick(BOTTLE, "cap-detection-distractors.jpg"),
        alt: "Vue de dessus d'un bouchon bleu dont le bord est ajusté par une ellipse cyan ; une trousse bleue et une souris bleue à côté sont rejetées.",
        caption:
          "Image réelle (D435) : le détecteur hybride choisit le bouchon (bord en cyan) et rejette les objets de la même couleur (trousse, souris).",
      },
    ],
    links: frLinks(BOTTLE, ["Code de l'équipe (GitHub)"]),
  },
  {
    ...REMAIN,
    title: "Projet REMAIN : inspection de chaussures guidée par vision avec un UR3e",
    category: "Projet de groupe · REMAIN (Interreg Sudoe)",
    team: "Équipe de 8 étudiants",
    description:
      "Un UR3e équipé d'une caméra RealSense au poignet localise une chaussure, place la caméra à plusieurs points de vue autour d'elle sans collision et la photographie pour détecter les défauts : d'abord sous Gazebo, puis sur le robot réel.",
    subDescription: [
      "Développement d'une simulation d'inspection sur UR3e avec ROS 2, Gazebo, URDF/XACRO et MoveIt 2.",
      "Planification de trajectoires sans collision pour plusieurs points de vue de caméra.",
      "Participation au déploiement sim-to-real sur un UR3e réel.",
      "Intégration de la localisation par caméra de profondeur RealSense et de la calibration main-œil.",
      "Chaîne ROS 2 avec un U-Net pour la segmentation des défauts et un CNN pour la classification trous/rayures.",
    ],
    links: frLinks(REMAIN, [`Rapport de projet ${REPORT_EN}`, "Code (GitHub)"]),
    tags: REMAIN.tags.map(term),
    media: REMAIN.media && {
      ...REMAIN.media,
      alt: "À gauche : UR3e réel avec une caméra RealSense au poignet, qui se déplace autour d'une chaussure noire au laboratoire. À droite : la simulation, avec RViz en haut et Gazebo avec l'image de la caméra en direct en bas.",
      caption:
        "À gauche, robot réel : l'UR3e déplace sa caméra au poignet entre les points de vue d'inspection autour de la chaussure. À droite, simulation : RViz (en haut) et Gazebo avec l'image de la caméra (en bas). Deux essais distincts, non synchronisés ; simulation à vitesse ×1,5.",
    },
    gallery: [
      {
        ...pick(REMAIN, "shoe-inspection-sim-window.mp4"),
        alt: "Enregistrement d'écran : RViz montre le modèle de l'UR3e à gauche ; à droite, Gazebo avec le robot sur une table et l'image de la chaussure vue par la caméra au poignet.",
        caption:
          "Simulation : l'UR3e déplace sa caméra au poignet d'un point de vue à l'autre autour de la chaussure. À gauche : RViz. À droite : Gazebo, avec l'image de la caméra en direct dans le panneau latéral. Vitesse ×1,5.",
      },
      {
        ...pick(REMAIN, "sim-captured-viewpoints.jpg"),
        alt: "Trois images simulées d'une chaussure sombre prises par la caméra : vue de dessus, de l'avant gauche et du côté droit.",
        caption:
          "Simulation (Gazebo) : trois des cinq points de vue atteints et photographiés par la caméra au poignet (dessus, avant gauche, côté droit).",
      },
      {
        ...pick(REMAIN, "viewpoints-follow-shoe.jpg"),
        alt: "Quatre vues 3D d'un modèle de chaussure en forme de boîte entouré de cinq cônes colorés ; d'une vue à l'autre, la chaussure est déplacée et tournée et les cônes la suivent.",
        caption:
          "Simulation : les cinq points de vue sont définis dans le repère de la chaussure ; ils se déplacent et tournent donc avec elle (ici décalée jusqu'à 0,2 m et tournée de 52°).",
      },
      {
        ...pick(REMAIN, "handeye-calibration.jpg"),
        alt: "À gauche : image caméra d'un marqueur ArUco sur une boîte en carton. À droite : la fenêtre de calibration easy_handeye2 avec la méthode de Tsai-Lenz sélectionnée et une translation calculée.",
        caption:
          "Robot réel : calibration main-œil (caméra au poignet). À gauche : la caméra au poignet voit le marqueur ArUco. À droite : résolution par easy_handeye2 avec la méthode de Tsai-Lenz.",
      },
      {
        ...pick(REMAIN, "segmentation-front.jpg"),
        alt: "Vue de face d'une chaussure noire usée posée sur une boîte, avec la zone abîmée le long de l'avant de la semelle surlignée en bleu.",
        caption:
          "Segmentation des défauts (U-Net, en bleu), photo prise au smartphone, vue de face : les dommages le long de la semelle sont nettement délimités.",
      },
      {
        ...pick(REMAIN, "segmentation-smartphone.jpg"),
        alt: "Vue de côté de la chaussure noire usée au laboratoire, avec la semelle abîmée surlignée en bleu.",
        caption:
          "Photo prise au smartphone, vue de côté : la semelle défectueuse est segmentée. Sur les images de la caméra du robot, le même modèle a échoué (point de vue et éclairage différents).",
      },
    ],
    subprojects: [
      {
        ...REMAIN.subprojects![0],
        title: "De la simulation à l'UR3e réel",
        description:
          "Second semestre : la chaîne simulée a été transférée sur un UR3e réel, avec une Intel RealSense D435 montée au poignet (ROS 2 Humble, MoveIt 2).",
        bullets: [
          "Calibration main-œil (caméra au poignet) avec un marqueur ArUco et la méthode de Tsai-Lenz (easy_handeye2). Un premier résultat, physiquement impossible, a été rejeté : il venait de mauvais paramètres du marqueur.",
          "Localisation de la chaussure à partir de l'image de profondeur : estimation du plan de la table, masque de l'objet, filtrage des contours, puis projection en position 3D et en lacet.",
          "Cinq points de vue sur un dôme elliptique autour de la chaussure, avec la caméra tournée vers elle à chaque fois ; table, chaussure et boîtier de la caméra déclarés comme objets de collision ; planification RRT* à 15 % de la vitesse maximale.",
          "L'orientation de la caméra est calculée à chaque point de vue pour qu'elle regarde la chaussure de face, en corrigeant le décalage d'environ 90° de son montage sur le poignet.",
          "Résultat : 4 points de vue sur 5 photographiés sur le robot réel (3 sur 5 en simulation, à cause de la portée de 500 mm du bras).",
          "Problèmes trouvés et corrigés sur le robot réel : une transformation world → base_link manquante, une auto-collision due à un lien de contact (touch link) manquant, et des échecs de cinématique inverse sur les poses latérales, dus à la table placée sous le plan de fixation du robot.",
          "Nœud de détection des défauts : un U-Net segmente les dommages et un CNN classe chaque zone en trou ou en rayure. Fiable sur des photos prises au smartphone ; sur les images du robot, les résultats baissent à cause des changements de point de vue et d'éclairage, d'où l'étape suivante : l'entraîner sur des images de la caméra du robot.",
        ],
        credit:
          "Résultat d'équipe (8 étudiants, Clermont Auvergne INP SIGMA), rapport d'avril 2026.",
      },
    ],
  },
  {
    ...RL,
    title: "Apprentissage par renforcement pour l'évitement d'obstacles",
    category: "Projet de cours · SIGMA Clermont",
    description:
      "Apprendre à un TurtleBot3 à éviter les obstacles à partir de ses seules mesures LiDAR, en comparant trois familles d'algorithmes d'apprentissage par renforcement sous ROS 2 et Gazebo.",
    subDescription: [
      "Intégration du TurtleBot3 Burger simulé (ROS 2 Humble, Gazebo) dans un environnement Gymnasium personnalisé : commandes de vitesse, topics LiDAR et odométrie, et réinitialisations de la simulation.",
      "Formulation du problème d'apprentissage : 24 mesures LiDAR normalisées comme état, cinq commandes de mouvement discrètes, et une récompense pour le mouvement libre avec une pénalité qui augmente près des obstacles et en cas de collision.",
      "Implémentation de REINFORCE, DQN et Advantage Actor-Critic (A2C) avec PyTorch, et comparaison dans le même environnement et avec la même récompense.",
      "Amélioration de DQN en quatre versions : suppression d'un contournement de la récompense (reward hacking : tourner sur place) par mise en forme de la récompense, passage au Double DQN avec un réseau plus profond et une perte de Huber, puis ajout d'une sécurité LiDAR prioritaire qui fait tourner le robot vers le côté le plus dégagé sous 0,25 m.",
      "Ajout de l'estimation d'avantage généralisée (GAE) à A2C, et entraînement plus robuste : une réinitialisation sûre qui ne fait jamais apparaître le robot en collision, et des points de sauvegarde choisis sur la moyenne glissante de la récompense.",
      "Résultat : le DQN final arrive en tête de l'évaluation, avec environ deux fois la récompense moyenne de REINFORCE (307 contre 155) et deux fois la durée de survie (244 contre 128 pas).",
      "Limite : chaque épisode d'évaluation se terminait encore par une collision après 500 à 1 500 épisodes d'entraînement sur CPU ; un entraînement plus long et PPO ou SAC sont les prochaines étapes.",
    ],
    links: frLinks(RL, [`Rapport de projet ${REPORT_EN}`, "Code (GitHub)"]),
    tags: RL.tags.map(term),
    media: RL.media && {
      ...RL.media,
      alt: "Vue de dessus d'un TurtleBot3 simulé qui roule entre des cylindres blancs dans une arène hexagonale, avec son balayage LiDAR dessiné en éventail bleu.",
      caption:
        "Simulation (Gazebo) : le TurtleBot3 roule entre les obstacles ; l'éventail bleu est son balayage LiDAR.",
    },
    gallery: [
      {
        ...pick(RL, "gazebo-arena.jpg"),
        alt: "Vue Gazebo d'une arène hexagonale avec des blocs verts aux coins et des cylindres blancs comme obstacles ; les rayons LiDAR du robot s'étendent en éventail bleu.",
        caption:
          "Simulation (Gazebo) : l'arène d'entraînement. Les cylindres blancs sont les obstacles ; les rayons bleus sont le balayage LiDAR à 360° dont l'agent apprend.",
      },
      {
        ...pick(RL, "training-comparison.jpg"),
        alt: "Quatre graphiques de la récompense par épisode sur 500 épisodes pour REINFORCE, DQN et Actor-Critic, et une superposition de leurs moyennes glissantes.",
        caption:
          "Simulation : récompense d'entraînement sur 500 épisodes pour les premières versions de REINFORCE, DQN et A2C, avant les améliorations décrites plus haut ; en bas à droite, leurs moyennes glissantes superposées.",
      },
    ],
  },
  {
    ...PFR,
    title: "Détection de frontières et commande de sécurité pour un robot mobile",
    category: "Projet PFR · simulation ROS 2",
    description:
      "Un robot mobile patrouille dans une zone délimitée et doit s'arrêter avant les trous et les rebords donnant sur le vide ; il s'appuie sur le LiDAR et l'odométrie pour la supervision de sécurité, et sur le SLAM pour la cartographie.",
    subDescription: [
      "Supervision de sécurité sous ROS 2 à partir du LiDAR et de l'odométrie : le robot s'immobilise quand il détecte un trou, repart après un temps d'attente et s'arrête définitivement après des détections répétées.",
      "Grille d'occupation SLAM et raffinement des frontières par fichiers CSV.",
      "Stratégie de patrouille circulaire, adaptée après l'analyse des premiers résultats.",
      "Analyse des limites de Nav2 pour cette tâche.",
    ],
    links: frLinks(PFR, [
      `Rapport de projet ${REPORT_EN}`,
      `Annexe SLAM ${REPORT_EN}`,
      "Code (GitHub)",
    ]),
    tags: PFR.tags.map(term),
    media: PFR.media && {
      ...PFR.media,
      alt: "Robot mobile simulé qui patrouille dans une zone fermée par des murs ; à côté, le journal du détecteur signale les trous un par un, puis un arrêt définitif.",
      caption:
        "Simulation (Gazebo) : le robot patrouille ; chaque trou détecté l'arrête, la patrouille reprend après un temps d'attente et, après plusieurs détections de trous, il s'arrête définitivement (journal à droite).",
    },
    gallery: [
      {
        ...pick(PFR, "slam-mapping.mp4"),
        alt: "Vue RViz d'une carte en grille d'occupation qui s'agrandit pendant que le robot mobile est conduit dans la zone.",
        caption:
          "Simulation (RViz) : la grille d'occupation SLAM se construit pendant que le robot est conduit dans la zone.",
      },
      {
        ...pick(PFR, "boundary-map.png"),
        alt: "Deux graphiques : une frontière bruitée relevée par cartographie manuelle, et le polygone nettoyé après post-traitement.",
        caption:
          "Simulation : frontière relevée par cartographie manuelle (à gauche) et après post-traitement (à droite).",
      },
    ],
  },
];

const FOCUS_TEXT = [
  {
    title: "Apprentissage robotique",
    keywords: FOCUS_KEYWORDS_FR[0],
    details: FOCUS_DETAILS_FR[0],
    description:
      "Entraîner des comportements de robots par apprentissage par renforcement en simulation, et comprendre pourquoi une politique de commande échoue avant de lui faire confiance.",
    bullets: [
      "Politiques PPO de recherche et d'atteinte sous Isaac Lab",
      "Une politique unique et fragile pour deux bras remplacée par des modules séparés",
      "DQN, Policy Gradient et Actor-Critic comparés sur un TurtleBot3",
    ],
    appliedIn: ["MIRMI, TU Munich", "Projet RL TurtleBot3"],
  },
  {
    title: "Perception",
    keywords: FOCUS_KEYWORDS_FR[1],
    details: FOCUS_DETAILS_FR[1],
    description:
      "Transformer les images d'une caméra en positions qu'un robot peut exploiter, des modules de vision appris aux capteurs de profondeur calibrés.",
    bullets: [
      "Module appris points clés + distance : erreur 3D médiane de 1,67 mm (simulation)",
      "Localisation par la profondeur et calibration main-œil sur un UR3e",
      "Caméra stéréo ZED X sur Jetson Orin avec ROS 2",
    ],
    appliedIn: ["MIRMI, TU Munich", "Inspection de chaussures REMAIN"],
  },
  {
    title: "Commande sécurisée",
    keywords: FOCUS_KEYWORDS_FR[2],
    details: FOCUS_DETAILS_FR[2],
    description:
      "Garder les robots dans des limites sûres pendant qu'une politique de commande ou un opérateur les pilote, avec un filtre qui ne modifie les commandes que si nécessaire.",
    bullets: [
      "Filtre de sécurité à fonctions barrières de contrôle pour deux bras Piper, à 100 Hz",
      "Contraintes de limites articulaires, d'auto-collision et de collision entre bras, sur robots réels",
      "Supervision de sécurité par LiDAR pour un robot mobile (simulation)",
    ],
    appliedIn: ["MIRMI, TU Munich", "Projet de détection de frontières"],
  },
  {
    title: "Planification et intégration",
    keywords: FOCUS_KEYWORDS_FR[3],
    details: FOCUS_DETAILS_FR[3],
    description:
      "Relier perception, planification et matériel en un seul système ROS 2 qui fonctionne, d'abord en simulation, puis sur le robot.",
    bullets: [
      "Planification MoveIt 2 sans collision pour plusieurs points de vue de caméra",
      "Cartographie SLAM et analyse des limites de Nav2",
      "Déploiement sim-to-real sur un UR3e réel",
    ],
    appliedIn: ["Inspection de chaussures REMAIN", "Projet de détection de frontières"],
  },
];

const RAW: SiteContent = {
  locale: "fr",
  hero: {
    role: "Élève ingénieur en robotique et mécatronique",
    location: "Clermont-Ferrand, France",
    tagline:
      "Je conçois des robots intelligents qui perçoivent, apprennent et interagissent avec le monde physique.",
    availability: "À la recherche d'un stage de 6 mois · mars 2027",
    relocation: "Ouvert à la mobilité géographique",
    flipWords: [
      "IA physique",
      "Apprentissage robotique",
      "Perception robotique",
      "Manipulation robotique",
      "Commande sûre",
    ],
  },
  stats: [
    { value: "2", label: "Écoles d'ingénieurs (double diplôme)" },
    { value: "4 mois", label: "Stage de recherche à la TU Munich" },
    { value: "Cobots", label: "Pratique des bras collaboratifs UR3e et UR10" },
    { value: "5/51", label: "Rang à l'ENISO" },
    { value: "7/182", label: "Rang au semestre 7 à SIGMA Clermont" },
    { value: "8/175", label: "Rang au semestre 8 à SIGMA Clermont" },
    {
      value: "835",
      logo: "/logos/ets-toeic.png",
      label: "TOEIC Listening & Reading (sur 990) : compréhension orale 435, écrite 400",
      wide: true,
    },
  ],
  journey: [
    { city: "Sousse", country: "Tunisie", label: "ENISO · Mécatronique" },
    {
      city: "Clermont-Ferrand",
      country: "France",
      label: "SIGMA Clermont · Robotique",
    },
    { city: "Munich", country: "Allemagne", label: "MIRMI, TUM · Recherche" },
    {
      city: "Prochaine étape ?",
      country: "Ouvert aux opportunités",
      label: "Stage de fin d'études en robotique · mars 2027",
      upcoming: true,
    },
  ],
  projects,
  otherProjects: [
    {
      title: "Navigation autonome avec Nav2",
      context: "Projet de cours en groupe · simulation",
      period: "2024 - 2025",
      description:
        "Un TurtleBot3 sous Gazebo : cartographie avec Cartographer, localisation avec AMCL, puis comparaison de planificateurs Nav2 (NavFn, SmacPlanner2D) et de contrôleurs (DWB, Regulated Pure Pursuit avant et après réglage, MPPI avec rotation shim et empreinte ajustée).",
      tags: ["ROS 2", "Nav2", "Gazebo", "Cartographer", "AMCL", "TurtleBot3"],
    },
    {
      title: "Navigation autonome d'un MiR100",
      context: "Projet académique",
      description:
        "Navigation autonome d'un robot mobile MiR100 sous Webots, avec LiDAR et vision par ordinateur.",
      tags: ["Webots", "Python", "LiDAR", "Vision par ordinateur"],
    },
    {
      title: "Impression 3D robotisée avec un UR10",
      context: "Projet académique",
      status: "Ongoing",
      description:
        "Intégration d'une tête d'impression 3D sur un bras robotique industriel UR10.",
      tags: ["UR10", "Robotique industrielle", "Impression 3D"],
    },
    {
      title: "Mini-projets de vision par ordinateur",
      context: "Mini-projets de cours",
      description:
        "Un effet de croquis en direct sur le flux d'une webcam, et le comptage de cercles et d'ellipses dans des images.",
      tags: ["OpenCV", "Python", "Jupyter"],
    },
  ],
  focusAreas: FOCUS_AREAS.map((area, index) => ({
    ...area,
    ...FOCUS_TEXT[index],
  })),
  experiences: [
    {
      title:
        "Stagiaire de recherche · Apprentissage robotique à deux bras et perception active",
      job: "MIRMI, Université technique de Munich · Munich, Allemagne",
      url: "https://www.mirmi.tum.de/",
      logo: { src: "/logos/tum.svg", alt: "Logo de l'Université technique de Munich" },
      date: "Mai - sept. 2026",
      contents: [
        "Développement d'un filtre de sécurité pour deux bras (fonctions barrières de contrôle) sur deux AgileX Piper, testé sur les robots réels à 100 Hz.",
        "Création d'une tâche Isaac Lab où un bras caméra cherche une cible cachée et l'autre bras l'atteint, avec des politiques PPO séparées pour la recherche et l'atteinte.",
        "Entraînement d'un module de vision qui localise la cible avec une erreur 3D médiane de 1,67 mm en simulation.",
        "Intégration de la chaîne complète en simulation : 50 % de cibles atteintes en plus sous occlusion grâce à la mémoire des vues précédentes.",
      ],
    },
    {
      title: "Stagiaire · Modélisation et commande d'un bras robotique industriel",
      job: "SZ METAL · Monastir, Tunisie",
      logo: { src: "/logos/sartex-szmetal.png", alt: "Logo du groupe Sartex (SZ METAL)" },
      date: "Juillet 2025",
      contents: [
        "Modélisation et simulation d'un bras robotique (URDF, cinématique).",
        "Développement d'un cadre de commande MATLAB indépendant du robot.",
      ],
    },
    {
      title: "Stagiaire en production",
      job: "Watts Electronics · Monastir, Tunisie",
      logo: { src: "/logos/watts.png", alt: "Logo Watts" },
      date: "Juillet 2024",
      contents: [
        "Processus de production électronique, contraintes qualité et pratiques d'atelier.",
      ],
    },
  ],
  education: [
    {
      title: "Diplôme d'ingénieur en génie mécanique",
      job: "SIGMA Clermont, Clermont Auvergne INP · Clermont-Ferrand, France",
      url: "https://www.sigma-clermont.fr/",
      logo: { src: "/logos/sigma-clermont.svg", alt: "Logo de SIGMA Clermont" },
      date: "2025 - 2027 (prévu)",
      contents: [
        "Spécialisation : Mécanismes et robots innovants (enseignée en anglais), double diplôme avec l'ENISO.",
        "Rang : 7/182 au semestre 7, 8/175 au semestre 8.",
        "Cours principaux : ROS 2, cinématique des robots, vision par ordinateur, apprentissage automatique, apprentissage par renforcement.",
      ],
    },
    {
      title: "Diplôme d'ingénieur en génie mécatronique",
      job: "École nationale d'ingénieurs de Sousse (ENISO) · Sousse, Tunisie",
      url: "https://www.eniso.rnu.tn/",
      logo: { src: "/logos/eniso.svg", alt: "Logo de l'ENISO" },
      date: "2023 - 2027 (prévu)",
      contents: [
        "Rang : 5/51.",
        "Cours principaux : automatique, conception mécanique, étalonnage des capteurs, microcontrôleurs, langage assembleur.",
      ],
    },
  ],
  skillGroups: SKILL_GROUPS.map((group) => ({
    title: term(group.title),
    items: group.items.map(term),
  })),
  skillChips: SKILL_CHIPS.map(term),
  languages: [
    { name: "Anglais", level: "Courant (TOEIC 835)" },
    { name: "Français", level: "Courant" },
    { name: "Allemand", level: "Intermédiaire" },
    { name: "Arabe", level: "Langue maternelle" },
  ],
  cv: {
    url: "/cv/Taher_Guerbej_CV_FR.pdf",
    fileName: "Taher_Guerbej_CV_FR.pdf",
  },
  ui: {
    nav: [
      { label: "À propos", href: "#about" },
      { label: "Domaines", href: "#focus" },
      { label: "Projets", href: "#work" },
      { label: "Expérience", href: "#experience" },
      { label: "Compétences", href: "#skills" },
      { label: "Contact", href: "#contact" },
    ],
    toggleMenu: "Ouvrir ou fermer le menu",
    switchLanguage: "Read in English",
    downloadCv: "Voir le CV",
    viewProjects: "Voir les projets",
    seeProjects: "Voir les projets",
    scroll: "Défiler",
    scrollDown: "Défiler vers le bas",
    // Kept in English on purpose (the owner wants the same line on both pages).
    robotThanks: "Thanks for the visit!",
    loading: "Chargement",
    loaderTagline: "Robotique & mécatronique · Perception · Planification · Commande",
    about: {
      eyebrow: "À propos",
      title: {
        lead: "Concevoir des robots qui",
        accent: "voient, décident et se déplacent en toute sécurité.",
      },
      whoIAm: "Qui suis-je",
      portraitAlt: "Portrait de Taher Guerbej",
      bio: [
        "Je suis élève ingénieur en dernière année (niveau master) en **robotique et mécatronique**, dans le cadre d'un double diplôme, et j'étudie actuellement à SIGMA Clermont.",
        "Passionné par l'**IA physique et l'apprentissage robotique**, j'ai pour ambition de concevoir des systèmes robotiques intelligents, adaptables et fiables, en associant méthodes d'apprentissage, perception robotique et commande. Mon objectif est de faire le lien entre les avancées de l'intelligence artificielle et les applications robotiques concrètes, en particulier pour répondre à des problématiques d'automatisation industrielle difficiles à traiter avec la programmation robotique traditionnelle.",
        "Mon expérience couvre l'apprentissage robotique, la perception active et la manipulation bimanuelle sécurisée, en combinant apprentissage par renforcement, perception RGB-D, simulation et expérimentations sur robots réels. J'ai également travaillé sur l'inspection industrielle guidée par vision, la navigation autonome, la planification de mouvement et la sécurité robotique.",
        "Je travaille actuellement sur la manipulation robotique fondée sur la perception : vision par ordinateur, estimation de pose et asservissement visuel, appliqués à l'ouverture assistée de bouteilles avec un robot UR3e.",
        "Je recherche un **stage de fin d'études de six mois** en IA physique, apprentissage robotique ou perception robotique, à partir du 15 mars 2027.",
      ],
      toolkit: "Boîte à outils",
    },
    focus: {
      eyebrow: "Mes domaines",
      title: { accent: "L'IA", lead: "au cœur de la robotique" },
      intro:
        "Concevoir avec passion des robots intelligents et fiables, en associant l'IA à la perception, la commande, la planification et l'intégration sur robots réels.",
      appliedIn: "Appliqué dans",
      categories: {
        experience: "Expérience pratique",
        knowledge: "Connaissances techniques",
        current: "Travaux en cours",
        research: "Intérêts de recherche et perspectives",
      },
      explore: "Explorer",
      close: "Fermer",
      secret: {
        eyebrow: "Composant secret",
        title: "Ce qui fait tourner le reste",
        text: "Enthousiasme, curiosité, motivation, créativité et goût de la résolution de problèmes : l'envie d'innover et de relever des défis d'automatisation industrielle ou médicale qui semblent impossibles avec les méthodes traditionnelles.",
        traits: ["Enthousiasme", "Curiosité", "Motivation", "Créativité", "Résolution de problèmes"],
        reveal: "Révéler",
      },
    },
    projects: {
      eyebrow: "Projets sélectionnés",
      title: {
        lead: "Travaux de recherche et d'ingénierie,",
        accent: "en simulation et sur robots réels.",
      },
      hint: ["Défiler", "Épinglé"],
      readCaseStudy: "Lire l'étude de cas",
      caseStudy: "Étude de cas",
      more: "Autres projets académiques",
      badgeSimulation: "Simulation",
      badgeRealRobot: "Robot réel",
      badgeVideo: "Vidéo",
      badgeResult: "Résultat",
      mediaSoon: "Médias à venir",
      whatIDid: "Ce que j'ai fait",
      subProject: "Sous-projet",
      moreMedia: "Autres médias",
      credits: "Crédits :",
      close: "Fermer",
      enlarge: "Agrandir l'image",
    },
    experience: {
      eyebrow: "Expérience",
      title: {
        lead: "De l'atelier de production",
        accent: "à un laboratoire de recherche en robotique.",
      },
    },
    education: {
      eyebrow: "Formation",
      title: { lead: "Un double diplôme", accent: "entre deux pays." },
    },
    skills: {
      eyebrow: "Compétences et outils",
      title: { lead: "Les outils derrière", accent: "les projets." },
      languages: "Langues",
    },
    contact: {
      eyebrow: "Contact",
      title: { lead: "Vous cherchez un stagiaire PFE", accent: "en robotique ?" },
      intro:
        "Je suis disponible pour un stage de fin d'études de 6 mois à partir du 15 mars 2027. Le plus rapide pour me joindre, c'est l'e-mail.",
      email: "E-mail",
      basedIn: "Basé à",
      cvEyebrow: "Stage PFE 2027",
      cvTitle: "Tout sur une page.",
      cvText:
        "Mon CV en français (PDF), avec le détail de chaque projet et de chaque stage.",
      facts: [
        { label: "Début", value: "15 mars 2027" },
        { label: "Durée", value: "6 mois" },
        {
          label: "Intérêts",
          value: "Apprentissage robotique, manipulation ou perception",
        },
        { label: "Langues", value: "Français, anglais (courant) · allemand intermédiaire" },
      ],
      sendEmail: "Envoyer un e-mail",
    },
    footer: {
      reachMe: "Écrivez-moi à",
      builtOn: "Réalisé à partir du",
      template: "modèle de portfolio 3D de Hasnain Irfan",
    },
  },
};

/**
 * French typography: a no-break space before : ; ? ! and %, and between a
 * number and its unit or month, so they never split across two lines.
 */
const NBSP = "\u00a0";

const NBSP_BEFORE = / ([:;?!%])/g;

/** "15 mars", "6 mois", "1,67 mm": keep the number with its word. */
const NBSP_AFTER_NUMBER =
  /(\d) (janvier|février|mars|avril|mai|juin|juillet|août|septembre|sept\.|octobre|novembre|décembre|mois|étudiants|ddl|mm|cm|Hz|rad|fois)/g;

const frenchSpacing = <T,>(value: T): T => {
  if (typeof value === "string") {
    return value
      .replace(NBSP_BEFORE, `${NBSP}$1`)
      .replace(NBSP_AFTER_NUMBER, `$1${NBSP}$2`) as T;
  }
  if (Array.isArray(value)) {
    return value.map(frenchSpacing) as T;
  }
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, frenchSpacing(item)])
    ) as T;
  }
  return value;
};

export const FR: SiteContent = frenchSpacing(RAW);

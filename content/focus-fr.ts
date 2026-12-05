import { type FocusDetails } from "@/types/portfolio-types";

/** Project evidence, technical foundations, current work and future interests. */
export const FOCUS_DETAILS_FR: FocusDetails[] = [
  {
    "lead": "Apprendre des comportements robotiques, analyser leurs échecs et relier les politiques au matériel réel.",
    "topics": [
      {
        "category": "experience",
        "title": "Apprentissage par renforcement en simulation",
        "points": [
          "Au MIRMI, entraînement de politiques PPO distinctes de recherche et d'atteinte sous Isaac Lab, avec 4 096 environnements parallèles sur un GPU d'ordinateur portable. La séparation d'une politique bimanuelle fragile a facilité l'entraînement et le débogage.",
          "Dans la chaîne simulée, la mémoire des vues précédentes a augmenté de 50 % le nombre de cibles atteintes sous occlusion. Ce résultat de recherche-atteinte complète concerne la simulation.",
          "Comparaison de REINFORCE, DQN et A2C sur TurtleBot3 sous Gazebo. Le DQN amélioré a obtenu une récompense moyenne de 307 contre 155 pour REINFORCE, mais toutes les évaluations se terminaient encore par une collision après 500 à 1 500 épisodes d'entraînement."
        ]
      },
      {
        "category": "experience",
        "title": "Évaluation et passage au matériel",
        "points": [
          "Détection d'un détournement de récompense lorsque le robot mobile tournait sur lui-même ; modification de la récompense et sélection des points de reprise selon une moyenne glissante plutôt qu'un épisode réussi.",
          "Comparaison du Piper simulé au matériel à 0,033 rad près. Une trajectoire RL rejouée s'est terminée à moins de 0,002 rad sur les robots réels ; cela ne démontre pas le transfert complet d'une politique autonome."
        ]
      },
      {
        "category": "knowledge",
        "title": "Choisir une méthode d'apprentissage",
        "points": [
          "DQN apprend la valeur des actions discrètes ; les méthodes à gradient de politique optimisent directement la politique. Les méthodes acteur-critique utilisent une estimation de valeur pour guider les mises à jour.",
          "Double DQN réduit la surestimation des valeurs d'action. L'estimation généralisée de l'avantage équilibre biais et variance ; la récompense, les observations et les limites d'action influencent aussi l'apprentissage."
        ]
      },
      {
        "category": "knowledge",
        "title": "Construire une évaluation utile",
        "points": [
          "Comparer réussite, collisions et durée de tâche dans les mêmes conditions, et distinguer la récompense d'entraînement de la performance sur des cas réservés à l'évaluation.",
          "Vérifier que les actions et observations au déploiement correspondent à l'entraînement. Une faible erreur simulée peut masquer des commandes irréalistes, des informations privilégiées ou une dépendance à un autre robot."
        ]
      },
      {
        "category": "current",
        "title": "Projet pratique actuel",
        "points": [
          "Mon travail pratique actuel porte sur l'ouverture de bouteilles avec l'UR3e : perception, estimation de pose et asservissement visuel. Les résultats PPO et TurtleBot3 ci-dessus correspondent à des travaux terminés."
        ]
      },
      {
        "category": "research",
        "title": "Apprentissage par imitation, modèles VLA et IA incarnée",
        "points": [
          "Je souhaite explorer l'apprentissage de la manipulation à partir de démonstrations, en commençant par le clonage comportemental et en le comparant à l'apprentissage par renforcement sur une même tâche.",
          "Les modèles vision-langage-action (VLA) m'intéressent pour relier observations visuelles et consignes en langage naturel aux actions du robot. Ce sont des intérêts de recherche futurs ; je n'ai pas encore entraîné ni déployé de modèle VLA.",
          "Mon intérêt pour l'IA incarnée porte plus largement sur la coopération entre perception, mémoire et action sur des robots physiques, avec des critères mesurables de réussite, de robustesse et de sécurité."
        ]
      }
    ]
  },
  {
    "lead": "Transformer les données des capteurs en géométrie exploitable et vérifier si une estimation est assez fiable pour agir.",
    "topics": [
      {
        "category": "experience",
        "title": "Perception RGB-D apprise",
        "points": [
          "Au MIRMI, entraînement d'un CNN de points clés à 5 couches et 407 k paramètres sur 5 000 images RGB-D simulées. Le réseau prédit un pixel et une confiance ; la profondeur fournit la distance.",
          "Erreur 3D médiane de 1,67 mm en simulation, contre 22,6 mm pour la régression directe de coordonnées. Un verrou de confiance et de visibilité exigeait dix images stables avant d'autoriser le bras d'atteinte."
        ]
      },
      {
        "category": "experience",
        "title": "Calibration et vision classique",
        "points": [
          "Localisation de chaussures par profondeur et calibration de l'UR3e avec easy_handeye2 et Tsai–Lenz. Rejet d'une calibration physiquement impossible, puis identification de paramètres de marqueur incorrects.",
          "Mise en service de la ZED X sur Jetson Orin avec ROS 2 et vérification de la profondeur à moins de 1 cm d'une mesure au mètre ruban.",
          "Pour le projet bouteille, détection ArUco à 60 Hz et estimation de pose PnP. Un détecteur de bouchon associant couleur et ellipse a correctement classé 169 images sur 175, sans fausse détection sur 59 images sans bouchon."
        ]
      },
      {
        "category": "knowledge",
        "title": "Géométrie et complémentarité des capteurs",
        "points": [
          "Le RGB seul ne fournit généralement pas d'échelle métrique. Un marqueur connu permet l'estimation de pose PnP ; la profondeur et les paramètres intrinsèques permettent de rétroprojeter un pixel en point 3D.",
          "La stéréo passive dépend de la texture ; la stéréo active ajoute un motif infrarouge. La profondeur reste sensible à la distance, aux occlusions et aux propriétés des surfaces.",
          "Le LiDAR fournit des distances et l'odométrie estime le mouvement. Dans AMCL, un filtre particulaire utilise le mouvement et l'accord entre scans et carte pour estimer la pose du robot."
        ]
      },
      {
        "category": "knowledge",
        "title": "Incertitude et décalage de domaine",
        "points": [
          "Les paramètres intrinsèques, la transformation main-œil et la synchronisation affectent la position finale dans le repère robot. Un bon détecteur ne garantit pas à lui seul une manipulation précise.",
          "Dans le projet chaussure, U-Net fonctionnait sur des images de smartphone mais échouait sur celles de la caméra du robot. Les variations de point de vue et d'éclairage doivent être représentées à l'entraînement et à l'évaluation.",
          "Les seuils de confiance doivent être validés face aux fausses détections. Il faut préciser les conditions d'évaluation et distinguer précision simulée et performance sur le matériel."
        ]
      },
      {
        "category": "current",
        "title": "Perception pour l'ouverture assistée de bouteilles",
        "points": [
          "Développement de la perception pour manipuler un bouchon avec l'UR3e, avec un détecteur appris en préparation pour comparaison au détecteur classique sur les mêmes images de test.",
          "La prochaine étape est l'asservissement sur le bouchon lui-même, puis la saisie et le dévissage ; les essais en boucle fermée déjà démontrés utilisent un cube ArUco."
        ]
      },
      {
        "category": "research",
        "title": "Perception active et guidée par le langage",
        "points": [
          "Je souhaite étudier le choix de points de vue qui réduisent l'incertitude et permettent de retrouver une cible occultée, dans la continuité de la tâche de recherche du MIRMI.",
          "Une piste future consiste à relier des représentations visuelles conditionnées par le langage à une géométrie calibrée pour la manipulation. J'évaluerais les erreurs d'association et les cas d'échec avant de déclencher un mouvement."
        ]
      }
    ]
  },
  {
    "lead": "Concevoir et évaluer des filtres de sécurité en explicitant les hypothèses sur le modèle, les capteurs et la fréquence de commande.",
    "topics": [
      {
        "category": "experience",
        "title": "Filtrage de sécurité bimanuel",
        "points": [
          "Adaptation d'OSCBF et de CBFpy à deux bras AgileX Piper : filtre à 12 ddl avec contraintes articulaires, table, auto-collision et collisions entre bras, déployé à 100 Hz sur le banc réel.",
          "Approximation de chaque bras par 17 sphères, soit 289 contraintes barrières entre bras. Le programme quadratique était résolu en 0,13 ms par cycle.",
          "Dans l'évaluation simulée avec politique aléatoire, les pas en violation sont passés de 1 156 à 10 sur 1 200, les entrées dans une zone d'obstacle de 579 à 0 sur 600, et 99,4 % des commandes sûres sont restées inchangées. Cela ne signifie pas l'absence de toute violation dans toutes les conditions."
        ]
      },
      {
        "category": "experience",
        "title": "Vérifications de planification et supervision mobile",
        "points": [
          "Configuration des objets de collision et des contacts autorisés dans MoveIt, dont la correction d'un lien de contact manquant sur l'UR3e.",
          "Supervision mobile par LiDAR et odométrie : arrêt à la détection d'un trou, reprise après un délai, puis arrêt définitif après plusieurs détections. Le TurtleBot3 RL utilisait aussi une commande de sécurité LiDAR sous 0,25 m."
        ]
      },
      {
        "category": "knowledge",
        "title": "Fonctions barrières et optimisation",
        "points": [
          "Une barrière h(q) ≥ 0 représente un ensemble sûr. Un programme quadratique cherche la commande admissible la plus proche de la demande, sous une condition telle que ḣ ≥ −αh.",
          "L'objectif détermine comment répartir la correction : les pondérations articulaires préservent les vitesses articulaires ; les pondérations en espace opérationnel privilégient la pince.",
          "Le gain, la géométrie de collision et les contraintes influencent la marge de sécurité et les mouvements réalisables. Les garanties formelles dépendent du modèle, de la faisabilité et de l'implémentation temporelle du contrôleur."
        ]
      },
      {
        "category": "knowledge",
        "title": "Limites d'une couche de sécurité",
        "points": [
          "Un filtre géométrique ne peut contraindre que les dangers représentés dans son modèle. Erreurs de calibration, latence, discrétisation et obstacles non modélisés restent déterminants.",
          "La planification vérifie un chemin proposé ; le filtrage en ligne ajuste les commandes pendant l'exécution. Ni un contrôle de collision ni un filtre de recherche ne constitue une certification de sécurité."
        ]
      },
      {
        "category": "current",
        "title": "Vérifications de l'asservissement visuel sur l'UR3e",
        "points": [
          "Le projet bouteille intègre une vérification d'auto-collision MoveIt dans la boucle PBVS. Les premiers essais réels ont atteint la pose caméra cible à 2 mm près avec un cube ArUco.",
          "La prochaine étape est d'étendre la chaîne perception-mouvement au bouchon en conservant les vérifications de collision. La saisie et le dévissage restent à venir."
        ]
      },
      {
        "category": "research",
        "title": "Sécurité autour des politiques apprises",
        "points": [
          "Je souhaite étudier comment l'incertitude de perception et le délai de commande doivent influencer les marges, les comportements de repli et les taux d'intervention.",
          "Une autre piste est l'évaluation de filtres autour d'actions issues de l'imitation ou de modèles VLA, y compris les demandes irréalisables et les échecs de tâche. Je n'ai pas encore implémenté cette combinaison."
        ]
      }
    ]
  },
  {
    "lead": "Faire coopérer perception, apprentissage, planification et matériel grâce à des interfaces explicites et à des mesures du comportement global.",
    "topics": [
      {
        "category": "experience",
        "title": "Intégration modulaire au MIRMI",
        "points": [
          "Connexion d'un réseau de perception à des politiques distinctes de recherche et d'atteinte. Définition des observations de chaque module et validation de la cible avant le mouvement du bras d'atteinte.",
          "Alignement des limites d'action entre entraînement et déploiement : plage articulaire sûre à 0,9 de celle de l'URDF. Un contrôle de cohérence a vérifié l'accord à 10⁻⁹ près.",
          "Modélisation de l'interface de déploiement avec un gain de 5 et une limite de 0,15 rad/s. Les réponses à un échelon simulées et au déploiement concordaient à 4,9 % près sur le temps de montée."
        ]
      },
      {
        "category": "experience",
        "title": "Planification, navigation et débogage matériel",
        "points": [
          "Définition de cinq points de vue caméra dans le repère d'une chaussure et planification avec MoveIt 2 : quatre atteints sur l'UR3e réel, contre trois en simulation.",
          "Utilisation de Cartographer et AMCL, et comparaison de NavFn/SmacPlanner2D avec DWB, Regulated Pure Pursuit et MPPI sous Nav2.",
          "Résolution de problèmes matériels liés à une transformation world → base_link manquante, aux contacts autorisés et à la hauteur de la table dans la scène de planification."
        ]
      },
      {
        "category": "knowledge",
        "title": "Interfaces et repères",
        "points": [
          "Une interface robotique doit préciser unités, repères, horodatage, limites d'action et fréquences. Des types de messages compatibles ne garantissent pas des comportements compatibles.",
          "Les cinématiques directe et inverse relient configurations articulaires et poses de l'outil ; la planification ajoute les collisions, et l'exécution les contraintes de temps et de matériel."
        ]
      },
      {
        "category": "knowledge",
        "title": "La simulation comme modèle d'ingénierie",
        "points": [
          "Un jumeau numérique utile reproduit les propriétés pertinentes pour la tâche : géométrie, capteurs, actionnement et temporalité. Ces propriétés doivent être confrontées à des mesures réelles.",
          "Séparer les erreurs de perception, de repères, de planification et d'exécution pour qu'une démonstration globale réussie ne masque pas un module fragile."
        ]
      },
      {
        "category": "current",
        "title": "Coordination du système d'ouverture de bouteilles",
        "points": [
          "Coordination d'une équipe de cinq personnes, maintenance du code partagé, du tableau de tâches et du suivi d'avancement.",
          "Développement du pipeline ROS 2 de perception et des outils utilisés par les groupes d'asservissement : annotations caméra, réglage des couleurs, tableau de bord projet et vue RViz du robot en direct.",
          "L'intégration progresse du PBVS sur marqueur vers l'asservissement sur le bouchon, puis la saisie et le dévissage."
        ]
      },
      {
        "category": "research",
        "title": "L'IA incarnée dans un système complet",
        "points": [
          "Je souhaite explorer l'intégration de politiques conditionnées par le langage dans un système robotique avec des interfaces de perception explicites, des limites de mouvement et des comportements de récupération.",
          "Les évaluations futures distingueraient réussite de tâche, généralisation, latence et interventions de sécurité. L'imitation et l'intégration de modèles VLA sont des pistes à explorer, pas des déploiements déjà réalisés."
        ]
      }
    ]
  }
];

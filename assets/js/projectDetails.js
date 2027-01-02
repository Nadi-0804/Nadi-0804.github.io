// Descriptions complètes et accessibles (grand public + recruteurs non techniques) pour chaque projet

export const PROJECT_DETAILS = {
  'localpulse-recsys': {
    fr: {
      purpose:
        'Aider les habitants d’une ville à découvrir ce qui se passe vraiment autour d’eux — bons plans de quartier, événements culturels, cafés, alertes transport — au lieu de voir des contenus génériques venus de loin.',
      problem:
        'Sur la plupart des applications locales, tout le monde voit les mêmes publications populaires même si elles sont à l’autre bout de la ville. De plus, quand des citoyens publient des infos de façon anonyme, ils laissent parfois par erreur un numéro de téléphone, une adresse précise ou un identifiant qui expose leur vie privée.',
      audience:
        'Les plateformes communautaires de quartier, médias locaux, applications de sorties urbaines et leurs utilisateurs (citoyens, étudiants, nouveaux arrivants).',
      howBuilt:
        'J’ai d’abord construit une base de données structurée regroupant des profils d’utilisateurs, des actualités de quartier (Montréal et Ottawa) et leurs préférences. Ensuite, j’ai créé un moteur intelligent qui combine trois critères simples : la distance géographique réelle, les centres d’intérêt du lecteur et ce que ses voisins ont aimé. Avant qu’un message anonyme soit publié, un filtre automatique efface les données personnelles sensibles en moins d’une milliseconde.',
      highlights: [
        'Met en avant les actualités les plus proches et les plus pertinentes pour chaque personne (taux de pertinence passé de 38 % à 92 % par rapport à un tri classique).',
        'Protège automatiquement la vie privée en masquant adresses exactes, courriels, téléphones et pseudos avant publication.',
        'Fonctionne en français et en anglais avec un tableau de bord interactif et 6 tests automatiques vérifiant sa fiabilité.'
      ]
    },
    en: {
      purpose:
        'Help city residents discover what is genuinely happening right around them — neighborhood gems, local events, cafés, and transit tips — instead of generic posts from far away.',
      problem:
        'Most local apps show everyone the same trending posts even if they are miles away. On top of that, when people share anonymous neighborhood tips, they sometimes accidentally include personal details like a phone number, exact street address, or social handle.',
      audience:
        'Neighborhood community platforms, local media apps, city discovery startups, and everyday residents looking for relevant local updates.',
      howBuilt:
        'I designed a structured database of local users, neighborhood stories (across Montreal and Ottawa), and reading history. I then built a smart recommendation engine blending three everyday signals: real walking/driving distance, the reader’s interests, and what similar neighbors enjoyed. Before any anonymous post goes live, an automatic privacy shield removes personal details in under one millisecond.',
      highlights: [
        'Surfaces nearby, genuinely relevant local stories (boosting top-5 relevance from 38% to 92% compared to a simple popularity feed).',
        'Automatically protects user privacy by hiding exact addresses, phone numbers, emails, and handles before publishing.',
        'Works in both French and English with an interactive dashboard and 6 automated reliability tests.'
      ]
    }
  },

  'fairmatch-nlp': {
    fr: {
      purpose:
        'Rendre la présélection des candidatures plus juste, plus transparente et centrée uniquement sur les vraies compétences des personnes.',
      problem:
        'Beaucoup de logiciels de recrutement fonctionnent comme des « boîtes noires » : on ne sait pas pourquoi un CV est retenu ou écarté, et certains indices (prénom, genre, année de diplôme, code postal ou besoin d’accommodement) peuvent involontairement pénaliser d’excellents candidats.',
      audience:
        'Les équipes de ressources humaines, plateformes de recrutement inclusif, organismes d’aide à l’emploi et candidats qui souhaitent une évaluation équitable.',
      howBuilt:
        'L’application commence par masquer automatiquement les informations personnelles sensibles dans les CV (courriel, téléphone, pronoms, année de graduation, code postal). Elle compare ensuite les compétences réelles au poste demandé, explique clairement le score obtenu point par point, rédige un message d’invitation personnalisé et réalise un contrôle d’équité chiffré pour vérifier qu’aucun groupe n’est défavorisé.',
      highlights: [
        'Anonymise automatiquement les CV avant l’évaluation pour juger uniquement les compétences.',
        'Explique clairement chaque note (points forts trouvés et compétences manquantes) au lieu de donner un chiffre mystérieux.',
        'Mesure l’équité avant et après correction selon la règle reconnue des 80 %, tout en gardant 100 % de précision sur les profils qualifiés.'
      ]
    },
    en: {
      purpose:
        'Make job screening fairer, more transparent, and focused strictly on a person’s actual skills rather than personal background.',
      problem:
        'Many hiring tools operate like black boxes where nobody knows why a candidate was ranked high or low. Worse, personal details like pronouns, graduation years, postal codes, or accommodation requests can unintentionally bias results against strong candidates.',
      audience:
        'HR teams, inclusive recruiting platforms, workforce support organizations, and job seekers who deserve fair evaluation.',
      howBuilt:
        'The app first automatically masks personal and demographic details from resumes before any scoring happens. It then compares actual skills to the job description, explains the score clearly factor by factor, drafts a respectful personalized message to reach out, and runs a built-in fairness check to ensure no group is unfairly screened out.',
      highlights: [
        'Automatically redacts personal identifiers before screening so candidates are evaluated strictly on skills.',
        'Shows clear plain-English explanations of matched and missing skills instead of opaque black-box scores.',
        'Audits group fairness before and after mitigation using the 80% Disparate Impact standard while keeping 100% shortlist accuracy.'
      ]
    }
  },

  'blueprintquote-ai': {
    fr: {
      purpose:
        'Faire gagner des heures aux entreprises de construction et de finition intérieure en automatisant la lecture de plans pour les devis et le suivi des chantiers pour la facturation.',
      problem:
        'Dans la construction (carrelage, quartz, bois franc, revêtements), mesurer chaque pièce sur un plan à la main puis tout recopier dans Excel prend énormément de temps et une erreur coûte vite cher. Une fois le chantier lancé, les chefs d’équipe envoient leurs nouvelles en vrac sur Slack ou par courriel, ce qui complique le calcul exact de ce qu’on peut facturer chaque mois.',
      audience:
        'Les estimateurs, chargés de projet, coordonnateurs de bureau et équipes de comptabilité dans les PME de construction, rénovation et aménagement.',
      howBuilt:
        'J’ai divisé l’outil en deux modules simples. Le premier analyse une image de plan d’architecte, repère chaque pièce, calcule sa surface en pieds carrés, ajoute les pertes de découpe et les taxes de l’Ontario (13 %), puis crée un vrai fichier Excel avec formules prêtes à ajuster. Le second lit un message texte de chantier, met à jour le pourcentage d’avancement, repère les blocages et prépare la note de facturation.',
      highlights: [
        'Transforme un plan d’architecture en devis Excel (.xlsx) complet avec vraies formules en quelques secondes.',
        'Convertit les messages de chantier (Slack / courriel) en suivi d’avancement clair avec alertes de blocage et montant à facturer.',
        'Fonctionne 100 % hors ligne ou avec une IA avancée (Claude / OpenAI / Groq), validé par 8 tests automatisés.'
      ]
    },
    en: {
      purpose:
        'Save hours every week for construction and interior-finishing businesses by automating floorplan quote estimates and field-to-invoice tracking.',
      problem:
        'In construction and surfacing (tile, quartz, hardwood, flooring), manually measuring rooms on architectural drawings and re-typing numbers into Excel is slow and error-prone. Once work starts, foremen send unstructured updates over Slack or email, making monthly progress billing hard to track accurately.',
      audience:
        'Estimators, project managers, office coordinators, and accounting teams at construction, renovation, and architectural surfacing companies.',
      howBuilt:
        'I built the app around two everyday workflows. First, a visual analyzer reads a floorplan image, detects every room, converts dimensions into square feet, adds material waste factors and 13% Ontario tax, and exports a live formula-enabled Excel sheet. Second, an assistant reads raw site messages, updates completion percentages, highlights blockers, and generates a billing-period invoice summary.',
      highlights: [
        'Turns an architectural floorplan image into a ready-to-edit Excel (.xlsx) quote with live formulas in seconds.',
        'Converts messy Slack or email site logs into structured progress updates, blocker alerts, and accurate invoice totals.',
        'Runs completely offline or connects to Claude/OpenAI/Groq APIs, backed by 8 automated tests.'
      ]
    }
  },

  'holo-keyboard': {
    fr: {
      purpose:
        'Permettre d’écrire du texte simplement dans les airs devant une webcam ordinaire, sans toucher aucun clavier physique.',
      problem:
        'Dans certains lieux publics, laboratoires, environnements stériles ou situations d’accessibilité, toucher un clavier partagé n’est ni hygiénique ni pratique — alors que les casques de réalité virtuelle coûtent très cher.',
      audience:
        'Le grand public curieux d’interfaces futuristes, les environnements médicaux ou industriels sans contact, et les projets d’accessibilité numérique.',
      howBuilt:
        'À l’aide de la caméra de l’ordinateur et d’une IA qui suit les 21 articulations de chaque main en temps réel, j’ai projeté un clavier virtuel (AZERTY ou QWERTY) directement à l’écran. L’utilisateur peut taper en abaissant l’index, en pinçant deux doigts ou en restant une demi-seconde sur une touche, avec un son mécanique et une lecture vocale du texte écrit.',
      highlights: [
        'Fonctionne sur n’importe quel ordinateur muni d’une simple webcam, sans matériel spécial ni casque VR.',
        'Gère les deux mains en même temps avec 3 gestes au choix (tap, pincement ou maintien) et un mode souris de secours.',
        'Inclut la lecture à voix haute, la copie rapide et le téléchargement du texte rédigé.'
      ]
    },
    en: {
      purpose:
        'Let anyone type in mid-air using only a regular webcam, without ever touching a physical keyboard.',
      problem:
        'In public kiosks, sterile medical environments, workshops, or accessibility scenarios, touching a shared physical keyboard can be unhygienic or impractical — yet dedicated VR/AR headsets are expensive.',
      audience:
        'Contactless workspaces, medical or industrial settings, accessibility innovators, and anyone exploring natural hand-gesture interfaces.',
      howBuilt:
        'Using real-time hand tracking through a standard webcam, I projected a responsive virtual keyboard (AZERTY and QWERTY) onto the video feed. Users can type with one or two hands by tapping a finger, pinching thumb and index, or hovering briefly over a key, complete with synthesized key-click sounds and text-to-speech playback.',
      highlights: [
        'Runs directly in a web browser with a standard webcam — zero VR headset or special hardware required.',
        'Supports two-hand typing with 3 contactless input modes (Air-Tap, Pinch, Dwell) plus a mouse fallback.',
        'Includes instant copy, text-to-speech readout, and one-click text export.'
      ]
    }
  },

  'manual-holo': {
    fr: {
      purpose:
        'Manipuler, faire tourner et agrandir des objets en 3D simplement avec des gestes naturels de la main devant son écran.',
      problem:
        'Explorer un objet 3D avec une souris classique est souvent peu intuitif pour les personnes non spécialistes — que ce soit pour présenter un produit, enseigner ou visualiser un prototype.',
      audience:
        'Les enseignants, designers, présentateurs de produits 3D et utilisateurs souhaitant une interaction naturelle sans manette.',
      howBuilt:
        'J’ai relié un moteur graphique 3D directement à la détection des mouvements de la main par webcam. Chaque geste naturel correspond à une action intuitive : pointer pour choisir un objet, pincer pour le déplacer, ouvrir la main pour le faire tourner et écarter les deux mains pour zoomer.',
      highlights: [
        'Contrôle fluide et intuitif en temps réel directement dans le navigateur.',
        'Reconnaît plusieurs gestes distincts à une ou deux mains sans accessoire externe.',
        'Propose aussi un contrôle classique à la souris si aucune caméra n’est branchée.'
      ]
    },
    en: {
      purpose:
        'Grab, rotate, and resize 3D objects naturally in real time using simple hand gestures in front of a screen.',
      problem:
        'Navigating 3D models with a mouse and keyboard shortcuts often feels awkward for non-technical users during product demos, teaching, or prototype reviews.',
      audience:
        'Educators, product presenters, designers, and anyone who wants intuitive hands-free 3D exploration without VR controllers.',
      howBuilt:
        'I connected a browser-based 3D scene directly to real-time webcam hand tracking. Everyday gestures map cleanly to 3D actions: point to select an object, pinch to drag it, open your hand to rotate it smoothly, and use two hands to zoom in or out.',
      highlights: [
        'Smooth real-time 3D manipulation directly inside a standard web browser.',
        'Natural one-hand and two-hand gestures with zero extra hardware needed.',
        'Built-in mouse fallback so anyone can test it even without a webcam.'
      ]
    }
  },

  'autoencoder-fraud': {
    fr: {
      purpose:
        'Repérer automatiquement les transactions bancaires suspectes ou frauduleuses, même lorsqu’il s’agit d’une nouvelle forme de fraude jamais vue auparavant.',
      problem:
        'Sur des centaines de milliers de paiements par carte bancaire, les fraudes représentent moins de 1 % des opérations et changent constamment de méthode. Les règles fixes laissent passer les nouvelles arnaques ou bloquent à tort les cartes des clients honnêtes.',
      audience:
        'Les banques, institutions financières, équipes de lutte contre la fraude et analystes risques.',
      howBuilt:
        'Au lieu d’apprendre seulement les fraudes passées, j’ai entraîné deux réseaux de neurones à reconnaître parfaitement à quoi ressemble une transaction normale et saine. Dès qu’une opération sort de ce schéma habituel, le système déclenche une alerte et montre exactement quelles caractéristiques ont paru anormales dans une interface visuelle.',
      highlights: [
        'Détecte des comportements frauduleux inhabituels sans dépendre uniquement d’une liste figée de règles.',
        'Compare deux architectures d’intelligence artificielle pour trouver le meilleur équilibre entre détection et fausses alertes.',
        'Explique concrètement pourquoi une transaction a été jugée suspecte pour aider l’analyste humain.'
      ]
    },
    en: {
      purpose:
        'Automatically catch suspicious or fraudulent bank card transactions — even when fraudsters invent brand-new patterns never seen before.',
      problem:
        'Out of hundreds of thousands of card payments, fraud makes up a tiny fraction and evolves constantly. Rigid rule-based filters miss new tactics or mistakenly freeze legitimate customers’ cards.',
      audience:
        'Banks, payment processors, fraud investigation teams, and financial risk analysts.',
      howBuilt:
        'Instead of memorizing only past scams, I trained neural networks to learn what normal, healthy transactions look like. Whenever a new transaction deviates strongly from normal behavior, the system flags it and displays a clear breakdown of which factors triggered the alert inside an interactive web dashboard.',
      highlights: [
        'Spots unusual fraud patterns without relying solely on static, outdated rules.',
        'Compares two deep-learning approaches to balance catching fraud against avoiding false alarms.',
        'Shows clear variable-by-variable explanations so human fraud analysts can review alerts quickly.'
      ]
    }
  },

  'cyber-risk': {
    fr: {
      purpose:
        'Identifier rapidement si le trafic informatique d’une organisation est normal ou s’il s’agit d’une cyberattaque, et préciser le type de menace détecté.',
      problem:
        'Les réseaux d’entreprise reçoivent des milliers de connexions par seconde. Un analyste humain ne peut pas tout surveiller à l’œil nu pour distinguer une activité normale d’une intrusion ou d’une attaque par saturation.',
      audience:
        'Les équipes de cybersécurité, administrateurs réseau, PME souhaitant surveiller leur trafic et étudiants en sécurité informatique.',
      howBuilt:
        'J’ai entraîné un modèle d’apprentissage automatique sur un grand jeu de données de trafic réseau couvrant 13 types d’attaques. Je l’ai ensuite connecté à un serveur sécurisé et à un tableau de bord simple où l’on peut tester des scénarios prêts à l’emploi ou importer un fichier complet à analyser.',
      highlights: [
        'Reconnaît 13 catégories différentes de menaces réseau à partir de 78 indicateurs techniques.',
        'Offre une interface claire avec scénarios pré-réglés et analyse groupée par fichier CSV.',
        'Sépare proprement le moteur d’analyse (API serveur) et l’écran de contrôle pour un usage fiable.'
      ]
    },
    en: {
      purpose:
        'Quickly determine whether an organization’s network traffic is healthy or under cyberattack, and identify the exact type of threat.',
      problem:
        'Company networks process thousands of connections every second. Security teams cannot manually inspect every packet to separate routine activity from intrusions or denial-of-service attacks.',
      audience:
        'Cybersecurity teams, network administrators, IT operations staff, and organizations monitoring network health.',
      howBuilt:
        'I trained a machine-learning classifier on a benchmark cybersecurity dataset spanning 13 attack types. I then wrapped it in a reliable backend API and an intuitive dashboard where users can test realistic scenarios or upload CSV traffic logs for instant batch analysis.',
      highlights: [
        'Classifies network activity across 13 threat categories using 78 traffic indicators.',
        'Includes calibrated test scenarios and one-click CSV batch analysis with exportable results.',
        'Built with a clean client-server architecture separating the prediction API from the visual dashboard.'
      ]
    }
  },

  'yolo-vision': {
    fr: {
      purpose:
        'Permettre à un ordinateur de reconnaître et compter automatiquement des objets en direct sur une caméra ou sur une photo.',
      problem:
        'Compter manuellement des objets, vérifier du matériel ou surveiller un flux vidéo demande beaucoup d’attention et devient vite fatigant et sujet aux erreurs.',
      audience:
        'Les commerces, entrepôts, projets de sécurité visuelle, enseignants et curieux souhaitant tester la vision par ordinateur en direct.',
      howBuilt:
        'J’ai intégré un modèle de vision rapide (YOLO) dans une application web interactive connectée à la webcam en direct. L’utilisateur peut choisir les catégories d’objets à repérer, régler la sensibilité de détection et consulter les statistiques en temps réel.',
      highlights: [
        'Fonctionne aussi bien sur un flux vidéo webcam en direct que sur une image importée.',
        'Permet de filtrer les objets recherchés et d’ajuster le seuil de confiance en un clic.',
        'Affiche en direct le nombre d’objets détectés et leur niveau de certitude.'
      ]
    },
    en: {
      purpose:
        'Enable a computer to recognize, label, and count objects automatically on a live webcam feed or uploaded photo.',
      problem:
        'Manually counting items, checking visual inventory, or monitoring video streams is repetitive, slow, and prone to human fatigue.',
      audience:
        'Retailers, warehouses, visual inspection teams, educators, and anyone wanting an accessible live computer-vision tool.',
      howBuilt:
        'I embedded a fast object-detection model (YOLO) into an interactive web app with live browser video streaming. Users can filter which categories to detect, adjust confidence sensitivity on the fly, and monitor live detection counts.',
      highlights: [
        'Works on both live WebRTC webcam streams and uploaded static photos.',
        'Lets users filter specific object classes and fine-tune detection sensitivity live.',
        'Displays real-time detection metrics and counts inside a clean dashboard.'
      ]
    }
  },

  'competence-coiffure': {
    fr: {
      purpose:
        'Donner à un vrai salon de coiffure de Gatineau une vitrine web professionnelle, élégante et facile à consulter sur téléphone pour attirer de nouveaux clients.',
      problem:
        'Beaucoup de commerces locaux de proximité manquent d’un site clair où les clients peuvent découvrir les prestations (coloration, tresses, soins) et trouver rapidement comment prendre rendez-vous.',
      audience:
        'La propriétaire du salon Compétence Coiffure et ses clientes et clients à Gatineau et Ottawa.',
      howBuilt:
        'J’ai conçu la mise en page, choisi une identité visuelle soignée et développé un site web léger et entièrement adapté aux mobiles, puis je l’ai mis en ligne sur un nom de domaine professionnel accessible 24 h/24.',
      highlights: [
        'Site client réel actuellement en ligne et consultable sur competencecoiffure.com.',
        'Présentation claire des services capillaires et accès immédiat aux coordonnées de contact.',
        'Affichage rapide et parfaitement adapté aux téléphones, tablettes et ordinateurs.'
      ]
    },
    en: {
      purpose:
        'Give a real local hair salon in Gatineau a polished, mobile-friendly website so new customers can easily explore services and get in touch.',
      problem:
        'Many local small businesses rely solely on word-of-mouth and lack a clean website where clients can view services (coloring, braiding, hair care) and quickly find contact details on their phone.',
      audience:
        'The owner of Compétence Coiffure and local salon clients across Gatineau and Ottawa.',
      howBuilt:
        'I designed the visual identity, structured the service showcase clearly, coded a fast responsive site in HTML5/CSS3, and published it live on Netlify with a custom domain.',
      highlights: [
        'Real live client website published at competencecoiffure.com.',
        'Clear showcase of styling, braiding, coloring, and hair-care offerings.',
        'Fast loading and cleanly responsive across phones, tablets, and desktops.'
      ]
    }
  },

  'shopexpress-radar': {
    fr: {
      purpose:
        'Prédire dès l’expédition d’un colis s’il risque d’arriver en retard, afin d’agir avant que le client ne soit mécontent.',
      problem:
        'Dans le commerce en ligne, les entreprises découvrent souvent un retard de livraison trop tard — quand le client appelle déjà le service après-vente. Sans outil d’anticipation, impossible de prioriser les colis à risque.',
      audience:
        'Les équipes logistiques, gestionnaires d’entrepôt, agents du service client et directions d’entreprises e-commerce.',
      howBuilt:
        'En équipe avec Sokhna Aminata Mbacké, nous avons conçu la solution de A à Z : un modèle prédictif propre (sans fuite de données) qui détecte 84 % des retards à l’avance, des explications visuelles montrant pourquoi un colis est à risque, un serveur API testé automatiquement et une application web sécurisée avec 3 profils d’accès différents.',
      highlights: [
        'Anticipe 84 % des retards dès le départ du colis avec des explications compréhensibles pour l’équipe.',
        'Application web et mobile en ligne sécurisée par authentification à 3 profils métiers.',
        'Déployée professionnellement avec suivi d’expériences, conteneur Docker et 12 tests automatisés.'
      ]
    },
    en: {
      purpose:
        'Predict at shipping time whether a parcel is likely to arrive late, so teams can act proactively before customers complain.',
      problem:
        'E-commerce companies usually discover shipping delays only after frustrated customers contact support. Without early warning, logistics teams cannot prioritize at-risk orders.',
      audience:
        'Logistics coordinators, warehouse managers, customer support teams, and e-commerce operations leaders.',
      howBuilt:
        'Working as a team with Sokhna Aminata Mbacké, we built the full system end-to-end: a leak-free predictive model catching 84% of late deliveries early, clear factor explanations showing why a shipment is flagged, an automated tested backend API, and a live 3-role web/mobile platform with secure authentication.',
      highlights: [
        'Flags 84% of delayed shipments right at dispatch with plain factor-by-factor explanations.',
        'Live web and mobile portal featuring 3 role-based workspaces secured with SHA-256 authentication.',
        'Engineered end-to-end with MLflow tracking, Docker packaging, and 12 automated API tests.'
      ]
    }
  },

  'aero-laurentia': {
    fr: {
      purpose:
        'Concevoir l’architecture complète d’une plateforme de réservation de vols simple, rapide et bilingue pour une compagnie aérienne régionale desservant 14 villes.',
      problem:
        'Avant d’écrire une seule ligne de code, un mauvais cahier des charges coûte très cher : parcours trop longs, oublis de fonctionnalités critiques et écrans confus sur mobile font fuir les voyageurs.',
      audience:
        'Les voyageurs régionaux (sur ordinateur et mobile) ainsi que les équipes produit et développement chargées de bâtir la plateforme.',
      howBuilt:
        'En équipe de 4 personnes, nous avons cadré tout le projet en méthode Agile/Scrum : identification des besoins prioritaires (20 récits utilisateurs classés par urgence), organisation du travail sur tableau Kanban et création de 5 maquettes d’écrans complètes permettant de réserver un billet en moins de 5 minutes.',
      highlights: [
        'Parcours bilingue pensé pour réserver un vol en moins de 5 minutes sur ordinateur comme sur téléphone.',
        '20 besoins utilisateurs priorisés clairement (méthode MoSCoW) et planifiés en sprints.',
        '5 maquettes visuelles détaillées servant de plan directeur prêt pour le développement.'
      ]
    },
    en: {
      purpose:
        'Design the complete blueprint for a fast, bilingual online flight-booking platform for a regional airline serving 14 cities.',
      problem:
        'Jumping straight into coding without clear system design leads to confusing booking flows, missed requirements, and frustrated mobile travelers.',
      audience:
        'Regional airline passengers (desktop and mobile) as well as product managers and engineering teams.',
      howBuilt:
        'As a four-person team, we structured the entire project using Agile/Scrum: defined 20 prioritized user stories (MoSCoW), organized delivery on a Trello Kanban board, planned Sprint 1, and crafted 5 responsive screen wireframes built for a sub-5-minute bilingual booking flow.',
      highlights: [
        'Streamlined bilingual passenger journey designed to complete a booking in under 5 minutes.',
        '20 prioritized user stories and a structured Kanban board ready for engineering sprints.',
        '5 responsive desktop and mobile wireframes clarifying every step of the user experience.'
      ]
    }
  },

  'beauty-love': {
    fr: {
      purpose:
        'Créer une boutique en ligne élégante et intuitive dédiée aux produits et soins de beauté, accessible facilement sur tous les écrans.',
      problem:
        'Les sites vitrines mal structurés ou non adaptés aux téléphones découragent rapidement les clientes qui souhaitent parcourir les soins, découvrir la marque et prendre contact.',
      audience:
        'Les clientes d’un institut ou d’une marque de beauté cherchant une expérience claire et agréable en ligne.',
      howBuilt:
        'Conçu en binôme avec Sokhna Aminata Mbacké, ce site multi-pages (Accueil, À propos, Services, Contact) a été pensé autour d’une navigation fluide, d’une mise en page soignée et d’une adaptation complète aux écrans d’ordinateur, tablette et téléphone, puis hébergé en ligne sur GitHub Pages.',
      highlights: [
        'Navigation simple en 4 pages dédiées : Accueil, À propos, Services et Contact.',
        'Design entièrement adaptatif (ordinateur, tablette et mobile) accessible en ligne.',
        'Travail collaboratif proprement versionné et publié sur GitHub Pages.'
      ]
    },
    en: {
      purpose:
        'Create an inviting, easy-to-browse multi-page website dedicated to beauty products and aesthetic care across every screen size.',
      problem:
        'Cluttered or non-mobile-friendly websites quickly turn away beauty clients who simply want to browse services, learn about the brand, and get in touch.',
      audience:
        'Beauty and skincare customers browsing on phones, tablets, or desktop computers.',
      howBuilt:
        'Built collaboratively with Sokhna Aminata Mbacké, this 4-page site (Home, About, Services, Contact) focuses on clean visual hierarchy, effortless navigation, and responsive HTML5/CSS3 styling hosted live on GitHub Pages.',
      highlights: [
        'Clean 4-page structure covering Home, About, Services, and Contact.',
        'Fully responsive layout tailored for desktop, tablet, and smartphone browsing.',
        'Collaboratively versioned with Git and published live on GitHub Pages.'
      ]
    }
  }
}

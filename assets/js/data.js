export const PROJECTS = [
  {
    id: 'holo-keyboard',
    category: 'vision',
    badge: 'COMPUTER VISION · HCI',
    title: 'HOLO KEYBOARD AI',
    summary:
      'Clavier holographique sans contact contrôlé par webcam. Détection de frappe Air-Tap, Pinch et Maintien sur deux mains simultanées avec perspective 3D, lissage anti-tremblement et synthèse audio Web Audio.',
    highlights: [
      'Suivi 2 mains (42 landmarks) via MediaPipe Tasks Vision',
      'Détecteur Air-Tap invariant à la distance caméra',
      'Dispositions AZERTY / QWERTY + lecture vocale TTS'
    ],
    tags: ['MediaPipe', 'JavaScript', 'Web Audio', 'Canvas 2D', 'Vite'],
    repoUrl: 'https://github.com/Nadi-0804/HOLO_KEYBOARD_AI-',
    liveUrl: null,
    featured: true
  },
  {
    id: 'handverse-ai',
    category: 'vision',
    badge: '3D HOLOGRAM · VISION',
    title: 'HANDVERSE AI',
    summary:
      'Espace de travail holographique permettant de sélectionner, déplacer, pivoter et redimensionner des modèles 3D (Tour Eiffel, Sphère Quantique, Engrenage) par gestes naturels avec hitboxes volumétriques.',
    highlights: [
      'Raycasting 3D précis avec réticule laser et lissage EMA',
      'Hystérésis de pincement + redimensionnement à deux mains',
      'Mode souris de secours intégré sans webcam'
    ],
    tags: ['Three.js', 'MediaPipe', 'WebGL', 'Computer Vision'],
    repoUrl: 'https://github.com/Nadi-0804/HANDVERSE_AI',
    liveUrl: null,
    featured: true
  },
  {
    id: 'autoencoder-fraud',
    category: 'dl',
    badge: 'DEEP LEARNING · PYTORCH',
    title: 'Autoencoder Fraud Detection',
    summary:
      'Système non supervisé de détection de fraudes bancaires comparant un Autoencodeur classique (AE) et un Denoising Autoencoder (DAE) entraînés uniquement sur transactions légitimes.',
    highlights: [
      'Architecture symétrique PyTorch (7 → 16 → 8 → 4 → 7)',
      'Calibration statistique aux 99e et 95e percentiles',
      'Explicabilité des anomalies variable par variable'
    ],
    tags: ['PyTorch', 'Autoencoder', 'Scikit-learn', 'Streamlit'],
    repoUrl: 'https://github.com/Nadi-0804/Autoencoder_Fraud_Detection',
    liveUrl: null,
    featured: false
  },
  {
    id: 'cyber-risk',
    category: 'dl',
    badge: 'CYBERSÉCURITÉ · ML',
    title: 'Cyber Intrusion Detection',
    summary:
      'Plateforme de détection d’intrusions réseau entraînée sur CICIDS2017 (78 caractéristiques, 13 classes d’attaques) avec API REST FastAPI, assainissement temps réel et tableau de bord autonome.',
    highlights: [
      'Pipeline robuste gérant NaN / Infinity et 78 features réseau',
      'Scénarios réels pré-calibrés (BENIGN, DDoS, PortScan)',
      'API FastAPI + mode local autonome avec export CSV'
    ],
    tags: ['FastAPI', 'Random Forest', 'CICIDS2017', 'Streamlit'],
    repoUrl: 'https://github.com/Nadi-0804/Prediction_de_risques',
    liveUrl: null,
    featured: false
  },
  {
    id: 'yolo-vision',
    category: 'vision',
    badge: 'TEMPS RÉEL · YOLO',
    title: 'YOLO Vision AI',
    summary:
      'Application de détection d’objets en temps réel sur flux webcam WebRTC et analyse d’images avec tableau de bord analytique en direct, filtrage dynamique des classes et export d’images annotées.',
    highlights: [
      'Inférence locale Ultralytics YOLO + OpenCV',
      'Dashboard temps réel via fragments Streamlit non bloquants',
      'Double mode Webcam WebRTC & Analyse d’image'
    ],
    tags: ['Ultralytics YOLO', 'OpenCV', 'WebRTC', 'Streamlit'],
    repoUrl: 'https://github.com/Nadi-0804/YOLO_Object_Detection',
    liveUrl: null,
    featured: false
  },
  {
    id: 'competence-coiffure',
    category: 'web',
    badge: 'CLIENT EN PRODUCTION',
    title: 'Compétence Coiffure — Gatineau',
    summary:
      'Conception complète et mise en ligne du site web officiel d’un salon de coiffure à Gatineau : présentation des services (coiffure, coloration, tresses, soins), prise de contact et identité professionnelle.',
    highlights: [
      'Site déployé en production sous nom de domaine propre',
      'Structure claire orientée clients locaux & mobile',
      'Mise en valeur des prestations et coordonnées'
    ],
    tags: ['Web Design', 'HTML / CSS', 'Production', 'UX Client'],
    repoUrl: null,
    liveUrl: 'https://competencecoiffure.com/',
    featured: false
  }
]

export const TECH_STACK = [
  {
    category: 'Computer Vision & 3D',
    items: ['Ultralytics YOLO', 'MediaPipe Vision', 'OpenCV', 'Three.js / WebGL', 'WebRTC', 'Canvas 2D']
  },
  {
    category: 'Deep Learning & ML',
    items: ['PyTorch', 'Autoencoders / DAE', 'Scikit-learn', 'Anomaly Detection', 'Pandas', 'NumPy']
  },
  {
    category: 'APIs & Data Apps',
    items: ['FastAPI', 'Uvicorn', 'Streamlit', 'Pydantic', 'REST APIs', 'Joblib']
  },
  {
    category: 'Web & Ingénierie',
    items: ['Python', 'JavaScript ES6+', 'HTML5 / CSS3', 'Vite', 'Git / GitHub', 'Déploiement Web']
  }
]

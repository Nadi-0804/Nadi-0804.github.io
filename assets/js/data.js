export const PROJECTS = [
  {
    id: 'holo-keyboard',
    category: 'vision',
    tag: 'Vision & 3D',
    title: 'Holo Keyboard AI',
    summary:
      'Clavier virtuel projeté sur le flux webcam pour écrire dans les airs : tape du doigt, pincement ou maintien sur deux mains, avec dispositions AZERTY/QWERTY et retour sonore.',
    tech: ['MediaPipe', 'JavaScript', 'Canvas', 'Web Audio', 'Vite'],
    image: './assets/img/projects/holo-keyboard.png',
    repoUrl: 'https://github.com/Nadi-0804/HOLO_KEYBOARD_AI-',
    liveUrl: null
  },
  {
    id: 'handverse-ai',
    category: 'vision',
    tag: 'Vision & 3D',
    title: 'Handverse AI',
    summary:
      'Contrôle d’objets 3D en temps réel devant la webcam : pointer pour sélectionner, pincer pour déplacer, pivoter à main ouverte et redimensionner à deux mains (avec mode souris intégré).',
    tech: ['Three.js', 'MediaPipe', 'WebGL', 'JavaScript'],
    image: './assets/img/projects/handverse.png',
    repoUrl: 'https://github.com/Nadi-0804/HANDVERSE_AI',
    liveUrl: null
  },
  {
    id: 'autoencoder-fraud',
    category: 'dl',
    tag: 'IA & Sécurité',
    title: 'Autoencoder Fraud Detection',
    summary:
      'Détection de fraudes bancaires par PyTorch en comparant un Autoencodeur classique et un Denoising Autoencoder entraînés sur les transactions saines, avec explication variable par variable.',
    tech: ['PyTorch', 'Scikit-learn', 'Pandas', 'Streamlit'],
    image: './assets/img/projects/autoencoder.png',
    repoUrl: 'https://github.com/Nadi-0804/Autoencoder_Fraud_Detection',
    liveUrl: null
  },
  {
    id: 'cyber-risk',
    category: 'dl',
    tag: 'IA & Sécurité',
    title: 'Prédiction de risques réseau',
    summary:
      'Classification de trafic réseau sur CICIDS2017 (78 variables, 13 classes d’attaques) combinant une API FastAPI et un tableau de bord Streamlit avec scénarios pré-calibrés et analyse CSV.',
    tech: ['FastAPI', 'Random Forest', 'CICIDS2017', 'Streamlit'],
    image: './assets/img/projects/cyber-risk.png',
    repoUrl: 'https://github.com/Nadi-0804/Prediction_de_risques',
    liveUrl: null
  },
  {
    id: 'yolo-vision',
    category: 'vision',
    tag: 'Vision & 3D',
    title: 'YOLO Vision AI',
    summary:
      'Application de détection d’objets sur flux webcam en direct (WebRTC) et sur image fixe, avec seuil de confiance réglable, filtrage des catégories et statistiques en temps réel.',
    tech: ['Ultralytics YOLO', 'OpenCV', 'WebRTC', 'Streamlit'],
    image: './assets/img/projects/yolo-vision.png',
    repoUrl: 'https://github.com/Nadi-0804/YOLO_Object_Detection',
    liveUrl: null
  },
  {
    id: 'competence-coiffure',
    category: 'web',
    tag: 'Site client en ligne',
    title: 'Compétence Coiffure — Gatineau',
    summary:
      'Conception et mise en ligne du site vitrine d’un salon de coiffure à Gatineau : présentation des services, coloration, tresses, soins capillaires et informations pratiques.',
    tech: ['Web Design', 'HTML / CSS', 'Responsive', 'Production'],
    image: './assets/img/projects/competence-coiffure.png',
    repoUrl: null,
    liveUrl: 'https://competencecoiffure.com/'
  },
  {
    id: 'beauty-love',
    category: 'web',
    tag: 'Web Design',
    title: 'Beauty Love',
    summary:
      'Site web multi-pages dédié à la beauté et aux soins esthétiques (Accueil, À propos, Services, Contact) avec vitrine produits, mise en page éditoriale et navigation fluide.',
    tech: ['HTML5', 'CSS3', 'Design multi-pages', 'UI/UX'],
    image: './assets/img/projects/beauty-love.png',
    repoUrl: 'https://github.com/Nadi-0804/web_client',
    liveUrl: null
  }
]

export const TECH_STACK = [
  {
    category: 'Vision & 3D',
    items: ['Ultralytics YOLO', 'MediaPipe', 'OpenCV', 'Three.js', 'WebRTC', 'Canvas 2D']
  },
  {
    category: 'Deep Learning & Data',
    items: ['PyTorch', 'Autoencoders / DAE', 'Scikit-learn', 'Pandas', 'NumPy', 'Jupyter']
  },
  {
    category: 'APIs & Interfaces Python',
    items: ['FastAPI', 'Uvicorn', 'Streamlit', 'Pydantic', 'Joblib']
  },
  {
    category: 'Web & Outils',
    items: ['Python', 'JavaScript', 'HTML / CSS', 'Vite', 'Git & GitHub']
  }
]

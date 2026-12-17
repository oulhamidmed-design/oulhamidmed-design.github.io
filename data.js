/* ============================================================
   CONTENU DU PORTFOLIO — c'est le seul fichier à modifier.
   Pour ajouter un projet : copiez un bloc { ... } dans "projets",
   collez-le à la suite (n'oubliez pas la virgule) et changez le texte.
   Laissez github: "" ou demo: "" vides si vous n'avez pas de lien.
   Image : mettez le fichier dans assets/ et écrivez "assets/mon-image.png".
   ============================================================ */

window.PORTFOLIO = {
  nom: "Mohammed Oulhamid",
  titre: "Développeur IA & Machine Learning",
  accroche:
    "Je conçois des solutions d'IA concrètes : fine-tuning et déploiement local de LLM, assistants RAG, agents IA et modèles de Deep Learning.",
  statut: "Stage dès maintenant · alternance dès janvier 2027 · toute la France",
  rythme: "2 semaines en entreprise · 1 semaine en cours",
  actuellement: "Actuellement en alternance à Nice — Bachelor Data & IA, HETIC",

  contact: {
    email: "oulhamid.med@gmail.com",
    linkedin: "https://www.linkedin.com/in/mohammed-oulhamid-3a3150315/",
    github: "https://github.com/oulhamidmed-design",
    cv: "assets/CV_Mohammed_Oulhamid.pdf",
    cv_en: "assets/CV_Mohammed_Oulhamid_EN.pdf"
  },

  projets: [
    {
      titre: "Assistant RAG métier avec agent IA",
      resume:
        "Un assistant qui répond aux questions des employés à partir des documents internes, de façon fiable et traçable.",
      stack: ["LangChain", "LangGraph", "LangSmith", "Llama", "FastAPI", "Docker", "Kubernetes (GKE)"],
      points: [
        "Fine-tuning de Llama (LoRA/QLoRA) sur des paires question/réponse métier, servi avec Ollama",
        "Pipeline RAG : chargement, découpage, embeddings, base vectorielle, retriever",
        "Agent LangGraph : reformulation, recherche, évaluation de la pertinence, nouvelle recherche ou génération, vérification",
        "Traçage et évaluation avec LangSmith : modèle de base comparé au modèle fine-tuné",
        "API FastAPI (chat, ingestion, streaming) conteneurisée avec Docker et déployée sur GKE"
      ],
      github: "",
      demo: "",
      image: ""
    },
    {
      titre: "Automatisation du recrutement par IA",
      resume:
        "Un workflow qui trie les candidatures automatiquement, de la réception du CV jusqu'à la réponse envoyée au candidat.",
      stack: ["n8n", "Python", "FastAPI", "LLM", "PostgreSQL", "Docker"],
      points: [
        "Workflow n8n de bout en bout, de la réception du CV à la réponse au candidat",
        "Extraction des compétences, expériences, formation et langues via une API FastAPI",
        "Analyse du profil par un LLM et score de correspondance avec l'offre d'emploi",
        "Stockage dans PostgreSQL et e-mail de réponse automatique"
      ],
      github: "",
      demo: "",
      image: ""
    },
    {
      titre: "Détection de motifs cutanés par imagerie thermique",
      resume:
        "Un modèle de Deep Learning qui repère des motifs cutanés atypiques sur des images thermiques, avec une classification rapide et mesurable.",
      stack: ["Python", "OpenCV", "Deep Learning", "Computer Vision", "AWS"],
      points: [
        "Prétraitement et analyse d'images thermiques de la peau avec OpenCV",
        "Entraînement d'un modèle de classification sur des images annotées",
        "Entraînement et évaluation dans un environnement cloud AWS",
        "Évaluation avec Accuracy, Precision, Recall et F1-score"
      ],
      github: "",
      demo: "",
      image: ""
    }
  ],

  experiences: [
    {
      titre: "Déploiement local de LLM — Llama, Ollama & Google Cloud",
      lieu: "Alternance · Nice",
      points: [
        "Mise en place de modèles Llama locaux, stockés sur Google Cloud, pour l'usage interne de l'entreprise",
        "Fine-tuning des modèles sur les données propres à l'entreprise",
        "Installation via Ollama, utilisée par les équipes à la place de Claude ou ChatGPT",
        "Résultat : les données restent dans l'entreprise, et les équipes disposent d'un assistant IA interne sécurisé"
      ],
      stack: ["Llama", "Fine-tuning", "Ollama", "Google Cloud"]
    }
  ],

  competences: [
    { groupe: "IA générative & LLM", items: ["Fine-tuning LoRA/QLoRA", "RAG", "Agents IA", "LangChain", "LangGraph", "Hugging Face", "Transformers", "n8n"] },
    { groupe: "Machine & Deep Learning", items: ["Scikit-learn", "PyTorch", "TensorFlow / Keras", "CNN", "Computer Vision", "OpenCV"] },
    { groupe: "MLOps & déploiement", items: ["FastAPI", "API REST", "Docker", "Kubernetes (GKE)", "LangSmith", "Ollama", "Google Cloud", "AWS"] },
    { groupe: "Données & outils", items: ["Python", "NumPy", "Pandas", "PostgreSQL", "MySQL", "Git / GitHub", "Linux"] },
    { groupe: "Gestion de projet", items: ["Scrum / Agile", "Jira", "Trello", "Notion", "GitHub Projects"] }
  ],

  formation: [
    { annee: "2025 – 2026", ecole: "HETIC", diplome: "Bachelor Data & Intelligence Artificielle – Machine Learning", detail: "ML, Deep Learning, IA générative, MLOps — en alternance" },
    { annee: "2024 – 2025", ecole: "École Supérieure de Technologie, Meknès", diplome: "DUT Génie Informatique", detail: "Python, algorithmique, mathématiques appliquées à l'IA" },
    { annee: "2021 – 2022", ecole: "Lycée Ibn Tahir, Errachidia", diplome: "Baccalauréat Sciences Physiques", detail: "" }
  ],

  certifications: [
    { nom: "Containers, Kubernetes, and OpenShift", org: "IBM", date: "Déc. 2026" },
    { nom: "Agent Builder", org: "Dataiku", date: "Déc. 2026" },
    { nom: "MLOps Practitioner", org: "Dataiku", date: "Déc. 2026" },
    { nom: "Advanced Designer", org: "Dataiku", date: "Déc. 2026" }
  ],

  interets: ["NVIDIA GTC et conférences IA", "Compétitions Kaggle", "Hackathons LLM & IA générative"],
  langues: ["Français", "Anglais"]
};

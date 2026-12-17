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
        "Un assistant interne qui répond aux questions des employés à partir des documents de l'entreprise, cite ses sources et dit « je ne sais pas » plutôt que d'inventer.",
      stack: ["LangGraph", "LangChain", "Llama 3.2", "Ollama", "Chroma", "FastAPI", "LangSmith", "Docker", "Kubernetes (GKE)"],
      points: [
        "Pipeline RAG : ingestion PDF/Markdown, découpage, embeddings nomic-embed-text, indexation dans Chroma",
        "Agent LangGraph auto-correctif : recherche, tri des extraits, reformulation si rien n'est pertinent, génération puis vérification de la réponse",
        "Contrôle anti-hallucination : chaque chiffre de la réponse doit figurer dans les extraits, sinon régénération ou réponse honnête",
        "Fine-tuning de Llama (LoRA/QLoRA, PEFT) au style attendu : français, concis, sources citées",
        "LLM en local via Ollama : aucune donnée interne envoyée à un fournisseur externe",
        "API FastAPI (chat JSON ou streaming SSE, ingestion), traçage LangSmith, CI/CD GitHub Actions vers GKE"
      ],
      github: "https://github.com/oulhamidmed-design/rag-agent-assistant",
      demo: "",
      image: ""
    },
    {
      titre: "Automatisation du recrutement par IA",
      resume:
        "Un workflow de bout en bout qui trie les candidatures, de la réception du CV à la réponse au candidat, sans laisser l'IA refuser seule un candidat.",
      stack: ["n8n", "Python", "FastAPI", "PydanticAI", "Ollama (Llama 3.2)", "PostgreSQL", "Docker Compose"],
      points: [
        "Workflow n8n : réception du CV (PDF, DOCX, TXT) par webhook jusqu'aux e-mails candidat et recruteur",
        "Extraction du texte et profil structuré par LLM avec PydanticAI : compétences, expériences, formation, langues",
        "Score hybride (règles + avis du LLM) face à l'offre et proposition de décision, validée par un humain",
        "LLM local : les CV, données personnelles, ne quittent pas l'infrastructure",
        "Stockage PostgreSQL, classement des candidats par offre, stack complète lancée avec Docker Compose"
      ],
      github: "https://github.com/oulhamidmed-design/ai-recruitment-automation",
      demo: "",
      image: ""
    },
    {
      titre: "Détection de motifs cutanés par imagerie thermique",
      resume:
        "Un CNN qui classe des thermogrammes de la peau en 4 motifs (normal, zone chaude, zone froide, asymétrie) et montre avec Grad-CAM où il a regardé. Outil d'aide au tri, pas de diagnostic.",
      stack: ["Python", "PyTorch", "OpenCV", "Grad-CAM", "FastAPI", "AWS SageMaker"],
      points: [
        "Générateur de 2 400 thermogrammes annotés réalistes (PNG 16 bits radiométriques, anomalies dès 0,6 °C)",
        "Prétraitement OpenCV : filtre bilatéral, segmentation de la peau, écart à la médiane, carte d'asymétrie gauche/droite",
        "CNN PyTorch (294 k paramètres) entraîné sur AWS SageMaker (GPU T4, instances spot)",
        "Test sur 360 images : 95,8 % d'accuracy, F1 macro 0,959, aucune fausse alerte, analyse des erreurs",
        "API FastAPI /predict : classe, probabilités et carte Grad-CAM"
      ],
      github: "https://github.com/oulhamidmed-design/thermal-skin-pattern-detection",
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

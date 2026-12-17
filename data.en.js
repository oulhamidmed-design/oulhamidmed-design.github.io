/* ============================================================
   ENGLISH VERSION OF THE PORTFOLIO — same structure as data.js.
   When you add a project to data.js, add its English version here too,
   in the same position in "projets".
   Contact links (email, LinkedIn, GitHub, CVs) come from data.js.
   ============================================================ */

window.PORTFOLIO_EN = {
  nom: "Mohammed Oulhamid",
  titre: "AI & Machine Learning Developer",
  accroche:
    "I build practical AI solutions: fine-tuning and local deployment of LLMs, RAG assistants, AI agents and deep learning models.",
  statut: "Internship now · work-study from January 2027 · anywhere in France",
  rythme: "2 weeks at the company · 1 week at school",
  actuellement: "Currently in a work-study position in Nice — Bachelor in Data & AI, HETIC",

  projets: [
    {
      titre: "Enterprise RAG assistant with an AI agent",
      resume:
        "An assistant that answers employee questions from internal documents, with reliable and traceable responses.",
      stack: ["LangChain", "LangGraph", "LangSmith", "Llama", "FastAPI", "Docker", "Kubernetes (GKE)"],
      points: [
        "Fine-tuned Llama (LoRA/QLoRA) on domain question/answer pairs and served it with Ollama",
        "RAG pipeline: document loading, chunking, embeddings, vector database, retriever",
        "LangGraph agent: reformulate the question, retrieve, assess relevance, re-search or generate, verify",
        "Tracing and evaluation with LangSmith, comparing the base model with the fine-tuned model",
        "FastAPI service (chat, ingestion, streaming) containerized with Docker and deployed on GKE"
      ],
      github: "",
      demo: "",
      image: ""
    },
    {
      titre: "AI recruitment automation",
      resume:
        "A workflow that screens job applications automatically, from receiving the resume to the reply sent to the candidate.",
      stack: ["n8n", "Python", "FastAPI", "LLM", "PostgreSQL", "Docker"],
      points: [
        "End-to-end n8n workflow, from receiving the resume to replying to the candidate",
        "Extraction of skills, experience, education and languages through a FastAPI API",
        "Profile analysis by an LLM and a matching score against the job offer",
        "Results stored in PostgreSQL and an automatic reply email"
      ],
      github: "",
      demo: "",
      image: ""
    },
    {
      titre: "Skin pattern detection through thermal imaging",
      resume:
        "A deep learning model that spots atypical skin patterns in thermal images, with a fast and measurable classification.",
      stack: ["Python", "OpenCV", "Deep Learning", "Computer Vision", "AWS"],
      points: [
        "Preprocessing and analysis of thermal skin images with OpenCV",
        "Training a classification model on annotated images",
        "Training and evaluation in an AWS cloud environment",
        "Evaluation with Accuracy, Precision, Recall and F1-score"
      ],
      github: "",
      demo: "",
      image: ""
    }
  ],

  experiences: [
    {
      titre: "Local LLM deployment — Llama, Ollama & Google Cloud",
      lieu: "Work-study · Nice",
      points: [
        "Set up local Llama models, stored on Google Cloud, for the company's internal use",
        "Fine-tuned the models on company-specific data",
        "Served them with Ollama, used by the teams instead of Claude or ChatGPT",
        "Result: company data stays in-house, and teams get a secure internal AI assistant"
      ],
      stack: ["Llama", "Fine-tuning", "Ollama", "Google Cloud"]
    }
  ],

  competences: [
    { groupe: "Generative AI & LLMs", items: ["LoRA/QLoRA fine-tuning", "RAG", "AI agents", "LangChain", "LangGraph", "Hugging Face", "Transformers", "n8n"] },
    { groupe: "Machine & Deep Learning", items: ["Scikit-learn", "PyTorch", "TensorFlow / Keras", "CNN", "Computer Vision", "OpenCV"] },
    { groupe: "MLOps & deployment", items: ["FastAPI", "REST API", "Docker", "Kubernetes (GKE)", "LangSmith", "Ollama", "Google Cloud", "AWS"] },
    { groupe: "Data & tools", items: ["Python", "NumPy", "Pandas", "PostgreSQL", "MySQL", "Git / GitHub", "Linux"] },
    { groupe: "Project management", items: ["Scrum / Agile", "Jira", "Trello", "Notion", "GitHub Projects"] }
  ],

  formation: [
    { annee: "2025 – 2026", ecole: "HETIC", diplome: "Bachelor in Data & Artificial Intelligence – Machine Learning", detail: "ML, deep learning, generative AI, MLOps — work-study program" },
    { annee: "2024 – 2025", ecole: "École Supérieure de Technologie, Meknès", diplome: "DUT in Computer Engineering", detail: "Python, algorithms, mathematics applied to AI" },
    { annee: "2021 – 2022", ecole: "Lycée Ibn Tahir, Errachidia", diplome: "Baccalaureate in Physical Sciences", detail: "" }
  ],

  certifications: [
    { nom: "Containers, Kubernetes, and OpenShift", org: "IBM", date: "Dec 2026" },
    { nom: "Agent Builder", org: "Dataiku", date: "Dec 2026" },
    { nom: "MLOps Practitioner", org: "Dataiku", date: "Dec 2026" },
    { nom: "Advanced Designer", org: "Dataiku", date: "Dec 2026" }
  ],

  interets: ["NVIDIA GTC and AI conferences", "Kaggle competitions", "LLM & generative AI hackathons"],
  langues: ["French", "English"]
};

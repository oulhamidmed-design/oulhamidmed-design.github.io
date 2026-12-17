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
        "An internal assistant that answers employee questions from company documents, cites its sources and says \"I don't know\" rather than making things up.",
      stack: ["LangGraph", "LangChain", "Llama 3.2", "Ollama", "Chroma", "FastAPI", "LangSmith", "Docker", "Kubernetes (GKE)"],
      points: [
        "RAG pipeline: PDF/Markdown ingestion, chunking, nomic-embed-text embeddings, indexing in Chroma",
        "Self-correcting LangGraph agent: retrieve, grade the passages, rephrase when nothing is relevant, generate, then verify the answer",
        "Hallucination check: every figure in the answer must appear in the passages, otherwise the answer is regenerated or the agent admits it does not know",
        "Fine-tuned Llama (LoRA/QLoRA, PEFT) for the expected style: French, concise, with sources",
        "Local LLM through Ollama: no internal data is sent to an outside AI provider",
        "FastAPI service (JSON chat or SSE streaming, ingestion), LangSmith tracing, GitHub Actions CI/CD to GKE"
      ],
      github: "https://github.com/oulhamidmed-design/rag-agent-assistant",
      demo: "",
      image: ""
    },
    {
      titre: "AI recruitment automation",
      resume:
        "An end-to-end workflow that screens job applications, from receiving the resume to the reply sent to the candidate, without letting the AI reject anyone on its own.",
      stack: ["n8n", "Python", "FastAPI", "PydanticAI", "Ollama (Llama 3.2)", "PostgreSQL", "Docker Compose"],
      points: [
        "n8n workflow: resume (PDF, DOCX, TXT) received by webhook, through to emails to the candidate and the recruiter",
        "Text extraction and a structured LLM profile with PydanticAI: skills, experience, education, languages",
        "Hybrid score (rules + LLM assessment) against the job offer and a suggested decision, approved by a human",
        "Local LLM: resumes, which hold personal data, never leave the infrastructure",
        "PostgreSQL storage, candidate ranking per job offer, full stack started with Docker Compose"
      ],
      github: "https://github.com/oulhamidmed-design/ai-recruitment-automation",
      demo: "",
      image: ""
    },
    {
      titre: "Skin pattern detection through thermal imaging",
      resume:
        "A CNN that classifies skin thermograms into 4 patterns (normal, hot spot, cold spot, asymmetry) and shows with Grad-CAM where it looked. A triage aid, not a diagnosis.",
      stack: ["Python", "PyTorch", "OpenCV", "Grad-CAM", "FastAPI", "AWS SageMaker"],
      points: [
        "Generator of 2,400 realistic annotated thermograms (16-bit radiometric PNG, anomalies from 0.6 °C)",
        "OpenCV preprocessing: bilateral filter, skin segmentation, offset from the skin median, left/right asymmetry map",
        "PyTorch CNN (294k parameters) trained on AWS SageMaker (T4 GPU, spot instances)",
        "Test set of 360 images: 95.8% accuracy, macro F1 0.959, no false alarms, error analysis",
        "FastAPI /predict endpoint: class, probabilities and Grad-CAM map"
      ],
      github: "https://github.com/oulhamidmed-design/thermal-skin-pattern-detection",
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

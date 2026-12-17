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
      image: "",
      cas: {
        id: "rag",
        probleme: "In a company, answers to everyday questions (remote work, expenses, leave, security) are scattered across dozens of documents. A standard chatbot makes things up when it finds nothing. This assistant answers only from the documents, cites its sources and says \"I don't know\" rather than inventing an answer.",
        etapes: [
          { t: "Ingestion", d: "PDF and Markdown files are split into chunks, turned into vectors (nomic-embed-text) and indexed in Chroma." },
          { t: "Retrieval", d: "The employee's question is used to find the closest passages in the vector database." },
          { t: "Grading", d: "The LLM must copy the sentence from the passage that answers the question, and the code checks that it really exists. Off-topic passages are dropped." },
          { t: "Rephrasing", d: "When no passage is relevant, the agent rephrases the question (synonyms, broader terms) and searches again." },
          { t: "Generation", d: "Llama 3.2, running locally through Ollama, writes a short answer and cites its sources." },
          { t: "Verification", d: "Rules check that every figure and its unit appear in the passages. If not, the answer is regenerated or the agent honestly says it does not know." }
        ],
        contexte: "15 evaluation questions (one off-topic), Llama 3.2 3B on CPU, no GPU",
        resultats: [
          { v: "100%", l: "of questions retrieve the right document" },
          { v: "93%", l: "correct answers (13 of 14)" },
          { v: "0", l: "wrong answers: the missed question gets an honest refusal" },
          { v: "100%", l: "refusal on the off-topic question" }
        ],
        choix: [
          "An agent rather than a simple RAG chain: a \"retrieve then answer\" chain answers even when retrieval found nothing, and the model fills the gaps by making things up.",
          "What testing changed: with an LLM acting as a yes/no judge, the 3B model rejected almost everything (57% correct answers). I compared 3 prompts on 60 passages: \"copy the sentence that answers\" kept 13 good passages out of 15, against 8 for yes/no. Hence extraction for grading and deterministic rules for verification.",
          "4-bit QLoRA fine-tuning of Llama 3.2 3B: it does not learn facts (they come from RAG and change often) but the shape of the answers: French, concise, sources cited, refusal when information is missing.",
          "Local LLM through Ollama: no internal data is sent to an outside AI provider.",
          "Quality and deployment: 16 tests with a scripted fake LLM (1 second, no GPU), GitHub Actions CI, GKE deployment with 2 to 6 autoscaled pods and an internal Ingress."
        ],
        limites: [
          "About 20 s per question on CPU: a GPU or a reranker would cut this time.",
          "No conversation memory or per-document access rights yet.",
          "Vector-only search: hybrid search (BM25 + vectors) would help with exact codes and numbers."
        ]
      }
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
      image: "",
      cas: {
        id: "recrutement",
        probleme: "Screening dozens of resumes takes time, and shortlisting often lacks objectivity. This workflow processes every application automatically, from receiving the resume to the reply, but never lets the AI reject a candidate on its own.",
        etapes: [
          { t: "Intake", d: "The candidate sends a resume (PDF, DOCX or TXT); an n8n webhook starts the workflow." },
          { t: "Extraction", d: "The FastAPI service extracts the resume text." },
          { t: "Structured profile", d: "With PydanticAI, the LLM fills a typed model: skills, experience, education, languages. Name and contact details are removed before assessment." },
          { t: "Score", d: "Score out of 100: 50% coverage of required skills and 20% experience (rules), 30% written LLM assessment." },
          { t: "Storage", d: "Profile, score breakdown and suggested decision are stored in PostgreSQL." },
          { t: "Reply", d: "n8n emails the candidate (an interview invitation at a score of 70 or more, otherwise an acknowledgement) and sends a summary to the recruiter, who decides." }
        ],
        contexte: "3 fictional resumes for an \"AI Engineer work-study\" offer, full run with Llama 3.2 3B on CPU",
        resultats: [
          { v: "91", l: "data / AI profile: interview invitation" },
          { v: "67", l: "web developer: for the recruiter to review" },
          { v: "27", l: "sales profile: rejection suggested, the recruiter decides" },
          { v: "39 – 57 s", l: "per application, end to end" }
        ],
        choix: [
          "Hybrid score: a score given only by the LLM is hard to explain and varies from one call to the next. Rules are reproducible (\"6 of 7 required skills\"); the LLM adds what rules miss, with written justifications.",
          "Skill matching: synonyms (k8s = Kubernetes, GCP = Google Cloud), tools that prove a skill (PyTorch → deep learning), years of experience computed from dates instead of left to the model.",
          "What testing changed: the 3B model produced invalid JSON on 2 resumes out of 3. With native structured output (the JSON schema is sent to Ollama, which constrains generation), the JSON is always valid and each resume takes 40 to 60 s instead of failing after 300 s.",
          "Responsible AI and GDPR: no automatic rejection (GDPR Article 22; the AI Act classifies recruitment as high risk), anonymized assessment, local LLM for personal data, traceable decisions.",
          "Quality: 22 tests, GitHub Actions CI with a real PostgreSQL and automatic import of the workflow into n8n."
        ],
        limites: [
          "Scanned resumes (images) are not read: OCR would be needed.",
          "The 3B model's written summary sometimes contains mistakes: a larger model would be more reliable, and the recruiter always reviews it.",
          "Decision thresholds should be calibrated on past hiring."
        ]
      }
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
      image: "",
      cas: {
        id: "thermique",
        probleme: "Thermal imaging can reveal inflammation or poor circulation, but reading these images takes time and expertise. This model automatically flags atypical thermograms to help with triage. It is not a diagnostic tool.",
        etapes: [
          { t: "Data", d: "Medical datasets are rare and require authorization, so I wrote a generator of 2,400 realistic annotated thermograms (skin at 30-34 °C, sensor noise, anomalies from 0.6 °C). The pipeline also accepts a real dataset in the same format." },
          { t: "Preprocessing", d: "OpenCV: bilateral filter, skin segmentation (Otsu + morphology), temperature offset from the skin median, left/right asymmetry map." },
          { t: "Model", d: "4-block PyTorch CNN (294k parameters) on 3 channels: temperature offset, skin mask, asymmetry." },
          { t: "Training", d: "Stratified 70/15/15 split, augmentations, class-weighted loss, early stopping on F1. Locally or on AWS SageMaker (T4 GPU, spot instances)." },
          { t: "Evaluation", d: "Accuracy, precision, recall and F1 per class, confusion matrix and a detailed error analysis." },
          { t: "Explanation", d: "Grad-CAM shows which area drove the decision; the FastAPI service returns the class, probabilities and the map." }
        ],
        contexte: "360 test images never seen during training (synthetic data, not clinical performance)",
        resultats: [
          { v: "95.8%", l: "accuracy over 4 classes" },
          { v: "0.959", l: "macro F1" },
          { v: "100%", l: "precision: no false alarms" },
          { v: "94.4%", l: "of anomalies detected (recall)" }
        ],
        choix: [
          "Asymmetry channel: it mirrors what a clinician does, comparing both sides of the body.",
          "Offset from the skin median instead of raw temperature: the model depends neither on room temperature nor on the person.",
          "Error analysis: the 12 missed hot spots are the faintest (0.91 °C offset, against 1.81 °C for detected ones); the 3 missed cold spots sit at the edge of the skin. For screening, the \"normal\" threshold would be lowered to gain recall.",
          "Same script locally and on SageMaker; spot instances cut the cost by about 70%.",
          "Reproducible: fixed seeds, test set used only once, 11 tests and a small end-to-end training run in CI."
        ],
        limites: [
          "Validate on a real patient dataset, split by patient to avoid data leakage.",
          "Move from classification to segmentation (U-Net) to locate the anomaly precisely."
        ],
        image: "assets/thermal-gradcam.png",
        legende: "Thermograms (top) and Grad-CAM maps (bottom): the hot spot is correctly located; the cold spot at the edge of the skin is missed."
      }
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

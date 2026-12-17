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
      image: "",
      cas: {
        id: "rag",
        probleme: "Dans une entreprise, les réponses aux questions courantes (télétravail, notes de frais, congés, sécurité) sont dispersées dans des dizaines de documents. Un chatbot classique invente quand il ne trouve pas. Cet assistant ne répond qu'à partir des documents, cite ses sources et dit « je ne sais pas » plutôt que d'inventer.",
        etapes: [
          { t: "Ingestion", d: "Les PDF et Markdown sont découpés en morceaux, transformés en vecteurs (nomic-embed-text) et indexés dans Chroma." },
          { t: "Recherche", d: "La question de l'employé sert à retrouver les extraits les plus proches dans la base vectorielle." },
          { t: "Tri des extraits", d: "Le LLM doit recopier la phrase de l'extrait qui répond, et le code vérifie qu'elle existe vraiment. Les extraits hors sujet sont écartés." },
          { t: "Reformulation", d: "Si aucun extrait n'est pertinent, l'agent reformule la question (synonymes, termes plus larges) et recherche à nouveau." },
          { t: "Génération", d: "Llama 3.2, en local via Ollama, rédige une réponse courte en citant ses sources." },
          { t: "Vérification", d: "Des règles contrôlent que chaque chiffre et son unité figurent dans les extraits. Sinon, la réponse est régénérée ou l'agent dit honnêtement qu'il ne sait pas." }
        ],
        contexte: "15 questions d'évaluation (dont une hors sujet), Llama 3.2 3B sur CPU, sans GPU",
        resultats: [
          { v: "100 %", l: "des questions retrouvent le bon document" },
          { v: "93 %", l: "de réponses correctes (13 sur 14)" },
          { v: "0", l: "réponse fausse : la question manquée reçoit un refus honnête" },
          { v: "100 %", l: "de refus sur la question hors sujet" }
        ],
        choix: [
          "Un agent plutôt qu'une chaîne RAG simple : une chaîne « chercher puis répondre » répond même quand la recherche n'a rien trouvé, et le modèle comble les trous en inventant.",
          "Ce que les tests ont changé : avec un LLM juge « oui/non », le modèle 3B refusait presque tout (57 % de bonnes réponses). J'ai comparé 3 formulations sur 60 extraits : « recopie la phrase qui répond » gardait 13 bons extraits sur 15, contre 8 pour « oui/non ». D'où l'extraction pour le tri et des règles déterministes pour la vérification.",
          "Fine-tuning QLoRA 4 bits de Llama 3.2 3B : il n'apprend pas les faits (ils viennent du RAG et changent souvent), mais la forme des réponses : français, concision, sources citées, refus quand l'information manque.",
          "LLM local via Ollama : aucune donnée interne n'est envoyée à un fournisseur d'IA externe.",
          "Qualité et déploiement : 16 tests avec un faux LLM scripté (1 seconde, sans GPU), CI GitHub Actions, déploiement sur GKE avec autoscaling de 2 à 6 pods et Ingress interne."
        ],
        limites: [
          "Environ 20 s par question sur CPU : un GPU ou un reranker réduirait ce temps.",
          "Pas encore de mémoire de conversation ni de droits d'accès par document.",
          "Recherche uniquement vectorielle : une recherche hybride (BM25 + vecteurs) aiderait pour les codes et numéros exacts."
        ]
      }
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
      image: "",
      cas: {
        id: "recrutement",
        probleme: "Trier des dizaines de CV prend du temps et la présélection manque souvent d'objectivité. Ce workflow traite chaque candidature automatiquement, de la réception du CV à la réponse, mais ne laisse jamais l'IA refuser seule un candidat.",
        etapes: [
          { t: "Réception", d: "Le candidat envoie son CV (PDF, DOCX ou TXT) ; un webhook n8n déclenche le workflow." },
          { t: "Extraction", d: "L'API FastAPI extrait le texte du CV." },
          { t: "Profil structuré", d: "Avec PydanticAI, le LLM remplit un modèle typé : compétences, expériences, formation, langues. Nom et coordonnées sont retirés avant l'évaluation." },
          { t: "Score", d: "Score sur 100 : 50 % couverture des compétences requises et 20 % expérience (règles), 30 % avis écrit du LLM." },
          { t: "Stockage", d: "Profil, détail du score et décision proposée sont enregistrés dans PostgreSQL." },
          { t: "Réponse", d: "n8n envoie l'e-mail au candidat (invitation si le score atteint 70, sinon accusé de réception) et un dossier de synthèse au recruteur, qui décide." }
        ],
        contexte: "3 CV fictifs sur l'offre « Alternant AI Engineer », parcours complet avec Llama 3.2 3B sur CPU",
        resultats: [
          { v: "91", l: "profil data / IA : invitation à un entretien" },
          { v: "67", l: "développeur web : à revoir par le recruteur" },
          { v: "27", l: "profil commercial : refus proposé, le recruteur décide" },
          { v: "39 – 57 s", l: "par candidature, de bout en bout" }
        ],
        choix: [
          "Score hybride : un score donné seulement par le LLM est difficile à expliquer et varie d'un appel à l'autre. Les règles sont reproductibles (« 6 compétences requises sur 7 ») ; le LLM ajoute ce qu'elles ne voient pas, avec des justifications écrites.",
          "Correspondance des compétences : synonymes (k8s = Kubernetes, GCP = Google Cloud), outil qui prouve la compétence (PyTorch → Deep Learning), années d'expérience calculées à partir des dates plutôt que laissées au modèle.",
          "Ce que les tests ont changé : le modèle 3B produisait du JSON invalide sur 2 CV sur 3. Avec la sortie structurée native (le schéma JSON est envoyé à Ollama, qui contraint la génération), le JSON est toujours valide et chaque CV est traité en 40 à 60 s au lieu d'échouer après 300 s.",
          "IA responsable et RGPD : pas de refus automatique (article 22 du RGPD ; l'AI Act classe le recrutement « à haut risque »), évaluation anonymisée, LLM local pour les données personnelles, décisions tracées.",
          "Qualité : 22 tests, CI GitHub Actions avec un vrai PostgreSQL et import automatique du workflow dans n8n."
        ],
        limites: [
          "Les CV scannés (images) ne sont pas lus : il faudrait un OCR.",
          "La synthèse écrite par le modèle 3B contient parfois des erreurs : un modèle plus grand serait plus fiable, et le recruteur relit toujours.",
          "Les seuils de décision devraient être calibrés sur des recrutements passés."
        ]
      }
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
      image: "",
      cas: {
        id: "thermique",
        probleme: "La thermographie peut révéler une inflammation ou une mauvaise circulation, mais lire ces images demande du temps et de l'expertise. Ce modèle repère automatiquement les thermogrammes atypiques pour aider au tri. Ce n'est pas un outil de diagnostic.",
        etapes: [
          { t: "Données", d: "Les jeux médicaux sont rares et soumis à autorisation : j'ai écrit un générateur de 2 400 thermogrammes annotés réalistes (peau 30-34 °C, bruit capteur, anomalies dès 0,6 °C). Le pipeline accepte aussi un vrai jeu au même format." },
          { t: "Prétraitement", d: "OpenCV : filtre bilatéral, segmentation de la peau (Otsu + morphologie), écart de température à la médiane de la peau, carte d'asymétrie gauche/droite." },
          { t: "Modèle", d: "CNN PyTorch de 4 blocs (294 k paramètres) sur 3 canaux : écart de température, masque de la peau, asymétrie." },
          { t: "Entraînement", d: "Découpage stratifié 70/15/15, augmentations, perte pondérée par classe, early stopping sur le F1. En local ou sur AWS SageMaker (GPU T4, instances spot)." },
          { t: "Évaluation", d: "Accuracy, précision, rappel et F1 par classe, matrice de confusion et analyse détaillée des erreurs." },
          { t: "Explication", d: "Grad-CAM montre la zone qui a guidé la décision ; l'API FastAPI renvoie la classe, les probabilités et la carte." }
        ],
        contexte: "360 images de test jamais vues pendant l'entraînement (données synthétiques, pas des performances cliniques)",
        resultats: [
          { v: "95,8 %", l: "d'accuracy sur 4 classes" },
          { v: "0,959", l: "de F1 macro" },
          { v: "100 %", l: "de précision : aucune fausse alerte" },
          { v: "94,4 %", l: "des anomalies détectées (rappel)" }
        ],
        choix: [
          "Canal d'asymétrie : il reproduit le geste du clinicien, qui compare les deux côtés du corps.",
          "Écart à la médiane de la peau plutôt que température brute : le modèle ne dépend ni de la température de la pièce ni de la personne.",
          "Analyse des erreurs : les 12 zones chaudes manquées sont les plus faibles (0,91 °C d'écart, contre 1,81 °C pour celles détectées) ; les 3 zones froides manquées sont au bord de la peau. En dépistage, on abaisserait le seuil de la classe « normal » pour gagner en rappel.",
          "Même script en local et sur SageMaker ; les instances spot réduisent le coût d'environ 70 %.",
          "Reproductible : graines fixées, jeu de test utilisé une seule fois, 11 tests et mini-entraînement de bout en bout dans la CI."
        ],
        limites: [
          "Valider sur un vrai jeu de patients, avec un découpage par patient pour éviter les fuites de données.",
          "Passer de la classification à la segmentation (U-Net) pour localiser précisément l'anomalie."
        ],
        image: "assets/thermal-gradcam.png",
        legende: "Thermogrammes (en haut) et cartes Grad-CAM (en bas) : la zone chaude est bien localisée ; la zone froide, au bord de la peau, est manquée."
      }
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

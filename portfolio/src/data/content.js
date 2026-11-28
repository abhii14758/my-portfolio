// All site copy lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Abhi Bhimani",
  firstName: "Abhi",
  role: "AI/ML Engineer",
  company: "Silver Touch Technologies",
  location: "Ahmedabad, India",
  email: "abhibhimani14758@gmail.com",
  phone: "+91 75728 43778",
  phoneHref: "tel:+917572843778",
  resume: "/Abhi_Bhimani_Resume.pdf",
  socials: {
    github: "https://github.com/abhii14758",
    linkedin: "https://www.linkedin.com/in/abhi-bhimani-8b44ab246/",
  },
  headline: "I build retrieval systems, knowledge graphs and the observability that keeps LLMs reliable in production.",
  rotating: ["RAG pipelines", "Knowledge graphs", "LLM observability", "Applied deep learning"],
  summary: [
    "I'm an AI/ML Engineer with hands-on production experience building GenAI and RAG systems, LLM observability pipelines and knowledge-graph-based AI platforms.",
    "Right now I'm building Azure-based retrieval and full-stack observability for a multi-tenant RAG chatbot platform, and the data, ETL and Graph RAG layer of an AI document appraisal platform for RITES, a government engineering organisation.",
    "Before that I did applied ML research at ISRO's Space Applications Centre, forecasting river discharge with deep learning. I'm comfortable across the GenAI stack, from vector search, embeddings and rerankers to knowledge graphs, RAG orchestration and MLOps.",
  ],
};

export const stats = [
  { value: "2", label: "Production AI platforms" },
  { value: "> 0.9", label: "NSE on discharge forecasting at ISRO-SAC" },
  { value: "9.07", label: "CGPA, B.Tech Computer Engineering" },
  { value: "2", label: "Peer-reviewed publications" },
];

export const experience = [
  {
    role: "AI/ML Engineer",
    org: "Silver Touch Technologies Limited",
    place: "Ahmedabad",
    period: "Jul 2025 – Present",
    current: true,
    note: "Joined as a 3-month intern and converted to full-time AI/ML Engineer in Nov 2025.",
    projects: [
      {
        name: "MyBotGenie",
        tagline: "Multi-tenant RAG chatbot platform",
        points: [
          "Built and shipped an Azure-native retrieval pipeline (Blob Storage → Azure OpenAI embeddings → Azure AI Search) for top-tier enterprise clients, alongside the platform's Milvus-based core: index schema design, batched embedding generation and a combined vector, hybrid and semantic-reranking search flow.",
          "Benchmarked and replaced the production reranker, moving from a quantized to a full-precision bge-reranker-v2-m3, improving retrieval quality for client-facing chatbots.",
          "Designed and built an end-to-end observability stack (Prometheus, Loki, Tempo, Grafana) with custom metrics and tracing, covering API health and latency, LLM token and cost tracking, Milvus search performance and infrastructure.",
        ],
        stack: ["Azure AI Search", "Azure OpenAI", "Milvus", "bge-reranker-v2-m3", "Prometheus", "Grafana", "Loki", "Tempo"],
      },
      {
        name: "PARAKH",
        tagline: "AI-based DPR appraisal platform · RITES, Govt. of India",
        points: [
          "Own the data layer of a platform that automates appraisal of Detailed Project Reports (DPRs), on a 4-person team split between the data and knowledge layer and the appraisal engine.",
          "Built the ETL pipeline that ingests 500 to 1,000+ page engineering DPRs through OCR, document parsing and chunking into a graph-based knowledge base.",
          "Contributing to an ontology-driven, multi-branch Graph RAG architecture that unifies engineering standards, reference knowledge and project DPRs into one Enterprise Knowledge Graph through entity resolution, conflict resolution and confidence aggregation.",
        ],
        stack: ["Neo4j / Apache AGE", "Qdrant", "Gemma via vLLM", "BGE-Large", "FastAPI", "Next.js", "Kubernetes"],
      },
    ],
  },
  {
    role: "Research Intern · Discharge Prediction & Bias Correction",
    org: "ISRO – Space Applications Centre (SAC)",
    place: "Ahmedabad",
    period: "May 2024 – May 2025",
    points: [
      "Built time-series forecasting and bias-correction models (LSTM, BiLSTM, Random Forest, GAM) for river discharge prediction on the Ganga River Basin, using real-time and historical hydrological data.",
      "Processed satellite-derived rainfall (WRF) and ground-truth (CWC) data for training and evaluation, and built a flood inundation model for flood visualisation, reaching NSE > 0.9 on discharge forecasting.",
    ],
    stack: ["LSTM", "BiLSTM", "Random Forest", "GAM", "WRF", "CWC data"],
  },
];

export const projects = [
  {
    title: "Fincept Stock Analytics",
    kind: "Full-stack · LLM",
    description:
      "A stock analytics platform with dynamic financial dashboards, peer comparison, LLM-powered summaries using DeepSeek R1 and a custom SQL-like stock screener.",
    stack: ["PHP", "AJAX", "MySQL", "DeepSeek R1"],
    accent: "from-emerald-400/30 to-teal-500/10",
  },
  {
    title: "Bone-Marrow Cell Classification",
    kind: "Deep learning · Research",
    description:
      "Transfer learning with ResNet50, DenseNet152 and Xception on Kaggle's 21-class, 170K-image bone marrow cell dataset, extending earlier leukemia-detection research.",
    stack: ["PyTorch", "ResNet50", "DenseNet152", "Xception"],
    repo: "https://github.com/abhii14758/Bone-marrow-classification",
    accent: "from-sky-400/30 to-indigo-500/10",
  },
  {
    title: "SST–ISMR Coupling Study",
    kind: "Climate ML · Research",
    description:
      "Studied how global sea-surface-temperature anomalies correlate with Indian summer monsoon rainfall using IMD and NOAA datasets, with models tuned through GridSearchCV.",
    stack: ["Scikit-learn", "GridSearchCV", "IMD", "NOAA"],
    accent: "from-amber-400/30 to-orange-500/10",
  },
  {
    title: "CSVInspector",
    kind: "Python library · Open source",
    description:
      "A Python library for automated CSV preprocessing and EDA: missing-data detection, correlation and outlier analysis, and auto-generated Markdown reports.",
    stack: ["Python", "Pandas", "Matplotlib", "Seaborn"],
    repo: "https://github.com/abhii14758/CSVInspector",
    accent: "from-fuchsia-400/30 to-violet-500/10",
  },
];

export const skills = [
  {
    group: "GenAI & RAG",
    icon: "sparkles",
    items: ["RAG", "Hybrid & Graph RAG", "BGE embeddings", "text-embedding-3-large", "bge-reranker-v2-m3", "Prompt engineering", "LLM routing", "Azure OpenAI", "vLLM (Gemma, Llama)"],
  },
  {
    group: "Vector & Graph DBs",
    icon: "database",
    items: ["Milvus", "Azure AI Search", "Qdrant", "Neo4j", "Apache AGE", "PostgreSQL", "PostGIS"],
  },
  {
    group: "Knowledge Graphs",
    icon: "network",
    items: ["Ontology-driven extraction", "Entity & relation resolution", "Multi-branch unification", "Provenance tracking", "Confidence-based conflict resolution"],
  },
  {
    group: "MLOps & Observability",
    icon: "activity",
    items: ["Prometheus", "Grafana", "Loki", "Tempo", "OpenTelemetry", "LLM cost & token tracking", "Docker", "Kubernetes", "GitLab CI/CD"],
  },
  {
    group: "ML & Deep Learning",
    icon: "brain",
    items: ["PyTorch", "TensorFlow", "Scikit-learn", "LSTM / BiLSTM", "CNNs", "Transfer learning", "Optuna", "GridSearchCV"],
  },
  {
    group: "Backend & Data",
    icon: "server",
    items: ["Python", "FastAPI", "Next.js", "PHP", "SQL", "Pandas", "NumPy", "OCR & document parsing", "ETL"],
  },
];

export const marquee = ["Azure AI Search", "Milvus", "Qdrant", "Neo4j", "vLLM", "FastAPI", "Next.js", "Kubernetes", "Prometheus", "Grafana", "OpenTelemetry", "PyTorch", "TensorFlow", "Docker"];

export const recognition = [
  {
    type: "Publication",
    title: "Advancing Leukemia Detection: Automated Bone Marrow Cell Classification using Transfer Learning",
  },
  {
    type: "Publication",
    title: "A review on Leukemia Cancer detection and classification: Integrating classical approaches to advanced AI techniques",
  },
  {
    type: "Conference poster",
    title: "AGU Chapman Conference: Remote Sensing of the Water Cycle, Honolulu, Hawaii",
  },
  {
    type: "Certification",
    title: "Google Advanced Data Analytics and Business Intelligence",
  },
];

export const education = {
  school: "Charotar University of Science and Technology (CHARUSAT)",
  degree: "B.Tech, Computer Engineering",
  period: "Sep 2021 – May 2025",
  score: "CGPA 9.07",
};

export const nav = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

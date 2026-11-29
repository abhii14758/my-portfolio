// All site copy lives here. Edit this file to update the portfolio.
// Keep claims to what the résumé supports: team results are not personal claims,
// and no internal configuration or unverified operational numbers.

export const profile = {
  name: "Abhi Bhimani",
  role: "AI/ML Engineer",
  company: "Silver Touch Technologies",
  location: "Ahmedabad, India",
  email: "abhibhimani14758@gmail.com",
  resume: "Abhi_Bhimani_Resume.pdf",
  socials: {
    github: "https://github.com/abhii14758",
    linkedin: "https://www.linkedin.com/in/abhi-bhimani-8b44ab246/",
    scholar: "https://scholar.google.com/citations?user=CwqCAlUAAAAJ&hl=en",
  },
  greeting: "Hello, I'm",
  // Cycled in the intro: "I work on …"
  focus: ["RAG pipelines", "knowledge graphs", "document AI", "LLM observability", "deep-learning research"],
  intro:
    "I'm an AI/ML Engineer at Silver Touch Technologies in Ahmedabad. I build retrieval-augmented generation systems, knowledge graphs over very large engineering documents, and the observability that shows how they behave in production. Before that, I spent a year on deep-learning research at ISRO's Space Applications Centre. That's 2+ years in AI/ML so far.",
  facts: ["B.Tech Computer Engineering, CHARUSAT · CGPA 9.07", "2 publications · AGU conference poster"],
  bio: [
    "My work sits in the parts of an AI system that decide whether it holds up: getting messy documents in, finding the right context, and seeing what the system is doing once it's live.",
    "I have 2+ years in AI/ML: a year of research at ISRO's Space Applications Centre (May 2024 – May 2025), then Silver Touch Technologies since July 2025, first as an intern and full-time from November. That research background, along with published work on medical imaging, means I care about evaluation, not just demos.",
  ],
};

// Short proof points under the hero. Every figure was confirmed by Abhi.
export const proof = [
  { value: "2+ years", label: "In AI/ML: Silver Touch (ongoing) and a year at ISRO\u2011SAC" },
  { value: "2,500+ pages", label: "Per-report document pipeline for a Govt. of India tender" },
  { value: "NSE 0.9+", label: "Discharge forecasts at ISRO\u2011SAC, up from a 0.70–0.80 baseline" },
  { value: "2 papers", label: "Published, plus an AGU conference poster" },
];

// What I'm strong at, each tied to the work that proves it.
export const strengths = [
  {
    icon: "search",
    title: "Retrieval & RAG engineering",
    text: "Search pipelines that find the right context: embeddings, hybrid search, reranking, and the evaluation to choose between them.",
    proof: ["Azure-native retrieval path, live for multiple enterprise clients", "Reranker upgrade that fixed unanswered detailed questions"],
    link: "retrieval",
  },
  {
    icon: "file",
    title: "Document AI & knowledge graphs",
    text: "Turning huge, messy documents into structured knowledge: OCR, parsing, chunking, ontology-driven extraction and Graph RAG.",
    proof: ["Document ETL built for 2,500+ page engineering reports", "Building toward a unified enterprise knowledge graph"],
    link: "parakh",
  },
  {
    icon: "activity",
    title: "LLM observability & MLOps",
    text: "Seeing what an LLM platform is really doing: latency, errors, token spend and vector-search health, from metrics, logs and traces.",
    proof: ["Designed the Prometheus, Loki, Tempo and Grafana stack", "Wrote most of the custom instrumentation myself"],
    link: "observability",
  },
  {
    icon: "brain",
    title: "Applied ML research",
    text: "Deep learning on real scientific data, with careful evaluation: time-series forecasting, bias correction and transfer learning.",
    proof: ["Raised discharge-forecast NSE from a 0.70–0.80 baseline to above 0.9", "Published work on leukemia detection; Xception best of 8 CNNs at 83% accuracy"],
    link: "isro",
  },
];

// Case studies. `pipeline` drives the animated architecture diagram.
export const caseStudies = [
  {
    id: "retrieval",
    short: "Azure retrieval pipeline",
    org: "Silver Touch Technologies · MyBotGenie",
    title: "An Azure-native retrieval path for enterprise clients",
    summary:
      "MyBotGenie is a multi-tenant RAG chatbot platform built on a Milvus retrieval core. For its top-tier enterprise clients, I built a separate, Azure-native ingestion and retrieval path, and upgraded the reranker every client's answers depend on.",
    role: "Built the Azure pipeline and led the reranker evaluation. The wider platform is a team system.",
    built: [
      "An Azure-native ingestion pipeline: documents from Azure Blob Storage, embedded with Azure OpenAI text-embedding-3-large in batches of 16 and upserted into Azure AI Search in batches of 100.",
      "Idempotent re-ingestion with stable MD5-derived chunk IDs, so updated documents overwrite instead of duplicating.",
      "A hybrid retrieval flow: vector and keyword-plus-vector search run in parallel (top 50 each), results are merged and de-duplicated, semantically reranked, and cut at a 0.5 relevance score before they reach the LLM.",
      "Benchmarked the quantized production reranker against full-precision bge-reranker-v2-m3, then switched production to the full model.",
    ],
    highlight: { value: "Live", label: "in production for multiple enterprise clients" },
    outcome: "The Azure path is now live in production for multiple enterprise clients, alongside the Milvus core. After the reranker upgrade, detailed questions the chatbots previously failed to answer are now answered correctly.",
    stack: ["Azure Blob Storage", "Azure OpenAI", "Azure AI Search", "bge-reranker-v2-m3", "Python", "FastAPI"],
    pipeline: {
      title: "retrieval pipeline",
      steps: [
        { label: "Ingest", tool: "Azure Blob Storage", detail: "Client documents land in Blob Storage and are chunked for indexing." },
        { label: "Embed", tool: "Azure OpenAI", detail: "Chunks are embedded with text-embedding-3-large in batches of 16, with stable MD5-derived IDs." },
        { label: "Index", tool: "Azure AI Search", detail: "Upserts in batches of 100 into an index built for vector, keyword and semantic search." },
        { label: "Retrieve", tool: "Vector + hybrid", detail: "Vector and keyword-plus-vector queries run in parallel, top 50 each; results are merged and de-duplicated." },
        { label: "Rerank", tool: "Semantic ranker", detail: "Azure semantic reranking orders the results, and anything under a 0.5 score is cut." },
        { label: "Answer", tool: "LLM", detail: "The best context is passed to the LLM to answer the user." },
      ],
    },
  },
  {
    id: "observability",
    short: "LLM observability",
    org: "Silver Touch Technologies · MyBotGenie",
    title: "Full-stack observability for an LLM platform",
    summary:
      "A RAG platform serving many tenants needs answers to simple questions fast: is the API healthy, which model is costing what, is vector search slowing down? I designed and built the observability stack that answers them.",
    role: "Designed the stack and wrote most of the custom metrics and tracing myself, using Claude Code to speed up the integration.",
    built: [
      "Metrics in Prometheus, logs in Loki and traces in Tempo, all explored in Grafana.",
      "Custom metrics and traces with OpenTelemetry and Traceloop across the API, LLM calls and the vector database.",
      "Three Grafana dashboards covering API health and latency, LLM tokens and cost, Milvus health and backups, and infrastructure.",
      "Per-model LLM cost tracking with a 24-hour spend alert, so cost spikes are caught early.",
    ],
    highlight: { value: "3 signals", label: "metrics, logs and traces in one Grafana stack" },
    outcome: "API health, request traces, LLM spend, vector search and infrastructure are now visible in one place.",
    stack: ["OpenTelemetry", "Traceloop", "Prometheus", "Loki", "Tempo", "Grafana"],
    dashboards: ["API health & latency", "LLM tokens & cost", "Milvus health & backups", "Infrastructure"],
    pipeline: {
      title: "telemetry flow",
      steps: [
        { label: "Instrument", tool: "OpenTelemetry + Traceloop", detail: "Custom metrics and spans on API routes, LLM calls and vector search." },
        { label: "Metrics", tool: "Prometheus", detail: "Latency, error rates, token counts and per-model cost, with a 24-hour spend alert." },
        { label: "Logs", tool: "Loki", detail: "Application logs, searchable alongside metrics and traces." },
        { label: "Traces", tool: "Tempo", detail: "A request's full path, from API call to retrieval to LLM response." },
        { label: "Visualise", tool: "Grafana", detail: "Dashboards for API health, LLM spend, Milvus and infrastructure." },
      ],
    },
  },
  {
    id: "parakh",
    short: "Documents → knowledge graph",
    org: "Silver Touch Technologies · PARAKH for RITES",
    title: "Turning 2,500-page engineering reports into a knowledge graph",
    summary:
      "PARAKH is an AI-assisted platform, built for a RITES (Government of India) tender, that appraises Detailed Project Reports for rail, highway, bridge, metro, port and airport projects. A single report can run past 2,500 pages. I co-own the data and knowledge layer, two of a four-person team.",
    role: "Co-own the data and knowledge layer. I built the document ETL pipeline and am building the knowledge-graph layer with my teammate.",
    built: [
      "A document ETL pipeline (OCR, parsing, chunking) built for scanned, digital and mixed reports of 2,500+ pages.",
      "Ontology-driven extraction that feeds a graph-based knowledge base.",
      "A multi-branch Graph RAG design that unifies engineering standards, reference books and project reports into one enterprise knowledge graph.",
      "Entity and relationship resolution, conflict resolution and confidence aggregation, so the graph can support AI-assisted, explainable appraisal.",
    ],
    highlight: { value: "2,500+", label: "pages per report the pipeline is built to handle" },
    outcome: "A graph-based knowledge layer the appraisal engine can query with Graph RAG, instead of searching raw PDFs.",
    stack: ["Neo4j / Apache AGE", "Qdrant", "Gemma via vLLM", "BGE-Large", "FastAPI", "Next.js", "Kubernetes"],
    stackNote: "Proposed stack for the tender: fully self-hosted, with no external AI APIs.",
    pipeline: {
      title: "knowledge pipeline",
      inputs: ["Engineering standards", "Reference books", "Project DPRs"],
      steps: [
        { label: "Parse", tool: "OCR + parsing", detail: "Digital, scanned and mixed-format PDFs become clean, structured text." },
        { label: "Chunk", tool: "Chunking", detail: "Long reports are split into retrieval-ready chunks." },
        { label: "Extract", tool: "Ontology-driven", detail: "Entities and relationships are pulled out to match the engineering ontology." },
        { label: "Resolve", tool: "Entity + conflict", detail: "Duplicates are merged and conflicts settled using provenance and confidence." },
        { label: "Graph", tool: "Enterprise KG", detail: "Every branch lands in one knowledge graph the appraisal engine queries with Graph RAG." },
      ],
    },
  },
  {
    id: "isro",
    short: "Discharge forecasting",
    org: "ISRO – Space Applications Centre",
    title: "Forecasting river discharge on the Ganga basin",
    summary:
      "A year-long research internship on discharge prediction and bias correction for the Ganga River Basin, combining satellite-derived rainfall with ground-truth gauge data.",
    role: "Research intern. Built the forecasting and bias-correction models and the flood inundation model.",
    built: [
      "Processed satellite-derived rainfall (WRF) and ground-truth (CWC) data for training and evaluation.",
      "Built time-series forecasting and bias-correction models with LSTM, BiLSTM, Random Forest and GAM.",
      "Built a flood inundation model to visualise the impact of forecast discharge.",
    ],
    highlight: { value: "0.9+", label: "Nash–Sutcliffe efficiency, up from a 0.70–0.80 baseline" },
    outcome: "Discharge forecasting raised NSE from a 0.70–0.80 baseline to above 0.9, with flood visualisation built on top.",
    stack: ["Python", "LSTM", "BiLSTM", "Random Forest", "GAM"],
    pipeline: {
      title: "forecasting pipeline",
      inputs: ["WRF rainfall", "CWC gauge data"],
      steps: [
        { label: "Prepare", tool: "Alignment", detail: "Satellite rainfall and observed discharge are cleaned and aligned in time." },
        { label: "Correct", tool: "Bias correction", detail: "Bias-correction models reduce systematic error against observed data." },
        { label: "Model", tool: "LSTM · BiLSTM · RF · GAM", detail: "Sequence and classical models are trained and compared." },
        { label: "Forecast", tool: "NSE 0.9+", detail: "River discharge is forecast and scored with Nash–Sutcliffe efficiency, up from a 0.70–0.80 baseline." },
        { label: "Visualise", tool: "Flood inundation", detail: "Forecasts drive a flood inundation model for visualisation." },
      ],
    },
  },
];

export const research = [
  {
    type: "Publication",
    meta: "Robotics, Automation and Intelligent Computing · Cambridge Scholars Publishing · Aug 2025 · with D. Bangoria",
    title: "Advancing Leukemia Detection: Automated Bone Marrow Cell Classification using Transfer Learning",
    scholar: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=CwqCAlUAAAAJ&citation_for_view=CwqCAlUAAAAJ:d1gkVwhDpl0C",
  },
  {
    type: "Publication",
    meta: "AIP Conference Proceedings, vol. 3255 · 2025 · co-author · cited by 2",
    title: "A review on Leukemia Cancer detection and classification: Integrating classical approaches to advanced AI techniques",
    scholar: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=CwqCAlUAAAAJ&citation_for_view=CwqCAlUAAAAJ:u5HHmVD_uO8C",
  },
  {
    type: "Conference poster",
    meta: "AGU Chapman Conference: Remote Sensing of the Water Cycle · Honolulu, Hawaii · Feb 2024",
    title: "A Study on the Coupling Relationship among Global Sea Surface Temperature and Indian Summer Monsoon Rainfall",
    scholar: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=CwqCAlUAAAAJ&citation_for_view=CwqCAlUAAAAJ:u-x6o8ySG0sC",
  },
];

export const projects = [
  {
    title: "Bone-Marrow Cell Classification",
    kind: "Deep learning",
    description: "Transfer learning with ResNet50, DenseNet152 and Xception on a 21-class, 170K-image bone marrow cell dataset. Eight CNN architectures compared; Xception performed best, at 83% accuracy. Published in 2025.",
    stack: ["ResNet50", "DenseNet152", "Xception"],
    repo: "https://github.com/abhii14758/Bone-marrow-classification",
  },
  {
    title: "Fincept Stock Analytics",
    kind: "Full-stack + LLM",
    description: "Financial dashboards, peer comparison, LLM summaries with DeepSeek R1 and a custom SQL-like stock screener.",
    stack: ["PHP", "MySQL", "DeepSeek R1"],
  },
  {
    title: "CSVInspector",
    kind: "Python library",
    description: "Automated CSV preprocessing and EDA: missing data, correlations, outliers and auto-generated Markdown reports.",
    stack: ["Pandas", "Seaborn"],
    repo: "https://github.com/abhii14758/CSVInspector",
  },
  {
    title: "SST–ISMR Coupling Study",
    kind: "Climate ML",
    description: "How global sea-surface-temperature anomalies relate to Indian summer monsoon rainfall, using IMD and NOAA data.",
    stack: ["Scikit-learn", "GridSearchCV"],
  },
];

// The scroll story in "How it fits together". caseId points at a case study anchor.
export const signalPath = [
  {
    short: "Ingest",
    tag: "Document ETL",
    title: "Reports come in, scanned, digital or mixed.",
    body: "Detailed Project Reports of 2,500+ pages each go through OCR and parsing, whatever state the PDF is in.",
    caseId: "parakh",
    link: "Documents → knowledge graph",
  },
  {
    short: "Chunk",
    tag: "Idempotent ingestion",
    title: "Text is split into stable chunks.",
    body: "Chunk IDs come from an MD5 hash of the content, so re-ingesting an updated document overwrites instead of duplicating.",
    caseId: "retrieval",
    link: "Azure retrieval pipeline",
  },
  {
    short: "Index",
    tag: "Vectors and graph",
    title: "Chunks become vectors, entities become a graph.",
    body: "Embeddings go to Azure AI Search and Milvus; entities and relationships are resolved into one knowledge graph.",
    caseId: "parakh",
    link: "Documents → knowledge graph",
  },
  {
    short: "Retrieve",
    tag: "Hybrid search",
    title: "A question searches two ways at once.",
    body: "Vector search and keyword-plus-vector search run in parallel, top 50 each, then merge and de-duplicate.",
    caseId: "retrieval",
    link: "Azure retrieval pipeline",
  },
  {
    short: "Rerank",
    tag: "Precision",
    title: "Only relevant context reaches the LLM.",
    body: "Semantic reranking with a 0.5 relevance cut-off. Moving to a full-precision reranker got detailed questions answered that used to fail.",
    caseId: "retrieval",
    link: "Azure retrieval pipeline",
  },
  {
    short: "Observe",
    tag: "LLM observability",
    title: "Every step is traced, timed and costed.",
    body: "OpenTelemetry and Traceloop feed Prometheus, Loki, Tempo and Grafana, with per-model cost tracking and a 24-hour spend alert.",
    caseId: "observability",
    link: "LLM observability",
  },
];

// Skills, each group linked to the case studies where it was used.
export const toolkit = [
  { group: "GenAI & RAG", items: ["Hybrid & Graph RAG", "Embeddings", "Rerankers", "Prompt engineering", "LLM routing", "Azure OpenAI", "vLLM"], usedIn: ["retrieval", "parakh"] },
  { group: "Vector & graph databases", items: ["Azure AI Search", "Milvus", "Qdrant", "Neo4j", "Apache AGE", "PostgreSQL"], usedIn: ["retrieval", "parakh"] },
  { group: "Documents & knowledge graphs", items: ["OCR", "Document parsing", "Chunking", "ETL", "Ontology-driven extraction", "Entity resolution"], usedIn: ["parakh"] },
  { group: "MLOps & observability", items: ["Prometheus", "Grafana", "Loki", "Tempo", "OpenTelemetry", "Traceloop", "LLM cost tracking"], usedIn: ["observability"] },
  { group: "Inference & deployment", items: ["vLLM", "Model inference", "LiteLLM", "Hugging Face", "Docker", "Kubernetes", "nginx", "Linux server management", "GitLab CI/CD"], usedIn: ["parakh"] },
  { group: "ML & deep learning", items: ["PyTorch", "TensorFlow", "Scikit-learn", "LSTM / BiLSTM", "CNNs", "Transfer learning", "Fine-tuning", "Optuna"], usedIn: ["isro"] },
  { group: "Backend & data", items: ["Python", "FastAPI", "Next.js", "SQL", "Pandas", "NumPy"], usedIn: ["retrieval", "parakh"] },
];

export const timeline = [
  { period: "Nov 2025 – now", title: "AI/ML Engineer", org: "Silver Touch Technologies", note: "Converted to full-time after the internship." },
  { period: "Jul – Oct 2025", title: "AI/ML Intern", org: "Silver Touch Technologies", note: "Joined on a 3-month internship." },
  { period: "May 2024 – May 2025", title: "Research Intern", org: "ISRO – Space Applications Centre", note: "Discharge prediction and bias correction." },
  { period: "2021 – 2025", title: "B.Tech, Computer Engineering", org: "CHARUSAT", note: "CGPA 9.07. Also completed Google's Advanced Data Analytics and Business Intelligence course." },
];

export const nav = [
  { id: "expertise", label: "Expertise" },
  { id: "how", label: "Pipeline" },
  { id: "work", label: "Work" },
  { id: "research", label: "Research" },
  { id: "toolkit", label: "Toolkit" },
  { id: "about", label: "Journey" },
  { id: "contact", label: "Contact" },
];

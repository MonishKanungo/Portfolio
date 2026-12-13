// Order = 3D keycap layout, 10 per row (4 rows = 37 skills)
export enum SkillNames {
  // Programming & Data Science
  PYTHON = "python",
  SQL = "sql",
  R = "r",

  // Machine Learning & AI
  DEEP_LEARNING = "deep-learning",
  COMPUTER_VISION = "computer-vision",
  NLP = "nlp",
  TIME_SERIES = "time-series",

  // Agentic AI & LLM Systems
  AGENT_HARNESS = "agent-harness",
  MULTI_AGENT = "multi-agent",
  TOOL_CALLING = "tool-calling",
  AGENT_MEMORY = "agent-memory",
  MCP = "mcp",
  RAG = "rag",
  PROMPT_ENG = "prompt-eng",
  LLM_EVAL = "llm-eval",

  // Frameworks & Libraries
  REST_APIS = "rest-apis",
  WEBSOCKETS = "websockets",
  FASTAPI = "fastapi",
  TENSORFLOW = "tensorflow",
  PYTORCH = "pytorch",
  SCIKIT_LEARN = "scikitlearn",
  LIVEKIT = "livekit",
  LANGCHAIN = "langchain",
  LANGGRAPH = "langgraph",

  // Databases, Cloud & MLOps
  MONGODB = "mongodb",
  POSTGRES = "postgres",
  NEO4J = "neo4j",
  REDIS = "redis",
  VECTOR_DB = "vector-db",
  AWS = "aws",
  GCP = "gcp",
  DOCKER = "docker",
  KUBERNETES = "kubernetes",
  MLFLOW = "mlflow",

  // Source Code Management
  GITHUB = "github",
  GITLAB = "gitlab",
  GIT = "git",
}

export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
  keyboardIcon?: string;
  keyboardColor?: string;
  shortcut?: string;
};

export const SKILLS: Record<SkillNames, Skill> = {
  // --- Programming & Data Science ---
  [SkillNames.PYTHON]: {
    id: 1,
    name: "python",
    label: "Python",
    shortDescription: "Core AI & backend language powering every model, agent, and pipeline.",
    color: "#3776AB",
    icon: "/assets/keyboard/icons/python.svg",
    keyboardIcon: "/assets/keyboard/icons/python.svg",
    keyboardColor: "#2b5b84",
  },
  [SkillNames.SQL]: {
    id: 2,
    name: "sql",
    label: "SQL",
    shortDescription: "Relational querying, analytics, and high-throughput data modeling.",
    color: "#00758F",
    icon: "/assets/keyboard/icons/sql.svg",
    keyboardIcon: "/assets/keyboard/icons/sql.svg",
    keyboardColor: "#006980",
  },
  [SkillNames.R]: {
    id: 3,
    name: "r",
    label: "R",
    shortDescription: "Statistical modeling, exploratory analysis, and quantitative research.",
    color: "#276DC3",
    icon: "/assets/keyboard/icons/r.svg",
    keyboardIcon: "/assets/keyboard/icons/r.svg",
    keyboardColor: "#245ea8",
  },

  // --- Machine Learning & AI ---
  [SkillNames.DEEP_LEARNING]: {
    id: 4,
    name: "deep-learning",
    label: "Deep Learning",
    shortDescription: "Neural architectures, sequence models, and representation learning.",
    color: "#e50914",
    icon: "/assets/keyboard/icons/deep-learning.svg",
    keyboardIcon: "/assets/keyboard/icons/deep-learning.svg",
    keyboardColor: "#b80d16",
  },
  [SkillNames.COMPUTER_VISION]: {
    id: 5,
    name: "computer-vision",
    label: "Computer Vision",
    shortDescription: "Document layout parsing, OCR pipelines, and visual understanding.",
    color: "#06b6d4",
    icon: "/assets/keyboard/icons/computer-vision.svg",
    keyboardIcon: "/assets/keyboard/icons/computer-vision.svg",
    keyboardColor: "#0891b2",
  },
  [SkillNames.NLP]: {
    id: 6,
    name: "nlp",
    label: "NLP",
    shortDescription: "Natural Language Processing, semantic search, and conversational AI.",
    color: "#8b5cf6",
    icon: "/assets/keyboard/icons/nlp.svg",
    keyboardIcon: "/assets/keyboard/icons/nlp.svg",
    keyboardColor: "#6d28d9",
  },
  [SkillNames.TIME_SERIES]: {
    id: 7,
    name: "time-series",
    label: "Time Series Forecasting",
    shortDescription: "Forecasting enterprise cloud spend and multi-horizon trend modeling.",
    color: "#10b981",
    icon: "/assets/keyboard/icons/time-series.svg",
    keyboardIcon: "/assets/keyboard/icons/time-series.svg",
    keyboardColor: "#059669",
  },

  // --- Agentic AI & LLM Systems ---
  [SkillNames.AGENT_HARNESS]: {
    id: 8,
    name: "agent-harness",
    label: "Agent Harness Design",
    shortDescription: "Deterministic agent harnesses, PII write gates, and safety sandboxes.",
    color: "#e50914",
    icon: "/assets/keyboard/icons/agent-harness.svg",
    keyboardIcon: "/assets/keyboard/icons/agent-harness.svg",
    keyboardColor: "#e50914",
  },
  [SkillNames.MULTI_AGENT]: {
    id: 9,
    name: "multi-agent",
    label: "Multi-Agent Orchestration",
    shortDescription: "Coordinating autonomous specialist agents across complex workflows.",
    color: "#f43f5e",
    icon: "/assets/keyboard/icons/multi-agent.svg",
    keyboardIcon: "/assets/keyboard/icons/multi-agent.svg",
    keyboardColor: "#be123c",
  },
  [SkillNames.TOOL_CALLING]: {
    id: 10,
    name: "tool-calling",
    label: "Tool Calling",
    shortDescription: "Structured function calling, schema validation, and reliable action loops.",
    color: "#f97316",
    icon: "/assets/keyboard/icons/tool-calling.svg",
    keyboardIcon: "/assets/keyboard/icons/tool-calling.svg",
    keyboardColor: "#c2410c",
  },
  [SkillNames.AGENT_MEMORY]: {
    id: 11,
    name: "agent-memory",
    label: "Agent Memory & State",
    shortDescription: "Git-native Markdown memory (MarkMem) and persistent state graphs.",
    color: "#a855f7",
    icon: "/assets/keyboard/icons/agent-memory.svg",
    keyboardIcon: "/assets/keyboard/icons/agent-memory.svg",
    keyboardColor: "#7e22ce",
  },
  [SkillNames.MCP]: {
    id: 12,
    name: "mcp",
    label: "Model Context Protocol",
    shortDescription: "Standardized MCP servers and tool-context integrations for LLM agents.",
    color: "#22d3ee",
    icon: "/assets/keyboard/icons/mcp.svg",
    keyboardIcon: "/assets/keyboard/icons/mcp.svg",
    keyboardColor: "#0e7490",
  },
  [SkillNames.RAG]: {
    id: 13,
    name: "rag",
    label: "RAG",
    shortDescription: "Retrieval-Augmented Generation with hybrid search and graph context.",
    color: "#3b82f6",
    icon: "/assets/keyboard/icons/rag.svg",
    keyboardIcon: "/assets/keyboard/icons/rag.svg",
    keyboardColor: "#1d4ed8",
  },
  [SkillNames.PROMPT_ENG]: {
    id: 14,
    name: "prompt-eng",
    label: "Prompt & Context Eng",
    shortDescription: "System prompting, context compression, and structured reasoning chains.",
    color: "#eab308",
    icon: "/assets/keyboard/icons/prompt-eng.svg",
    keyboardIcon: "/assets/keyboard/icons/prompt-eng.svg",
    keyboardColor: "#a16207",
  },
  [SkillNames.LLM_EVAL]: {
    id: 15,
    name: "llm-eval",
    label: "LLM Evaluation",
    shortDescription: "LoCoMo benchmarks, ActLeak Bench audits, recall & latency harnesses.",
    color: "#ec4899",
    icon: "/assets/keyboard/icons/llm-eval.svg",
    keyboardIcon: "/assets/keyboard/icons/llm-eval.svg",
    keyboardColor: "#be185d",
  },

  // --- Frameworks & Libraries ---
  [SkillNames.REST_APIS]: {
    id: 16,
    name: "rest-apis",
    label: "REST APIs",
    shortDescription: "Clean, typed, production-hardened HTTP service contracts.",
    color: "#38bdf8",
    icon: "/assets/keyboard/icons/rest-apis.svg",
    keyboardIcon: "/assets/keyboard/icons/rest-apis.svg",
    keyboardColor: "#0284c7",
  },
  [SkillNames.WEBSOCKETS]: {
    id: 17,
    name: "websockets",
    label: "WebSockets",
    shortDescription: "Full-duplex real-time streaming for voice and multi-modal AI agents.",
    color: "#14b8a6",
    icon: "/assets/keyboard/icons/websockets.svg",
    keyboardIcon: "/assets/keyboard/icons/websockets.svg",
    keyboardColor: "#0f766e",
  },
  [SkillNames.FASTAPI]: {
    id: 18,
    name: "fastapi",
    label: "FastAPI",
    shortDescription: "High-performance async Python backends for AI & RAG microservices.",
    color: "#009688",
    icon: "/assets/keyboard/icons/fastapi.svg",
    keyboardIcon: "/assets/keyboard/icons/fastapi.svg",
    keyboardColor: "#00796b",
  },
  [SkillNames.TENSORFLOW]: {
    id: 19,
    name: "tensorflow",
    label: "TensorFlow",
    shortDescription: "Deep learning training, sequence pipelines, and production inference.",
    color: "#FF6F00",
    icon: "/assets/keyboard/icons/tensorflow.svg",
    keyboardIcon: "/assets/keyboard/icons/tensorflow.svg",
    keyboardColor: "#d95d00",
  },
  [SkillNames.PYTORCH]: {
    id: 20,
    name: "pytorch",
    label: "PyTorch",
    shortDescription: "Custom neural architectures, fine-tuning, and research experimentation.",
    color: "#EE4C2C",
    icon: "/assets/keyboard/icons/pytorch.svg",
    keyboardIcon: "/assets/keyboard/icons/pytorch.svg",
    keyboardColor: "#c8371c",
  },
  [SkillNames.SCIKIT_LEARN]: {
    id: 21,
    name: "scikitlearn",
    label: "Scikit-learn",
    shortDescription: "Classical ML, feature pipelines, and tabular forecasting models.",
    color: "#F7931E",
    icon: "/assets/keyboard/icons/scikitlearn.svg",
    keyboardIcon: "/assets/keyboard/icons/scikitlearn.svg",
    keyboardColor: "#cc7612",
  },
  [SkillNames.LIVEKIT]: {
    id: 22,
    name: "livekit",
    label: "LiveKit",
    shortDescription: "Real-time voice AI transport with VAD and noise-cancellation kiosks.",
    color: "#3b82f6",
    icon: "/assets/keyboard/icons/livekit.svg",
    keyboardIcon: "/assets/keyboard/icons/livekit.svg",
    keyboardColor: "#2563eb",
  },
  [SkillNames.LANGCHAIN]: {
    id: 23,
    name: "langchain",
    label: "LangChain",
    shortDescription: "Modular LLM chains, retrievers, and structured tool integrations.",
    color: "#1C3C3C",
    icon: "/assets/keyboard/icons/langchain.svg",
    keyboardIcon: "/assets/keyboard/icons/langchain.svg",
    keyboardColor: "#14532d",
  },
  [SkillNames.LANGGRAPH]: {
    id: 24,
    name: "langgraph",
    label: "LangGraph",
    shortDescription: "Stateful cyclic agent graphs with checkpointing and branching.",
    color: "#10b981",
    icon: "/assets/keyboard/icons/langgraph.svg",
    keyboardIcon: "/assets/keyboard/icons/langgraph.svg",
    keyboardColor: "#047857",
  },

  // --- Databases, Cloud & MLOps ---
  [SkillNames.MONGODB]: {
    id: 25,
    name: "mongodb",
    label: "MongoDB",
    shortDescription: "Flexible document storage for agent traces, payloads, and metadata.",
    color: "#47A248",
    icon: "/assets/keyboard/icons/mongodb.svg",
    keyboardIcon: "/assets/keyboard/icons/mongodb.svg",
    keyboardColor: "#00a324",
  },
  [SkillNames.POSTGRES]: {
    id: 26,
    name: "postgres",
    label: "PostgreSQL",
    shortDescription: "Production relational storage, pgvector, and transactional reliability.",
    color: "#336791",
    icon: "/assets/keyboard/icons/postgres.svg",
    keyboardIcon: "/assets/keyboard/icons/postgres.svg",
    keyboardColor: "#146888",
  },
  [SkillNames.NEO4J]: {
    id: 27,
    name: "neo4j",
    label: "Neo4j",
    shortDescription: "Knowledge graphs and Cypher queries powering GraphRAG pipelines.",
    color: "#008CC1",
    icon: "/assets/keyboard/icons/neo4j.svg",
    keyboardIcon: "/assets/keyboard/icons/neo4j.svg",
    keyboardColor: "#00739e",
  },
  [SkillNames.REDIS]: {
    id: 28,
    name: "redis",
    label: "Redis",
    shortDescription: "Sub-millisecond caching, queues, and real-time session state.",
    color: "#DC382D",
    icon: "/assets/keyboard/icons/redis.svg",
    keyboardIcon: "/assets/keyboard/icons/redis.svg",
    keyboardColor: "#b91c1c",
  },
  [SkillNames.VECTOR_DB]: {
    id: 29,
    name: "vector-db",
    label: "Vector Databases",
    shortDescription: "Dense embeddings, semantic indexing, and hybrid ANN retrieval.",
    color: "#7c3aed",
    icon: "/assets/keyboard/icons/vector-db.svg",
    keyboardIcon: "/assets/keyboard/icons/vector-db.svg",
    keyboardColor: "#5b21b6",
  },
  [SkillNames.AWS]: {
    id: 30,
    name: "aws",
    label: "AWS",
    shortDescription: "Cloud infrastructure, cost optimization, and scalable AI services.",
    color: "#FF9900",
    icon: "/assets/keyboard/icons/aws.svg",
    keyboardIcon: "/assets/keyboard/icons/aws.svg",
    keyboardColor: "#d97706",
  },
  [SkillNames.GCP]: {
    id: 31,
    name: "gcp",
    label: "GCP",
    shortDescription: "Google Cloud AI workflows, Vertex tooling, and cloud deployments.",
    color: "#4285F4",
    icon: "/assets/keyboard/icons/gcp.svg",
    keyboardIcon: "/assets/keyboard/icons/gcp.svg",
    keyboardColor: "#1a73e8",
  },
  [SkillNames.DOCKER]: {
    id: 32,
    name: "docker",
    label: "Docker",
    shortDescription: "Reproducible containers for ML services and agent sandboxes.",
    color: "#2496ED",
    icon: "/assets/keyboard/icons/docker.svg",
    keyboardIcon: "/assets/keyboard/icons/docker.svg",
    keyboardColor: "#0284c7",
  },
  [SkillNames.KUBERNETES]: {
    id: 33,
    name: "kubernetes",
    label: "Kubernetes",
    shortDescription: "Container orchestration, autoscaling, and resilient cluster ops.",
    color: "#326CE5",
    icon: "/assets/keyboard/icons/kubernetes.svg",
    keyboardIcon: "/assets/keyboard/icons/kubernetes.svg",
    keyboardColor: "#2557bd",
  },
  [SkillNames.MLFLOW]: {
    id: 34,
    name: "mlflow",
    label: "MLflow",
    shortDescription: "Experiment tracking, model registry, and reproducible ML runs.",
    color: "#0194E2",
    icon: "/assets/keyboard/icons/mlflow.svg",
    keyboardIcon: "/assets/keyboard/icons/mlflow.svg",
    keyboardColor: "#0277bd",
  },

  // --- Source Code Management ---
  [SkillNames.GITHUB]: {
    id: 35,
    name: "github",
    label: "GitHub",
    shortDescription: "Open-source workflows, CI/CD actions, and automated PR agents.",
    color: "#ffffff",
    icon: "/assets/keyboard/icons/github.svg",
    keyboardIcon: "/assets/keyboard/icons/github.svg",
    keyboardColor: "#24292f",
  },
  [SkillNames.GITLAB]: {
    id: 36,
    name: "gitlab",
    label: "GitLab",
    shortDescription: "Enterprise repositories, code reviews, and automated pipelines.",
    color: "#FC6D26",
    icon: "/assets/keyboard/icons/gitlab.svg",
    keyboardIcon: "/assets/keyboard/icons/gitlab.svg",
    keyboardColor: "#d95014",
  },
  [SkillNames.GIT]: {
    id: 37,
    name: "git",
    label: "Git",
    shortDescription: "Version control — and the backbone of MarkMem agent memory.",
    color: "#F05032",
    icon: "/assets/keyboard/icons/git.svg",
    keyboardIcon: "/assets/keyboard/icons/git.svg",
    keyboardColor: "#d93b1e",
  },
};

export type Experience = {
  id: number;
  periods: { start: string; end: string }[];
  title: string;
  company: string;
  image?: string;
  description: string[];
  episodes?: [string, string][];
  skills: SkillNames[];
};

export type ExpertisePillar = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: "harness" | "network" | "bot" | "cpu";
  tags: string[];
  episodes: [string, string][];
};

export const EXPERTISE: ExpertisePillar[] = [
  {
    id: "agent-harness",
    title: "Agent Harness Engineering",
    subtitle: "Evaluation • Guardrails • Tool Sandboxes",
    description:
      "Designing reproducible AI agent evaluation harnesses, deterministic benchmarking suites, PII write gates, and interventional safety audits for tool-using LLMs.",
    icon: "harness",
    tags: ["Eval Harnesses", "ActLeak Bench", "Presidio PII Gate", "Tool Sandboxes"],
    episodes: [
      [
        "Benchmarking & Eval Harnesses",
        "Built custom evaluation harnesses measuring latency and recall across memory backends — driving a 580x latency reduction and 83.3% recall on LoCoMo in MarkMem.",
      ],
      [
        "Interventional Tool-Use Audits",
        "Co-authored the ActLeak Bench protocol and Forget Consistent Coupling (FCC) audit to measure action-channel memory leaks and verify machine unlearning in tool-using agents.",
      ],
      [
        "Runtime Guardrails & Write Gates",
        "Integrated real-time Microsoft Presidio PII filtering gates and deterministic tool-execution boundaries for safe autonomous memory persistence.",
      ],
    ],
  },
  {
    id: "agentic",
    title: "Agentic AI & Orchestration",
    subtitle: "LangGraph • Multi-Agent • A2A • MCP",
    description:
      "Building autonomous AI agents that reason, plan, share context, and execute multi-step workflows across cloud infrastructure, research, and pricing engines.",
    icon: "network",
    tags: ["LangGraph", "Multi-Agent", "A2A", "MCP"],
    episodes: [
      [
        "Autonomous Cloud & Remediation Agents",
        "Developed cost-optimization agents (28% cloud spend reduction) and autonomous remediation agents for EagleLens.ai at Yash Technologies.",
      ],
      [
        "Dynamic OTA Pricing & Scraping Agents",
        "Built an automated competitor-research and dynamic hotel rate recommendation agent for HaulNova, plus agentic profile scraping on GetProjects.ai.",
      ],
    ],
  },
  {
    id: "genai",
    title: "Generative AI & RAG",
    subtitle: "LLMs • Hybrid RAG • Neo4j • Memory",
    description:
      "Production LLM applications powered by graph-backed RAG pipelines, git-native agent memory, semantic vector search, and real-time WebSocket workflows.",
    icon: "bot",
    tags: ["LLMs", "RAG", "Neo4j", "Git-Native Memory"],
    episodes: [
      [
        "Legal & Real Estate RAG (Oora.ai)",
        "Engineered FastAPI + LangGraph + Neo4j RAG pipelines that boosted legal PDF evaluation accuracy by 15% (Featured at AI Summit 2026).",
      ],
      [
        "MarkMem Agent Memory Architecture",
        "Replaced opaque vector databases with human-readable Git-backed Markdown memory and SQLite caching.",
      ],
    ],
  },
  {
    id: "ml",
    title: "Machine Learning & MLOps",
    subtitle: "Forecasting • PyTorch • Cloud Pipelines",
    description:
      "End-to-end machine learning models and cloud-ready FastAPI / Docker pipelines with monitoring, evaluation, and CI/CD reliability.",
    icon: "cpu",
    tags: ["PyTorch", "Scikit-learn", "Forecasting", "MLOps"],
    episodes: [
      [
        "Enterprise Cloud Spend Forecasting",
        "Trained and deployed historical expenditure forecasting models on cloud billing telemetry to support enterprise budget planning.",
      ],
      [
        "Production FastAPI & Cloud AI",
        "Containerized microservices with Docker, Kubernetes, PostgreSQL, Redis, and AWS/GCP deployment pipelines.",
      ],
    ],
  },
];

export const TOP_10_SKILLS: {
  rank: number;
  title: string;
  detail: string;
  icon: string;
  badge: string;
  gradient: string;
}[] = [
  {
    rank: 1,
    title: "Agent Harnesses",
    detail: "Eval harnesses, ActLeak Bench, PII write gates & tool sandboxes",
    icon: "/assets/keyboard/icons/agent-harness.svg",
    badge: "Core Stack",
    gradient: "#e50914 0%, #3b0408 55%, #110405 100%",
  },
  {
    rank: 2,
    title: "Agentic AI",
    detail: "Autonomous multi-step planning, remediation & pricing agents",
    icon: "/assets/keyboard/icons/multi-agent.svg",
    badge: "Production",
    gradient: "#b3121b 0%, #2b0508 60%, #120608 100%",
  },
  {
    rank: 3,
    title: "RAG Pipelines",
    detail: "Hybrid retrieval, PDF parsing & Neo4j knowledge graphs",
    icon: "/assets/keyboard/icons/rag.svg",
    badge: "Featured",
    gradient: "#1d4ed8 0%, #0b1a4a 60%, #050914 100%",
  },
  {
    rank: 4,
    title: "LangGraph & MCP",
    detail: "Stateful agent graphs, tool protocols & A2A coordination",
    icon: "/assets/keyboard/icons/langgraph.svg",
    badge: "Core Stack",
    gradient: "#047857 0%, #063529 60%, #04120e 100%",
  },
  {
    rank: 5,
    title: "LLM Evaluation",
    detail: "LoCoMo benchmarking, recall/latency tuning & safety audits",
    icon: "/assets/keyboard/icons/llm-eval.svg",
    badge: "Research",
    gradient: "#7e22ce 0%, #2e0f4f 60%, #0e0518 100%",
  },
  {
    rank: 6,
    title: "Python & FastAPI",
    detail: "High-throughput async AI backends, WebSockets & REST APIs",
    icon: "/assets/keyboard/icons/fastapi.svg",
    badge: "Core Stack",
    gradient: "#0f766e 0%, #093432 60%, #041212 100%",
  },
  {
    rank: 7,
    title: "PyTorch & ML",
    detail: "Deep learning, forecasting models & Scikit-learn pipelines",
    icon: "/assets/keyboard/icons/pytorch.svg",
    badge: "Production",
    gradient: "#c2410c 0%, #431407 60%, #140704 100%",
  },
  {
    rank: 8,
    title: "Vector & Graph DBs",
    detail: "Neo4j, SQLite caches, PostgreSQL, MongoDB & Redis",
    icon: "/assets/keyboard/icons/neo4j.svg",
    badge: "Production",
    gradient: "#0369a1 0%, #0c2d48 60%, #050f18 100%",
  },
  {
    rank: 9,
    title: "Cloud AI (AWS/GCP)",
    detail: "Cloud spend optimization & scalable model deployment",
    icon: "/assets/keyboard/icons/aws.svg",
    badge: "Production",
    gradient: "#b45309 0%, #3f1d06 60%, #140a03 100%",
  },
  {
    rank: 10,
    title: "Docker & MLOps",
    detail: "Kubernetes, MLflow, CI/CD & production monitoring",
    icon: "/assets/keyboard/icons/docker.svg",
    badge: "MLOps",
    gradient: "#3730a3 0%, #171547 60%, #070617 100%",
  },
];

export type ResearchItem = {
  title: string;
  venue: string;
  description: string;
  href: string;
  tags: string[];
};

export const RESEARCH: ResearchItem[] = [
  {
    title: "ActLeak: Action Channel Memory Leaks in Tool Using LLM Agents",
    venue: "IJSRET • 2026",
    description:
      "Co-authored research formalizing LLM action-channel memory leaks via a three-layer interventional audit, introducing Forget Consistent Coupling (FCC) and the ActLeak Bench protocol to bound residual tool selection bias and verify true behavioural machine unlearning.",
    href: "https://ijsret.com/2026/09/16/actleak-action-channel-memory-leaks-in-tool-using-llm-agents/",
    tags: ["LLM Agents", "Machine Unlearning", "FCC", "ActLeak Bench"],
  },
];

export const EDUCATION = {
  degree: "M.Tech (Dual Degree) — Artificial Intelligence & Data Science",
  institution: "Devi Ahilya Vishwavidyalaya",
  period: "May 2021 – Jan 2026",
};

export const CERTIFICATES = [
  {
    title: "Data Science Masters",
    issuer: "PW Skills",
    href: "https://pwskills.com/learn/certificate/62212649-987c-47c2-a14c-6a637024f66e/",
  },
  {
    title: "Level 3 Gen AI",
    issuer: "Google Cloud",
    href: "https://www.cloudskillsboost.google/public_profiles/7e2d9ca2-5884-4469-92c8-8b55bfeb0a97/badges/5207612?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share",
  },
];

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    periods: [{ start: "Feb 2026", end: "Present" }],
    title: "Data Science Trainee (Full-Time)",
    company: "Yash Technologies",
    image: "/images/yash-technologies.jpg",
    description: [
      "EagleLens.ai: Built, trained, and deployed an ML forecasting model on historical cloud expenditure data to predict future cost trends for enterprise budget planning.",
      "Developed intelligent cost-optimization AI agents automating savings recommendations, reducing unnecessary cloud expenditure by 28% and recovering significant budget.",
      "Developed an autonomous remediation agent integrating with client cloud infrastructure to identify issues and execute corrective actions with ongoing monitoring.",
    ],
    episodes: [
      [
        "EagleLens.ai Forecasting",
        "Built, trained, and deployed an ML forecasting model on historical cloud expenditure data to predict future cost trends for enterprise budget planning.",
      ],
      [
        "Cost-Optimization AI Agents",
        "Developed intelligent cost-optimization AI agents automating savings recommendations, cutting unnecessary cloud expenditure by 28%.",
      ],
      [
        "Autonomous Remediation Agent",
        "Integrated an autonomous remediation agent with client cloud infrastructure to detect anomalies and execute corrective actions continuously.",
      ],
    ],
    skills: [
      SkillNames.PYTHON,
      SkillNames.TIME_SERIES,
      SkillNames.AGENT_HARNESS,
      SkillNames.MULTI_AGENT,
      SkillNames.AWS,
      SkillNames.GCP,
      SkillNames.DOCKER,
      SkillNames.GITHUB,
    ],
  },
  {
    id: 2,
    periods: [{ start: "Aug 2025", end: "Jan 2026" }],
    title: "AI Engineer Intern",
    company: "dooritt",
    image: "/images/dooritt.png",
    description: [
      "Spearheaded Oora.ai (Featured at AI Summit 2026), engineering a FastAPI, LangGraph, and Neo4j backend for generative AI and RAG pipelines that improved legal evaluation accuracy from PDFs by 15%.",
      "Architected an autonomous generative AI research agent ingesting live market data to generate real-time, location-specific intelligence and comprehensive area reports.",
    ],
    episodes: [
      [
        "Oora.ai — AI Summit 2026",
        "Engineered a FastAPI, LangGraph, and Neo4j backend for generative AI and RAG pipelines improving legal PDF evaluation accuracy by 15%.",
      ],
      [
        "Live Market Research Agent",
        "Architected an autonomous generative AI research agent ingesting live market data to generate location-specific intelligence and area reports.",
      ],
    ],
    skills: [
      SkillNames.PYTHON,
      SkillNames.FASTAPI,
      SkillNames.LANGGRAPH,
      SkillNames.NEO4J,
      SkillNames.RAG,
      SkillNames.LIVEKIT,
      SkillNames.WEBSOCKETS,
      SkillNames.DOCKER,
    ],
  },
  {
    id: 3,
    periods: [{ start: "Mar 2025", end: "Aug 2025" }],
    title: "AI Intern",
    company: "Supersourcing Technologies • LinkedIn Top 20 Startup",
    image: "/images/supersourcing.jpg",
    description: [
      "Architected FastAPI pipelines on GetProjects.ai with agentic scraping and semantic vector search, automating agency profile generation and reducing onboarding time by 30%.",
      "Led end-to-end GenAI development using LLMs, LangChain, and RAG, deploying NLP chatbots with real-time data visualization that increased actionable business insights by 25%.",
    ],
    episodes: [
      [
        "GetProjects.ai Pipelines",
        "Architected FastAPI pipelines with agentic scraping and semantic vector search, automating agency profile generation and cutting onboarding time by 30%.",
      ],
      [
        "GenAI Chatbots & Analytics",
        "Led end-to-end GenAI development using LLMs, LangChain, and RAG, deploying NLP chatbots with real-time visualization (+25% actionable insights).",
      ],
    ],
    skills: [
      SkillNames.PYTHON,
      SkillNames.FASTAPI,
      SkillNames.LANGCHAIN,
      SkillNames.RAG,
      SkillNames.VECTOR_DB,
      SkillNames.NLP,
      SkillNames.POSTGRES,
      SkillNames.GIT,
    ],
  },
];

export const themeDisclaimers = {
  light: [
    "Warning: Light mode emits a gazillion lumens of pure radiance!",
    "Caution: Light mode ahead! Please don't try this at home.",
  ],
  dark: [
    "Dark mode activated! Welcome back to the shadows.",
  ],
};

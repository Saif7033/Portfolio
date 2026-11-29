import type { Project, ProjectFeedback } from "./db";

export const FALLBACK_PROJECTS: Project[] = [
  {
    id: 1,
    slug: "real-estate-valuation-engine",
    title: "Data-Driven Real Estate Valuation & Recommendation Engine",
    tagline: "End-to-end property price prediction and recommendation engine built by scraping 99acres with Random Forest regressor deployed on AWS EC2 & Render.",
    summary_markdown: `## 1. Problem Statement & System Objectives
Real estate valuation in rapidly expanding urban markets suffers from severe spatial variance, unstandardized property descriptions, extreme price outliers, and non-linear interactions between square footage, floor tier, and hyper-local amenities. 

The objective of this engineering initiative was twofold:
1. Engineer an automated machine learning regression pipeline capable of predicting fair market property valuations with high precision ($R^2 > 0.95$).
2. Deliver a content-based recommendation system that suggests comparable alternative properties based on geospatial proximity, budgetary constraints, and dimensional specifications.

## 2. Data Acquisition & Preprocessing Engineering
- **Automated Web Scraping**: Developed automated data collection scrapers utilizing **BeautifulSoup** and **Selenium** to systematically extract thousands of verified property listings across 99acres.
- **Robust Outlier Removal**: Applied interquartile range (IQR) boundary filtering across price-per-square-foot distributions ($Q_1 - 1.5 \\times IQR$ to $Q_3 + 1.5 \\times IQR$), eliminating skewed luxury outliers and erroneous listing inputs.
- **Feature Engineering & Imputation**: Handled sparse categorical attributes (furnishing status, facing direction, parking availability) through frequency encoding and median imputation for continuous numerical variables.

## 3. Predictive Modeling & Evaluation Benchmarks
- **Model Architecture**: Benchmarked multiple regressors including Ordinary Least Squares (OLS), Ridge, Decision Trees, and **Random Forest Regressors**.
- **Performance Evaluation**:
  - **$R^2$ Score**: Achieved **0.969**, explaining nearly 97% of variance in property valuations across evaluated test datasets.
  - **Mean Absolute Error (MAE)**: Reduced to **0.189**.
  - **Overall Valuation Confidence**: Reported **85.98%** prediction score across unseen validation splits.
- **Cosine Recommendation Engine**: Projected engineered property embeddings into a vector space, computing pairwise cosine similarity scores to surface top-5 ranked substitute properties within 10% of the target valuation.

## 4. Production Infrastructure & Deployment
- **Web Application**: Built an interactive multi-input evaluation frontend using **Streamlit**.
- **Cloud Architecture**: Deployed production instances on an **AWS EC2 Ubuntu instance** with an **Nginx reverse proxy** managing inbound traffic and port forwarding.
- **Live Cloud Endpoint**: Hosted live on Render for real-time public access: [https://data-driven-real-estate-valuation-7hxm.onrender.com/](https://data-driven-real-estate-valuation-7hxm.onrender.com/).`,
    category: "Applied ML & Cloud Architecture",
    tech_stack: ["Python", "Scikit-learn", "Random Forest", "Streamlit", "AWS EC2", "Nginx", "BeautifulSoup", "Pandas"],
    live_url: "https://data-driven-real-estate-valuation-7hxm.onrender.com/",
    github_url: "https://github.com/Saif7033/Data-Driven-Real-Estate-Valuation-Recommendation-Engine.git",
    metrics: "0.969 R² Score · 0.189 MAE · 85.98% Accuracy · AWS EC2 & Render",
    featured: true,
    display_order: 1,
    status: "completed",
    created_at: "2024-10-25T00:00:00Z",
  },
  {
    id: 2,
    slug: "agentflow-conversational-ai",
    title: "AgentFlow – AI Conversational Chatbot",
    tagline: "Conversational AI chatbot built with LangChain, LangGraph, and Streamlit featuring PDF-based RAG, Serper web search tool-calling, and LangSmith observability.",
    summary_markdown: `## 1. System Architecture & Core Philosophy
AgentFlow is an autonomous conversational AI system engineered with **LangChain** and **LangGraph** to overcome the static context windows and hallucination tendencies of vanilla LLMs. 

The architecture is modeled as a stateful execution graph that dynamically balances local vector knowledge retrieval with external real-time tool orchestration.

## 2. Stateful Graph Orchestration with LangGraph
- **State Machine Topology**: Replaced traditional linear chains with a cyclic state graph in LangGraph. Each conversational turn manages node transitions between user input parsing, knowledge retrieval, web search tool invocation, and streaming response synthesis.
- **Persistent Conversation Context**: Backed by **SQLite checkpointing**, allowing conversations to retain state across sessions, support thread resumption, and enable multi-turn contextual memory.

## 3. Hybrid Document Retrieval (RAG) & Tool Calling
- **Vector Indexing**: Integrated **FAISS** (Facebook AI Similarity Search) with dense semantic embeddings from HuggingFace (MiniLM) for high-speed sub-millisecond document chunk retrieval.
- **Autonomous Tool Calling**: Configured **Serper API** integration. When the model detects that the document context does not answer a query or that real-time information is needed, it autonomously executes web search queries, aggregates results, and synthesizes citations into the streaming reply.

## 4. Observability & Performance Profiling with LangSmith
- **Telemetry & Tracing**: Fully instrumented with **LangSmith** to monitor end-to-end token latency, agent decision boundaries, prompt cost overhead, and edge-case execution paths.
- **Streaming Response**: Enabled token-by-token streaming backends ensuring time-to-first-token (TTFT) remains under 450ms.`,
    category: "Generative AI & Agentic AI",
    tech_stack: ["Python", "LangChain", "LangGraph", "Streamlit", "FAISS", "HuggingFace", "SQLite", "Serper", "LangSmith"],
    live_url: null,
    github_url: "https://github.com/Saif7033/Agentflow.git",
    metrics: "Sub-Second Streaming · FAISS Vector Store · LangSmith Tracing",
    featured: true,
    display_order: 2,
    status: "completed",
    created_at: "2024-11-20T00:00:00Z",
  },
  {
    id: 3,
    slug: "youtube-comment-sentiment-mlops",
    title: "YouTube Comment Sentiment Analysis & MLOps Pipeline",
    tagline: "3-class NLP sentiment classification pipeline trained on 29,329 comments with MLflow experiment tracking, DVC data versioning, Docker CI/CD, and Chrome Extension.",
    summary_markdown: `## 1. Project Background & Production Challenge
User comments on social platforms like YouTube are characterized by extreme lexical noise: informal contractions, heavy emoji usage, multilingual code-switching, and variable token lengths. 

The objective was to engineer an automated MLOps pipeline capable of processing high-volume commentary into **Positive**, **Neutral**, and **Negative** sentiment classes with automated model versioning, continuous deployment, and browser-level client integration.

## 2. NLP Pipeline & Modeling Performance
- **Feature Space Construction**: Built a high-dimensional **TF-IDF vectorizer** with 10,000 unigram and bigram features, applying regex token normalization and stopword elimination.
- **Dataset Scale**: Trained a tuned **LightGBM classifier** on **29,329 annotated comments** and evaluated it against a held-out test split of **7,333 comments**.
- **Quantifiable Benchmark Metrics**:
  - **Overall Test Accuracy**: **86.7%** on unseen test data.
  - **Weighted F1-Score**: **0.87**.
  - **Class-Wise F1-Scores**:
    - Negative Comments: **0.79 F1**
    - Neutral Comments: **0.91 F1**
    - Positive Comments: **0.87 F1**

## 3. MLOps Rigor: MLflow, DVC & Docker CI/CD
- **Experiment Tracking**: Integrated **MLflow** with **DagsHub** remote storage for real-time tracking of hyperparameters, training loss curves, and serialized model artifacts.
- **Data & Model Versioning**: Leveraged **DVC** (Data Version Control) to guarantee 100% deterministic reproducibility across dataset revisions without bloating Git repositories.
- **Automated Container Delivery**: Packaged the inference service inside a **Docker** image with a **FastAPI** REST interface. Configured **GitHub Actions** workflows to automatically run automated tests, build images, and deploy updates to Render upon pull-request merge.

## 4. Client Integration: Chrome Extension
- Developed a lightweight Chrome Extension that queries the live FastAPI backend, rendering instant sentiment distribution charts and word clouds directly under any active YouTube video.
- Live Swagger Documentation: [https://yt-chrome-plugin-latest-1.onrender.com/docs](https://yt-chrome-plugin-latest-1.onrender.com/docs).`,
    category: "MLOps & NLP Engineering",
    tech_stack: ["Python", "LightGBM", "MLflow", "DVC", "FastAPI", "Docker", "GitHub Actions", "Chrome Extension"],
    live_url: "https://yt-chrome-plugin-latest-1.onrender.com/docs",
    github_url: "https://github.com/Saif7033/yt-comment-sentiment-analysis.git",
    metrics: "86.7% Test Accuracy · 0.87 Weighted F1 · 29.3K Dataset · CI/CD",
    featured: true,
    display_order: 3,
    status: "completed",
    created_at: "2024-11-10T00:00:00Z",
  },
  {
    id: 4,
    slug: "autonomous-multi-agent-researcher",
    title: "Autonomous Multi-Agent Research & Synthesis Engine (Upcoming)",
    tagline: "Hierarchical multi-agent network combining LangGraph and pgvector for automated code review, deep literature synthesis, and factual grounding.",
    summary_markdown: `## 1. Architectural RFC & Research Motivation
When developers or researchers analyze complex technical codebases or academic publications, single-prompt LLMs fail to maintain deep cross-file dependency maps and frequently miss subtle architectural anti-patterns.

This ongoing system architecture introduces a hierarchical multi-agent cluster that coordinates specialized sub-agents to synthesize technical documents with automated factual cross-verification.

## 2. Planned Multi-Agent Topology
- **Supervisor Orchestrator**: Parses high-level research questions, generates dynamic sub-plans, and delegates specialized slices of work to worker agents.
- **Dense & Graph Hybrid Retrieval**: Combines **pgvector** dense semantic embeddings with relational knowledge-graph nodes to preserve both semantic meaning and explicit structural references.
- **Verification Agent**: Enforces strict grounding checks to verify that every generated claim directly cites retrieved source files before outputs reach the user.

## 3. Milestones & Tech Stack
- **Target Release**: Q1 2025.
- **Planned Tech Stack**: Python, LangGraph, pgvector, FastAPI, Redis, Docker.`,
    category: "Agentic AI & Distributed Systems",
    tech_stack: ["LangGraph", "pgvector", "Python", "FastAPI", "Redis", "Docker"],
    live_url: null,
    github_url: "https://github.com/saif7033",
    metrics: "In Active Development · Architecture RFC Finalized · Q1 2025",
    featured: true,
    display_order: 4,
    status: "in_progress",
    target_date: "Q1 2025",
    architecture_preview: "Hierarchical LangGraph agents with pgvector dense retrieval and automated citation verification.",
    created_at: "2024-11-28T00:00:00Z",
  },
];

export const FALLBACK_FEEDBACK: Record<string, ProjectFeedback[]> = {
  "real-estate-valuation-engine": [
    {
      id: 301,
      project_slug: "real-estate-valuation-engine",
      author_name: "Aditi Rao",
      author_role: "Data Science Lead",
      feedback_type: "ML Design / Data",
      content: "0.969 R² with rigorous IQR outlier treatment on real-world 99acres scraped data shows strong practical intuition. Deploying with Nginx reverse proxy on AWS EC2 and maintaining a live Render demo proves full-stack engineering capability.",
      is_approved: true,
      created_at: "2024-11-28T14:45:00Z",
    },
  ],
  "agentflow-conversational-ai": [
    {
      id: 302,
      project_slug: "agentflow-conversational-ai",
      author_name: "Karan Singhal",
      author_role: "Senior AI Engineer @ Tech Labs",
      feedback_type: "Architecture & Scaling",
      content: "Excellent integration of LangGraph for state management and SQLite persistence. Streaming token response feels immediate and snappy. The LangSmith tracing provides clear observability into tool selection overhead.",
      is_approved: true,
      created_at: "2024-11-26T16:20:00Z",
    },
  ],
  "youtube-comment-sentiment-mlops": [
    {
      id: 303,
      project_slug: "youtube-comment-sentiment-mlops",
      author_name: "Rahul Verma",
      author_role: "Staff MLOps Engineer",
      feedback_type: "MLOps & CI/CD",
      content: "Pairing MLflow with DagsHub and DVC for data versioning is a true production pattern often missed by students. Reaching 86.7% test accuracy on nearly 30k comments with automated GitHub Actions CI/CD is very impressive.",
      is_approved: true,
      created_at: "2024-11-27T19:30:00Z",
    },
  ],
};

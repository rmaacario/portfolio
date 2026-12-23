/**
 * Single source of truth for the portfolio content.
 * Edit values here — every section reads from this file.
 */

export const site = {
  name: "Rafael Macário Fernandes",
  shortName: "Rafael Macário",
  role: "AI Engineer",
  headline: "I build LLM apps, check that they work and keep them running.",
  steps: [
    { title: "Build", text: "Agents and RAG systems that call real APIs.", tools: ["LangChain", "LangGraph", "MCP"], href: "#work" },
    { title: "Check", text: "Tests that catch wrong and invented answers.", tools: ["DeepEval", "Promptfoo", "pytest"], href: "#evaluation" },
    { title: "Track", text: "Traces and scores for each call, with personal data masked.", tools: ["Langfuse", "LiteLLM"], href: "#evaluation" },
    { title: "Run", text: "The gateways, queues and deployment behind them.", tools: ["Docker", "Kubernetes", "RabbitMQ"], href: "#experience" },
  ],
  tagline:
    "I build LLM apps and agents, test whether they work and track them once people use them. I also set up what runs behind them: gateways, queues, access control and deployment.",
  highlights: [
    { value: "6", label: "AI agents in production", href: "#work" },
    { value: "38", label: "AI tutorials published", href: "#evaluation" },
    { value: "3", label: "papers in 2026", href: "#research" },
  ],
  intro:
    "I'm an AI engineer. At WiLine I led the AI project, put six agents into production and built the service that checks their answers for invented content. I'm also a PhD candidate in Computational Linguistics at the University of São Paulo.",
  location: "São Paulo, Brazil",
  email: "rafael.macario@usp.br",
  resumeUrl: "/resume-rafael-fernandes.pdf",
  // Drop a square photo at /public/me.jpg (or change the name). Falls back to a
  // monogram if the file is missing.
  photo: "me.jpg",
  initials: "RMF",
  available: true,
  availability: "Open to opportunities",
  // Used for SEO / Open Graph.
  url: "https://rmaacario.github.io",
  languages: [
    { name: "Portuguese", level: "Native" },
    { name: "English", level: "C2" },
    { name: "Spanish", level: "B2" },
  ],
};

export const socials = [
  { label: "GitHub", href: "https://github.com/rmaacario", icon: "github" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/rafaelmacariofernandes/",
    icon: "linkedin",
  },
  {
    label: "Google Scholar",
    href: "https://scholar.google.com/citations?user=OoIPg3AAAAAJ&hl=en",
    icon: "scholar",
  },
  {
    label: "ACL Anthology",
    href: "https://aclanthology.org/people/r/rafael-fernandes/",
    icon: "book",
  },
  { label: "Email", href: "mailto:rafael.macario@usp.br", icon: "mail" },
];

export type LinkType = "github" | "colab" | "paper" | "site" | "demo";
export type ProjectLink = { label: string; href: string; type: LinkType };

// A card visual: either a real image, or a generated motif drawn in SVG.
export type Cover =
  | { type: "image"; src: string; alt: string; pos?: string }
  | { type: "collage"; srcs: string[]; alt: string }
  | { type: "logo"; src: string; alt: string }
  | { type: "chats"; items: { src: string; alt: string }[] }
  | { type: "results"; title: string; rows: { label: string; value: number }[] }
  | { type: "motif"; motif: "corpus" | "finetune" | "mteval" | "rag" | "bert" | "agents" | "report" | "loop" };

export type Project = {
  title: string;
  blurb: string;
  // Short tag shown on the card (e.g. "Research", "Production").
  kind: "Research" | "Production" | "Open source";
  year: string;
  tags: string[];
  cover: Cover;
  // Optional highlighted metric, e.g. "5,028 sentence pairs".
  metric?: string;
  links: ProjectLink[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "Six AI agents in production at WiLine",
    kind: "Production",
    year: "2025–2026",
    blurb:
      "Customers and the network operations team needed quick answers from product pages and internal docs. I built six LangChain agents and all the services behind them: crawling, chunking, embeddings, hybrid search and reranking. They call APIs to check coverage, look up plans and prices, pass contacts to sales and open support tickets.",
    metric: "5 for customers and visitors, 1 for the network team",
    tags: ["LangChain", "RAG", "Tool calling", "FAISS", "Hybrid search", "Python"],
    cover: {
      type: "chats",
      items: [
        { src: "covers/chat-answer.webp", alt: "The Edge Cloud agent answers a question and links its source" },
        { src: "covers/chat-ticket.webp", alt: "The wiline.com agent opens a support ticket and gives its number" },
      ],
    },
    links: [
      { label: "wiline.com", href: "https://www.wiline.com", type: "site" },
      { label: "Connect", href: "https://connect.wiline.com/", type: "site" },
      { label: "SD-WAN", href: "https://sd-wan.wiline.com/", type: "site" },
      { label: "Edge Cloud", href: "https://wec.wiline.com/docs", type: "site" },
      { label: "2gether", href: "https://2gether-docs.wiline.com/", type: "site" },
    ],
    featured: true,
  },
  {
    title: "A service that checks AI answers",
    kind: "Production",
    year: "2026",
    blurb:
      "Sending every answer to an LLM judge would mean paying for every conversation. This service compares each sentence with its source using small self-hosted models, and only suspicious answers go to an LLM. It also summarizes phone calls and checks the summaries.",
    metric: "F1 from 0.857 to 0.933 on 13 test cases",
    tags: ["FastAPI", "NLI", "RabbitMQ", "Kubernetes", "PyTorch"],
    cover: {
      type: "results",
      title: "F1 score on 13 test cases",
      rows: [
        { label: "Sentence similarity", value: 0.8 },
        { label: "NLI model", value: 0.857 },
        { label: "Both together", value: 0.933 },
      ],
    },
    links: [
      {
        label: "Read the white paper",
        href: "https://wec.wiline.com/resources/rag-hallucination-eval",
        type: "paper",
      },
    ],
    featured: true,
  },
  {
    title: "Monthly SEO reports written by AI",
    kind: "Production",
    year: "2025–2026",
    blurb:
      "Product managers had to dig through Google's pages to see how their docs were doing. I proposed and built a tool that collects Search Console and Analytics data, has GPT-4o write the findings and emails each manager a PDF. A dashboard shows the history and a six-month forecast. The original belongs to WiLine, so the screenshot and code are from a new version with made-up data.",
    metric: "3 products, one report each per month",
    tags: ["GPT-4o", "PostgreSQL", "GitLab CI", "Kubernetes", "Plotly Dash"],
    cover: { type: "image", src: "covers/seo-dashboard.webp", alt: "Search dashboard with made-up data: clicks, times shown, click rate, page views and a weekly chart" },
    links: [
      { label: "Sample version", href: "https://github.com/rmaacario/seo-report", type: "github" },
    ],
    featured: true,
  },
  {
    title: "A parser that repairs itself",
    kind: "Open source",
    year: "2026",
    blurb:
      "Parsers break when a website changes. When this one breaks, Claude Code reads the page through a small MCP server, writes a fix and tests it against every page saved before. The fix then waits for a person to approve it.",
    metric: "9 of 9 test cases, about 3 to 4 cents per repair",
    tags: ["Claude Code", "MCP", "Python", "Evals", "GitHub Actions"],
    cover: { type: "image", src: "covers/parser-repair.webp", alt: "Output from a saved run: the broken parser misses every price and the repaired one finds them" },
    links: [
      { label: "GitHub", href: "https://github.com/rmaacario/parser-repair-loop", type: "github" },
    ],
    featured: true,
  },
  {
    title: "Health insurance assistant",
    kind: "Open source",
    year: "2026",
    blurb:
      "Upload the PDF of a health plan and ask about costs, coverage and exclusions. It answers from the document, highlights the closest sentence in it and is told to say when the answer isn't there.",
    metric: "Tests run without an API key",
    tags: ["FastAPI", "LangChain", "FAISS", "GPT-4o-mini", "pytest"],
    cover: { type: "image", src: "covers/health-insurance.webp", alt: "The assistant answers a question about a sample plan and highlights the sentence that supports it" },
    links: [
      { label: "GitHub", href: "https://github.com/rmaacario/health-insurance-rag", type: "github" },
    ],
    featured: true,
  },
];

export type Paper = {
  title: string;
  venue: string;
  year: string;
  summary: string;
  links: ProjectLink[];
};

export const papers: Paper[] = [
  {
    title:
      "USP at SHROOM-Visions: Why Informative Proxy Visual Signals Do Not Localize Hallucinated Spans",
    venue: "UncertaiNLP workshop, EMNLP",
    year: "2026",
    summary:
      "I fine-tuned XLM-R to mark invented text in image descriptions and probed the internal states of a vision-language model for extra signal.",
    links: [
      { label: "Paper", href: "https://aclanthology.org/2026.uncertainlp-main.47/", type: "paper" },
      { label: "Code", href: "https://github.com/rmaacario/shroom-visions-2026", type: "github" },
    ],
  },
  {
    title:
      "Cross-Lingual Transfer from Portuguese to Nheengatu: Evidence for Contact-Induced Convergence as a Computational Bridge",
    venue: "LaTeLL",
    year: "2026",
    summary:
      "A Portuguese and Nheengatu parallel corpus from four sources, and a fine-tuned XLM-R that finds the right translation first 24.7% of the time, against 14.5% for LaBSE.",
    links: [
      { label: "Paper", href: "https://aclanthology.org/2026.latell-1.6/", type: "paper" },
      { label: "Code", href: "https://github.com/rmaacario/nheengatu-crosslingual", type: "github" },
      {
        label: "Colab",
        href: "https://colab.research.google.com/github/rmaacario/nheengatu-crosslingual/blob/main/notebooks/colab/finetune_xlmr.ipynb",
        type: "colab",
      },
    ],
  },
  {
    title:
      "USP at AmericasNLP 2026 Shared Task: Culturally-Aware Image Captioning for Indigenous Languages",
    venue: "AmericasNLP workshop, ACL",
    year: "2026",
    summary:
      "Qwen3-VL describes the image and a fine-tuned NLLB-200 translates it into five Indigenous languages. Third place in Guaraní in the human evaluation.",
    links: [
      { label: "Paper", href: "https://aclanthology.org/2026.americasnlp-6.25/", type: "paper" },
      { label: "Code", href: "https://github.com/rmaacario/americasnlp2026-usp", type: "github" },
      { label: "Poster", href: "banners/americasnlp-poster.png", type: "paper" },
    ],
  },
];

// Brand-logo wall (logos live in /public/logos, generated from simple-icons).
// `dark` flags logos that are near-black/very dark and need lightening in dark mode.
export type TechLogo = { name: string; slug: string; ext?: "webp"; dark?: boolean };
export const evaluation = {
  lead:
    "The first item runs in production at WiLine. The others are tutorials I wrote there, each one built and run on a real server, with the results I got.",
  allHref: "https://wec.wiline.com/docs/tutorials/",
  groups: [
    {
      title: "Check",
      items: [
        {
          tools: ["FastAPI", "PyTorch", "RabbitMQ"],
          title: "Find invented content in AI answers",
          result:
            "A production service I built at WiLine. It compares each sentence with its source and sends only the doubtful ones to an LLM judge.",
          href: "https://wec.wiline.com/resources/rag-hallucination-eval",
        },
        {
          tools: ["DeepEval"],
          title: "Decide if a new model is worth it",
          result:
            "On 16 questions, the new model did no better and used 5.5 times more completion tokens. I kept the smaller one.",
          href: "https://wec.wiline.com/docs/tutorials/deepeval-regression-testing-wiline-inference/",
        },
        {
          tools: ["Promptfoo", "Synthetic data"],
          title: "Build a test set and compare models",
          result:
            "I generated and reviewed 40 support tickets. A 3B model got 85% right. Two larger reasoning models got 47.5% and 15%.",
          href: "https://wec.wiline.com/docs/tutorials/synthetic-eval-datasets-wiline-inference/",
        },
      ],
    },
    {
      title: "Track",
      items: [
        {
          tools: ["Langfuse", "LLM judge"],
          title: "Trace and score live calls",
          result:
            "Langfuse records each step, a judge scores the answer, and the failures become new test cases.",
          href: "https://wec.wiline.com/docs/tutorials/observe-production-langfuse-wiline/",
        },
        {
          tools: ["Langfuse", "Tool calling"],
          title: "Find where an agent went wrong",
          result:
            "The trace separates bad reasoning from a failed tool, including wrong answers that raise no error.",
          href: "https://wec.wiline.com/docs/tutorials/component-tracing-agent-tool-calls-wiline/",
        },
        {
          tools: ["LiteLLM", "Presidio", "Langfuse"],
          title: "Mask personal data in the logs",
          result:
            "Names and emails are hidden in the traces, and the person still gets the full answer.",
          href: "https://wec.wiline.com/docs/tutorials/mask-logs-not-responses-langfuse-gateway/",
        },
      ],
    },
    {
      title: "Run",
      items: [
        {
          tools: ["LiteLLM", "Load testing"],
          title: "Find what slows a gateway down",
          result:
            "One blocking call made some requests stall or fail under load. Making it async fixed both.",
          href: "https://wec.wiline.com/docs/tutorials/load-test-llm-gateway-blocking-callback/",
        },
        {
          tools: ["LiteLLM", "Routing"],
          title: "Send each request to the right model",
          result:
            "I compared rules with an LLM classifier. The classifier judged short, hard prompts better but added about half a second or more.",
          href: "https://wec.wiline.com/docs/tutorials/litellm-complexity-routing/",
        },
        {
          tools: ["authentik", "Langfuse"],
          title: "Control who can see the traces",
          result:
            "Single sign-on for a self-hosted Langfuse, so access follows the company login.",
          href: "https://wec.wiline.com/docs/tutorials/sso-langfuse-authentik-oidc/",
        },
      ],
    },
  ],
};

export const techStack: { group: string; items: TechLogo[] }[] = [
  {
    group: "Agentic AI & LLMs",
    items: [
      { name: "LangChain", slug: "langchain", dark: true },
      { name: "LangGraph", slug: "langgraph", dark: true },
      { name: "MCP", slug: "mcp", dark: true },
      { name: "Claude Code", slug: "claude" },
      { name: "OpenAI", slug: "openai", dark: true },
      { name: "Ollama", slug: "ollama", dark: true },
    ],
  },
  {
    group: "LLM evaluation & tracing",
    items: [
      { name: "Langfuse", slug: "langfuse" },
      { name: "DeepEval", slug: "deepeval", ext: "webp" },
      { name: "Promptfoo", slug: "promptfoo", ext: "webp" },
      { name: "LiteLLM", slug: "litellm", ext: "webp" },
      { name: "pytest", slug: "pytest" },
    ],
  },
  {
    group: "RAG & inference",
    items: [
      { name: "FAISS", slug: "faiss", ext: "webp" },
      { name: "Qdrant", slug: "qdrant" },
      { name: "Milvus", slug: "milvus" },
      { name: "LlamaIndex", slug: "llamaindex" },
      { name: "vLLM", slug: "vllm" },
      { name: "Hugging Face", slug: "huggingface" },
    ],
  },
  {
    group: "ML & NLP",
    items: [
      { name: "PyTorch", slug: "pytorch" },
      { name: "TensorFlow", slug: "tensorflow" },
      { name: "Keras", slug: "keras" },
      { name: "spaCy", slug: "spacy" },
      { name: "scikit-learn", slug: "scikitlearn" },
    ],
  },
  {
    group: "Backend",
    items: [
      { name: "FastAPI", slug: "fastapi" },
      { name: "Flask", slug: "flask", dark: true },
      { name: "Pydantic", slug: "pydantic" },
      { name: "PostgreSQL", slug: "postgresql" },
      { name: "RabbitMQ", slug: "rabbitmq" },
      { name: "Streamlit", slug: "streamlit" },
    ],
  },
  {
    group: "Infrastructure",
    items: [
      { name: "Docker", slug: "docker" },
      { name: "Kubernetes", slug: "kubernetes" },
      { name: "GitLab CI", slug: "gitlab" },
      { name: "authentik", slug: "authentik" },
      { name: "Git", slug: "git" },
    ],
  },
  {
    group: "Data & notebooks",
    items: [
      { name: "Python", slug: "python" },
      { name: "pandas", slug: "pandas", dark: true },
      { name: "NumPy", slug: "numpy", dark: true },
      { name: "Jupyter", slug: "jupyter" },
      { name: "Colab", slug: "googlecolab" },
      { name: "Kaggle", slug: "kaggle" },
      { name: "R", slug: "r" },
    ],
  },
  {
    group: "Frontend",
    items: [
      { name: "React", slug: "react" },
      { name: "TypeScript", slug: "typescript" },
      { name: "Astro", slug: "astro" },
      { name: "Node.js", slug: "nodedotjs" },
    ],
  },
];

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  points: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    role: "AI/NLP Engineer",
    company: "WiLine Networks",
    location: "Princeton, US · Remote",
    period: "May 2025 – Dec 2026",
    points: [
      "Led the AI project: chose the architecture, reviewed pull requests and shipped six agents to production.",
      "Built the service that checks each sentence of an AI answer against its source, and connected it to the company's phone system.",
      "Built a reporting tool that sends AI-written SEO findings to product managers every month.",
      "Fixed a CPU problem in Kubernetes that cut a test call summary from 26 to 13 seconds.",
    ],
    stack: ["LangChain", "FastAPI", "FAISS", "RabbitMQ", "PostgreSQL", "Kubernetes"],
  },
  {
    role: "Technical Writer",
    company: "WiLine Networks",
    location: "Princeton, US · Remote",
    period: "Sep 2024 – May 2025",
    points: [
      "Wrote the documentation for four products, starting from zero, in English and Spanish.",
      "Built the documentation sites with Docusaurus, React and TypeScript.",
      "Set up Google Analytics and Search Console to see what people read and searched for.",
    ],
    stack: ["React.js", "Docusaurus", "JavaScript", "Documentation UX", "Analytics"],
  },
  {
    role: "Linguist Analyst",
    company: "Intento, Inc.",
    location: "San Francisco, US · Remote",
    period: "Oct 2023 – Jan 2024",
    points: [
      "Evaluated machine translation and other AI tasks, such as summarization and speech recognition, in several languages.",
      "Wrote Python scripts to automate the repetitive parts of the evaluations.",
      "Delivered benchmarking reports and improvement proposals adopted by client-facing teams.",
    ],
    stack: ["MT/AI evaluation", "spaCy", "pandas", "sacreBLEU", "Prompt engineering"],
  },
];

export const education = [
  {
    school: "University of São Paulo (USP)",
    degree: "PhD in Computational Linguistics",
    period: "2024 – Present",
    detail:
      "Cross-lingual transfer from Portuguese to Nheengatu, using contact-induced language convergence as a computational bridge for low-resource Indigenous NLP.",
  },
  {
    school: "University of São Paulo (USP)",
    degree: "MA in Computational Linguistics",
    period: "2022 – 2024",
    detail:
      "Open-source LLMs versus neural machine translation for spatial prepositions in EN→PT-br subtitles, evaluated with BLEU, METEOR, BERTScore, COMET and TER.",
  },
];

export const research = [
  {
    title: "Master's thesis, USP",
    logo: "brand/usp.png",
    blurb:
      "“Open-Source LLMs vs. NMT Systems: Translating Spatial Language in EN–PT-br Subtitles.” Corpus-based study with BLEU, METEOR, BERTScore, COMET, TER and manual error analysis.",
    href: "https://teses.usp.br/teses/disponiveis/8/8139/tde-10122024-105745/en.html",
    cta: "Read the thesis",
  },
  {
    title: "ACL Anthology profile",
    logo: "brand/acl.svg",
    blurb:
      "Peer-reviewed publications on linguistic quality assessment, machine-translation evaluation, and multilingual NLP.",
    href: "https://aclanthology.org/people/r/rafael-fernandes/",
    cta: "View publications",
  },
  {
    title: "Google Scholar",
    logo: "brand/scholar.png",
    blurb:
      "Citations, co-authorships, and research visibility across NLP, LQA, and MT evaluation.",
    href: "https://scholar.google.com/citations?user=OoIPg3AAAAAJ&hl=en",
    cta: "Visit profile",
  },
];

export const writing = {
  lead: "WiLine had no documentation when I joined. I wrote it for four products and built the sites, then wrote 38 AI tutorials and 14 news articles.",
  sites: [
    { id: "wec", name: "Edge Cloud", desc: "Docs, AI tutorials and AI News.", href: "https://wec.wiline.com/docs" },
    { id: "sdwan", name: "SD-WAN", desc: "Guides, references and release notes.", href: "https://sd-wan.wiline.com" },
    { id: "connect", name: "Connect", desc: "Voice, video and messaging guides.", href: "https://connect.wiline.com" },
    { id: "2gether", name: "2gether", desc: "Virtual offices for teams.", href: "https://2gether-docs.wiline.com" },
  ],
  series: [
    {
      name: "AI tutorials",
      cta: "All 38 tutorials",
      href: "https://wec.wiline.com/docs/tutorials/",
      articles: [
        {
          title: "Build, evaluate and observe a RAG docs assistant",
          href: "https://wec.wiline.com/docs/tutorials/rag-docs-assistant-wiline-inference/",
        },
        {
          title: "Book appointments and refund invoices from an agent over MCP",
          href: "https://wec.wiline.com/docs/tutorials/mcp-governed-tools-agent-elicitation/",
        },
        {
          title: "Save a LangGraph agent's progress so a crash costs nothing",
          href: "https://wec.wiline.com/docs/tutorials/langgraph-stateful-agent-wec-instance/",
        },
        {
          title: "Run the code an agent writes inside a sandbox",
          href: "https://wec.wiline.com/docs/tutorials/sandbox-untrusted-agent-code/",
        },
        {
          title: "Build a WhatsApp AI assistant from scratch",
          href: "https://wec.wiline.com/docs/tutorials/whatsapp-ai-assistant-evolution-api/",
        },
      ],
    },
    {
      name: "AI News",
      cta: "All AI News",
      href: "https://wec.wiline.com/docs/news/",
      articles: [
        {
          title: "Mask your logs, not your prompts",
          href: "https://wec.wiline.com/docs/news/mask-your-logs-not-your-prompts/",
        },
        {
          title: "The bug that halved a gateway's throughput without an error",
          href: "https://wec.wiline.com/docs/news/pfizer-gateway-silent-throughput-bug/",
        },
        {
          title: "LangChain made MCP first-class",
          href: "https://wec.wiline.com/docs/news/langchain-mcp-first-class/",
        },
        {
          title: "Is spec-driven development the solution to vibe coding?",
          href: "https://wec.wiline.com/docs/news/spec-driven-development-solution-to-vibe-coding/",
        },
        {
          title: "Why LiteLLM is rewriting its gateway in Rust",
          href: "https://wec.wiline.com/docs/news/litellm-rust-gateway/",
        },
      ],
    },
  ],
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Evaluation", href: "#evaluation" },
  { label: "Chatbot", href: "#demo" },
  { label: "Research", href: "#research" },
  { label: "Writing", href: "#writing" },
  { label: "Contact", href: "#contact" },
];

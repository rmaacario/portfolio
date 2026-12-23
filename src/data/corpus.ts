import library from "./library.json" with { type: "json" };

export type DocLink = { label: string; href: string };

export type Doc = {
  id: string;
  title: string;
  text: string;
  tag: string;
  href?: string;
  links?: DocLink[];
  // How visitors may ask about this in English, Portuguese and Spanish. Used for search only.
  asks: string[];
};

const profile: Doc[] = [
  {
    id: "about",
    title: "Who Rafael is",
    tag: "About",
    text: "Rafael Macário Fernandes is an AI engineer and a PhD candidate in Computational Linguistics at the University of São Paulo (USP). He lives in São Paulo, Brazil, and works remotely. He builds LLM apps and agents, tests whether they work, tracks them in use and sets up the gateways, queues and access control behind them. He also writes technical documentation.",
    asks: ["Who is Rafael and what does he do?", "Quem é o Rafael e o que ele faz?", "¿Quién es Rafael y a qué se dedica?"],
  },
  {
    id: "languages",
    title: "Languages Rafael speaks",
    tag: "About",
    text: "Rafael speaks Portuguese (native), English (C2, Cambridge certificate) and Spanish (B2, DELE certificate).",
    asks: ["What languages does he speak? English level", "Quais idiomas ele fala? Nível de inglês", "¿Qué idiomas habla? Nivel de inglés"],
  },
  {
    id: "role-wiline",
    title: "AI/NLP Engineer at WiLine Networks",
    tag: "Experience",
    links: [
      { label: "AI agent on wiline.com", href: "https://www.wiline.com" },
      { label: "White paper", href: "https://wec.wiline.com/resources/rag-hallucination-eval" },
    ],
    text: "Rafael was an AI/NLP Engineer at WiLine Networks (US, remote) from May 2025 to December 2026. He led the AI project, chose the architecture and reviewed pull requests. He built six AI agents that went into production, the service that checks their answers, and an SEO reporting tool.",
    asks: ["Work experience, last job, leadership", "Experiência profissional, último emprego, liderança", "Experiencia laboral, último trabajo, liderazgo"],
  },
  {
    id: "agents",
    title: "Six AI agents in production",
    tag: "Production",
    href: "https://www.wiline.com",
    links: [
      { label: "wiline.com", href: "https://www.wiline.com" },
      { label: "Connect", href: "https://connect.wiline.com/" },
      { label: "SD-WAN", href: "https://sd-wan.wiline.com/" },
      { label: "Edge Cloud", href: "https://wec.wiline.com/docs" },
      { label: "2gether", href: "https://2gether-docs.wiline.com/" },
    ],
    text: "Rafael built six LangChain agents that ran in production at WiLine. Five are for customers and website visitors, and one is internal, for the network operations team. They call APIs to check coverage by address, look up plans and prices, pass contacts to sales and open support tickets. The five public ones are at wiline.com, connect.wiline.com, sd-wan.wiline.com, wec.wiline.com/docs and 2gether-docs.wiline.com.",
    asks: ["AI agents and chatbots he built, tool calling", "Agentes de IA e chatbots que ele criou em produção", "Agentes de IA y chatbots que creó en producción"],
  },
  {
    id: "rag-services",
    title: "The RAG services behind the agents",
    tag: "Production",
    text: "Rafael wrote all the microservices behind WiLine's chatbots in Python: crawling, chunking, embeddings, hybrid search and reranking. The search combines FAISS and BM25, and a cross-encoder reranks the results. Pages are split by type, so an FAQ, a product catalog and an article are each handled differently. Other developers built the login, the user database and the front end of the multi-client platform.",
    asks: ["RAG architecture, retrieval, chunking, embeddings, reranking, vector search", "Arquitetura de RAG, busca, divisão de textos, embeddings", "Arquitectura RAG, búsqueda, fragmentos, embeddings"],
  },
  {
    id: "rag-eval",
    title: "A service that checks AI answers",
    tag: "Production",
    href: "https://wec.wiline.com/resources/rag-hallucination-eval",
    links: [
      { label: "White paper", href: "https://wec.wiline.com/resources/rag-hallucination-eval" },
    ],
    text: "Rafael built a FastAPI service that checks each sentence of an AI answer against its source. A small natural-language inference model does the first check, sentence similarity catches paraphrases, and only suspicious answers go to an LLM judge. This avoids paying an LLM to judge every conversation. On 13 test cases, F1 rose from 0.857 to 0.933. He wrote a 19-page white paper about it.",
    asks: ["How does he detect hallucinations and evaluate LLM answers?", "Como ele detecta alucinações e avalia respostas de IA?", "¿Cómo detecta alucinaciones y evalúa respuestas de IA?"],
  },
  {
    id: "call-summaries",
    title: "Phone call summaries",
    tag: "Production",
    text: "Rafael connected the checking service to WiLine's phone system through RabbitMQ. It receives the call transcript, summarizes it with BART and scores how faithful the summary is and the sentiment of the call. One server handled 356 summaries in a week. He did not build the model that transcribes the calls.",
    asks: ["Voice, phone calls, transcripts, summaries, sentiment", "Voz, ligações telefônicas, transcrições, resumos", "Voz, llamadas telefónicas, transcripciones, resúmenes"],
  },
  {
    id: "infrastructure",
    title: "Infrastructure and performance work",
    tag: "Production",
    text: "Rafael works with Docker, Kubernetes, GitLab CI, RabbitMQ and PostgreSQL. In one case PyTorch was ignoring the CPU limit set in Kubernetes. After he fixed the thread count and gave it more CPU, a test transcript went from 26 to 13 seconds. He also wrote 72 pytest tests for the checking service.",
    asks: ["Kubernetes, Docker, CI/CD, deployment, latency, tests", "Infraestrutura, implantação, desempenho, testes automatizados", "Infraestructura, despliegue, rendimiento, pruebas"],
  },
  {
    id: "seo-tool",
    title: "Monthly SEO reports written by AI",
    tag: "Production",
    links: [
      { label: "Sample version on GitHub", href: "https://github.com/rmaacario/seo-report" },
    ],
    text: "Rafael proposed and built a tool that collects Google Search Console and Google Analytics data for three WiLine products. GPT-4o writes the findings and what to improve, and each product manager gets a PDF by email every month. A Plotly Dash dashboard shows the history and a six-month forecast. The monthly report runs in GitLab CI, and Kubernetes runs the dashboard and the daily data update. Data is stored in PostgreSQL. The original belongs to WiLine. A new version with made-up data is public on GitHub.",
    asks: ["SEO, Google Analytics, dashboards, reports, automation, data pipeline", "Relatórios de SEO, painel de dados, automação", "Informes de SEO, panel de datos, automatización"],
  },
  {
    id: "parser-repair",
    title: "A parser that repairs itself",
    tag: "Open source",
    href: "https://github.com/rmaacario/parser-repair-loop",
    links: [
      { label: "Code on GitHub", href: "https://github.com/rmaacario/parser-repair-loop" },
    ],
    text: "In this public project, Claude Code fixes a web scraper when the page changes and the parser breaks. It works through four tools from a small MCP server, tests its fix against every page saved before, and a person approves the change. It handled nine of nine test cases, on small pages, at about 3 to 4 cents per repair.",
    asks: ["Claude Code, MCP, web scraping, coding agent, self-healing", "Raspagem de sites, conserto automático de código", "Extracción web, reparación automática de código"],
  },
  {
    id: "health-insurance",
    title: "Health insurance assistant",
    tag: "Open source",
    href: "https://github.com/rmaacario/health-insurance-rag",
    links: [
      { label: "Code on GitHub", href: "https://github.com/rmaacario/health-insurance-rag" },
    ],
    text: "In this public demo, you upload the PDF of a health plan and ask about costs, coverage and exclusions. It shows the passages it used and is told to say when the answer is not in the document. Built with FastAPI, LangChain, FAISS and GPT-4o-mini.",
    asks: ["Questions over PDF documents, insurance", "Perguntas sobre documentos PDF, plano de saúde", "Preguntas sobre documentos PDF, seguro médico"],
  },
  {
    id: "public-code",
    title: "Rafael's public code on GitHub",
    tag: "Open source",
    href: "https://github.com/rmaacario",
    links: [
      { label: "SEO reports", href: "https://github.com/rmaacario/seo-report" },
      { label: "Parser repair", href: "https://github.com/rmaacario/parser-repair-loop" },
      { label: "Health insurance assistant", href: "https://github.com/rmaacario/health-insurance-rag" },
      { label: "SHROOM-Visions", href: "https://github.com/rmaacario/shroom-visions-2026" },
      { label: "Nheengatu", href: "https://github.com/rmaacario/nheengatu-crosslingual" },
      { label: "AmericasNLP", href: "https://github.com/rmaacario/americasnlp2026-usp" },
      { label: "Quechua speech", href: "https://github.com/rmaacario/qxp-simbig2026" },
    ],
    text: "Rafael's public repositories include monthly SEO reports with sample data, a loop that repairs broken web parsers, a health insurance assistant, and the code for research on hallucinations in image descriptions, Portuguese to Nheengatu, image captions in Indigenous languages and Quechua speech recognition. The code he wrote for WiLine is private.",
    asks: ["GitHub, open source projects, public code, repositories", "Projetos com código público, código aberto, GitHub", "Proyectos con código público, código abierto, GitHub"],
  },
  {
    id: "text-to-sql",
    title: "Multi-agent Text-to-SQL",
    tag: "Research",
    text: "Rafael co-authored a paper at SBBD 2025 on a LangGraph system in which AI agents turn plain questions into database queries. Accuracy on the BIRD-SQL benchmark rose from 59.31% to 69.48%.",
    asks: ["SQL, databases, LangGraph, multi-agent", "Banco de dados, consultas SQL, multiagente", "Bases de datos, consultas SQL, multiagente"],
  },
  {
    id: "publications",
    title: "Rafael's publications",
    tag: "Research",
    href: "https://aclanthology.org/people/rafael-fernandes/",
    links: [
      { label: "Hallucination paper", href: "https://aclanthology.org/2026.uncertainlp-main.47/" },
      { label: "Nheengatu paper", href: "https://aclanthology.org/2026.latell-1.6/" },
      { label: "Image captioning paper", href: "https://aclanthology.org/2026.americasnlp-6.25/" },
      { label: "All papers on ACL Anthology", href: "https://aclanthology.org/people/r/rafael-fernandes/" },
    ],
    text: "Rafael's papers in 2026: hallucinated spans in image descriptions (UncertaiNLP workshop, EMNLP), cross-lingual transfer from Portuguese to Nheengatu (LaTeLL), and image captioning for Indigenous languages (AmericasNLP workshop, ACL). He also co-authored a Text-to-SQL paper (SBBD 2025) and published on machine translation of spatial language at PROPOR and AMTA in 2024.",
    asks: ["Papers, publications, ACL Anthology, conferences", "Artigos publicados, publicações, conferências", "Artículos publicados, publicaciones, congresos"],
  },
  {
    id: "shroom",
    title: "Paper: hallucinations in image descriptions",
    tag: "Research",
    href: "https://aclanthology.org/2026.uncertainlp-main.47/",
    links: [
      { label: "Paper", href: "https://aclanthology.org/2026.uncertainlp-main.47/" },
      { label: "Code", href: "https://github.com/rmaacario/shroom-visions-2026" },
    ],
    text: "For the SHROOM-Visions 2026 task, Rafael fine-tuned XLM-R to mark the words an AI invented when describing an image. He also probed the internal states of Qwen2-VL-2B, used as a stand-in for the models that wrote the descriptions. The probe found some signal (AUROC 0.652), but adding it did not clearly improve the result.",
    asks: ["Vision-language model, probing, interpretability, SHROOM", "Modelos de visão e linguagem, alucinação em imagens", "Modelos de visión y lenguaje, alucinaciones en imágenes"],
  },
  {
    id: "cross-lingual",
    title: "Paper: Portuguese to Nheengatu",
    tag: "Research",
    href: "https://aclanthology.org/2026.latell-1.6/",
    links: [
      { label: "Paper", href: "https://aclanthology.org/2026.latell-1.6/" },
      { label: "Code", href: "https://github.com/rmaacario/nheengatu-crosslingual" },
    ],
    text: "Rafael's LaTeLL 2026 paper studies transfer from Portuguese to Nheengatu, an Indigenous language of the Brazilian Amazon. He assembled a parallel corpus of 4,997 cleaned sentence pairs from four sources, the Brazilian Constitution among them. A fine-tuned XLM-R ranks the right translation first 24.7% of the time, against 14.5% for LaBSE.",
    asks: ["Nheengatu, Indigenous languages, low-resource languages", "Línguas indígenas, nheengatu, poucos recursos", "Lenguas indígenas, nheengatu, pocos recursos"],
  },
  {
    id: "americasnlp",
    title: "Paper: image captions in Indigenous languages",
    tag: "Research",
    href: "https://aclanthology.org/2026.americasnlp-6.25/",
    links: [
      { label: "Paper", href: "https://aclanthology.org/2026.americasnlp-6.25/" },
      { label: "Code", href: "https://github.com/rmaacario/americasnlp2026-usp" },
    ],
    text: "For the AmericasNLP 2026 task, Rafael built a system that describes images in Guaraní, Nahuatl, Wixárika, Maya Yucateco and Bribri. Qwen3-VL writes the description and a fine-tuned NLLB-200 translates it. It placed third in Guaraní in the human evaluation.",
    asks: ["Guaraní, image captioning, NLLB, Qwen, AmericasNLP", "Legendas de imagens em línguas indígenas, guarani", "Descripción de imágenes en lenguas indígenas, guaraní"],
  },
  {
    id: "speech",
    title: "Speech recognition for Indigenous languages",
    tag: "Research",
    href: "https://github.com/rmaacario/qxp-simbig2026",
    links: [
      { label: "Quechua code", href: "https://github.com/rmaacario/qxp-simbig2026" },
    ],
    text: "Rafael fine-tuned speech recognition models for Puno Quechua (w2v-BERT 2.0 and XLS-R) and for Kadiwéu, where he adapted MMS-1B with only 31.4 minutes of audio and reached about 20% character error in cross-validation. The Kadiwéu paper was accepted at ComputEL 2027.",
    asks: ["Speech recognition, ASR, audio, Quechua, Kadiwéu", "Reconhecimento de fala, áudio, quéchua", "Reconocimiento de voz, audio, quechua"],
  },
  {
    id: "phd",
    title: "PhD research at USP",
    tag: "Education",
    text: "Rafael is doing a PhD in Computational Linguistics at the University of São Paulo, from 2024 to 2028. He studies transfer from Portuguese to Nheengatu and whether centuries of contact between the two languages help models learn it.",
    asks: ["PhD, doctorate, research topic", "Doutorado, tema de pesquisa", "Doctorado, tema de investigación"],
  },
  {
    id: "education",
    title: "Degrees",
    tag: "Education",
    text: "Rafael has an MA in Computational Linguistics from USP (2022 to 2024) and a BA in Languages, English and Portuguese, from UFV (2017 to 2021). He also took a USP course in statistics and optimization for data science in 2025. His PhD at USP is in progress.",
    asks: ["Education, university, degree, master's", "Formação, faculdade, mestrado, graduação", "Formación, universidad, maestría, estudios"],
  },
  {
    id: "thesis",
    title: "Master's thesis on machine translation",
    tag: "Research",
    href: "https://teses.usp.br/teses/disponiveis/8/8139/tde-10122024-105745/en.html",
    links: [
      { label: "Thesis", href: "https://teses.usp.br/teses/disponiveis/8/8139/tde-10122024-105745/en.html" },
    ],
    text: "Rafael's master's thesis compares open-source LLMs with neural machine translation systems on spatial prepositions, from English to Brazilian Portuguese subtitles. He used BLEU, METEOR, BERTScore, COMET and TER, plus manual error analysis.",
    asks: ["Machine translation quality, BLEU, COMET, thesis", "Qualidade de tradução automática, dissertação", "Calidad de traducción automática, tesis"],
  },
  {
    id: "role-intento",
    title: "Linguist Analyst at Intento",
    tag: "Experience",
    text: "From October 2023 to January 2024 Rafael worked remotely for Intento, a US company. He evaluated translation, summarization and speech systems, wrote Python scripts for repeated checks and turned the problems found into requirements for the R&D team.",
    asks: ["Intento, evaluation of translation and speech AI", "Intento, avaliação de tradução e fala", "Intento, evaluación de traducción y voz"],
  },
  {
    id: "docs",
    title: "Documentation built from zero",
    tag: "Writing",
    href: "https://wec.wiline.com/docs",
    links: [
      { label: "Edge Cloud docs", href: "https://wec.wiline.com/docs" },
      { label: "Connect docs", href: "https://connect.wiline.com/" },
      { label: "SD-WAN docs", href: "https://sd-wan.wiline.com/" },
      { label: "2gether docs", href: "https://2gether-docs.wiline.com/" },
    ],
    text: "WiLine had no documentation when Rafael joined as a Technical Writer in September 2024. He wrote it from scratch for four products: Edge Cloud, Connect, SD-WAN and 2gether. He built the sites in Docusaurus, React and TypeScript, and automated the Spanish versions with DeepL. He also made a form that let the network team submit pages for his review.",
    asks: ["Technical writer, documentation, Docusaurus", "Redator técnico, documentação", "Redactor técnico, documentación"],
  },
  {
    id: "tutorials",
    title: "38 hands-on AI tutorials",
    tag: "Writing",
    href: "https://wec.wiline.com/docs/tutorials/",
    links: [
      { label: "All 38 tutorials", href: "https://wec.wiline.com/docs/tutorials/" },
    ],
    text: "Rafael wrote 38 AI tutorials for WiLine Edge Cloud. Topics include LangGraph agents with memory, MCP tools, sandboxes for agent-written code, single sign-on, load testing, and testing and tracing models with Promptfoo, DeepEval and Langfuse. One builds an agent that books appointments and needs a person to approve refunds.",
    asks: ["Tutorials, guides, agent security, LangGraph, Langfuse", "Tutoriais, guias, segurança de agentes", "Tutoriales, guías, seguridad de agentes"],
  },
  {
    id: "llm-evaluation",
    title: "LLM evaluation tutorials and results",
    tag: "Evaluation",
    href: "https://wec.wiline.com/docs/tutorials/deepeval-regression-testing-wiline-inference/",
    links: [
      { label: "DeepEval tutorial", href: "https://wec.wiline.com/docs/tutorials/deepeval-regression-testing-wiline-inference/" },
      { label: "Promptfoo tutorial", href: "https://wec.wiline.com/docs/tutorials/synthetic-eval-datasets-wiline-inference/" },
    ],
    text: "Rafael tests models before changing them. With DeepEval and 16 questions, a newer model did no better and used 5.5 times more completion tokens, so he kept the smaller one. With Promptfoo and 40 generated support tickets that he reviewed, a 3B model got 85% right, while two larger reasoning models got 47.5% and 15%. These results come from tutorials he built and ran at WiLine.",
    asks: ["LLM evaluation, comparing models, test sets, regression tests", "Avaliação de LLM, comparar modelos, testes de regressão", "Evaluación de LLM, comparar modelos, pruebas de regresión"],
  },
  {
    id: "llm-tracing",
    title: "Tracing, log masking and LLM gateways",
    tag: "Observability",
    href: "https://wec.wiline.com/docs/tutorials/mask-logs-not-responses-langfuse-gateway/",
    links: [
      { label: "Langfuse tutorial", href: "https://wec.wiline.com/docs/tutorials/observe-production-langfuse-wiline/" },
      { label: "Log masking tutorial", href: "https://wec.wiline.com/docs/tutorials/mask-logs-not-responses-langfuse-gateway/" },
      { label: "Load test tutorial", href: "https://wec.wiline.com/docs/tutorials/load-test-llm-gateway-blocking-callback/" },
    ],
    text: "In his WiLine tutorials, Rafael runs Langfuse on his own server to trace each step of an AI app and score answers with an LLM judge. Behind a LiteLLM gateway, he uses Presidio to mask names and emails in the logs while the person still gets the full answer. He also load tested the gateway and found a blocking call that made requests stall or fail.",
    asks: ["Langfuse, tracing, observability, monitoring, PII masking, LiteLLM gateway, load test", "Monitoramento, rastreamento, mascarar dados pessoais nos logs, gateway", "Monitoreo, trazas, ocultar datos personales en los registros, gateway"],
  },
  {
    id: "ai-news",
    title: "AI News articles",
    tag: "Writing",
    href: "https://wec.wiline.com/docs/news/",
    links: [
      { label: "All articles", href: "https://wec.wiline.com/docs/news/" },
    ],
    text: "Rafael wrote 14 articles for WiLine's AI News blog between June and September 2026. They explain new AI tools and releases and what each one changes for people who run their own AI. One example is Mask Your Logs, Not Your Prompts.",
    asks: ["Blog, articles, news, content writing", "Blog, textos, notícias de IA", "Blog, noticias, textos de IA"],
  },
  {
    id: "skills",
    title: "Tools Rafael uses",
    tag: "Skills",
    text: "Python, FastAPI, LangChain, LangGraph, MCP, FAISS, LiteLLM, vLLM, LlamaIndex, Milvus, Qdrant, OpenAI, Ollama, PyTorch, Hugging Face, PostgreSQL, RabbitMQ, Docker, Kubernetes, GitLab CI, pytest, React and TypeScript. For checking AI output: DeepEval, Promptfoo and Langfuse, which he used in tutorials.",
    asks: ["Skills, tech stack, programming languages, tools", "Habilidades, tecnologias, linguagens de programação, ferramentas", "Habilidades, tecnologías, lenguajes de programación"],
  },
  {
    id: "hire",
    title: "Working with Rafael",
    tag: "Contact",
    href: "mailto:rafael.macario@usp.br",
    links: [
      { label: "Email Rafael", href: "mailto:rafael.macario@usp.br" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/rafaelmacariofernandes/" },
    ],
    text: "Rafael is open to remote work as an AI engineer or technical writer. He can build assistants over company documents, agents that call APIs, and tests that show where an AI gives wrong answers. The best way to reach him is by email at rafael.macario@usp.br. For salary, availability or contract questions, please ask him directly.",
    asks: ["Hire, contact, email, availability, salary, can he build something for my company?", "Contratar, contato, disponibilidade, salário, ele pode criar algo para minha empresa?", "Contratar, contacto, disponibilidad, salario, ¿puede crear algo para mi empresa?"],
  },
];

const articles: Doc[] = library.map(({ kind, slug, title, text }) => {
  const tutorial = kind === "tutorial";
  const href = `https://wec.wiline.com/docs/${tutorial ? "tutorials" : "news"}/${slug}/`;
  return {
    id: slug,
    title,
    text: `${tutorial ? "Tutorial" : "Article"} by Rafael. ${text}`,
    tag: tutorial ? "Tutorial" : "Article",
    href,
    links: [{ label: title, href }],
    asks: [],
  };
});

export const corpus: Doc[] = [...profile, ...articles];

// Copy for the static sections of the site. Edit text, not components.
// The chat agent reads its own copy of this data from backend/data/profile.json — keep the two in sync.

export const site = {
  name: "Amal Gafoor P K",
  shortName: "Amal",
  role: "AI Engineer",
  headline: "AI engineer building LLM infrastructure that works in production.",
  tagline:
    "NIT Calicut graduate. One year building RAG pipelines, agentic systems and async backends that don't break under load.",
  about: [
    "I'm a graduate from NIT Calicut who spent the last year building AI systems. I believe it's time to build infrastructure around AI (LLMs) that drives a shift as big as the internet and industrial revolutions.",
    "I build things that actually work in production — RAG pipelines, agentic AI systems, async backends. What excites me is the gap between \"AI demos\" and \"AI that doesn't break under load\": session management, rate limiting, retrieval quality, and the boring infrastructure that makes AI reliable.",
  ],
  email: "amalabdulgafoor9557@gmail.com",
  location: "Kerala, India",
  links: {
    github: "https://github.com/amal-gafoor",
    linkedin: "https://www.linkedin.com/in/amal-gafoor-p-k",
  },
  resumeUrl: "", // drop a PDF in /public and set "/resume.pdf"
};

// Home page, under the name.
export const hero = {
  question: "What does an AI engineer do?",
  answer:
    "An AI engineer builds real products on top of today's generative AI models, connecting them to data and tools so they solve an actual problem. When an off-the-shelf model isn't good enough, they fine-tune it to make it more accurate, more reliable and cheaper to run. Then they prove it works, first by testing on datasets and then by measuring it in production with real users.",
  closing: "This is exactly what I do.",
};

export const stats = [
  { value: "1+", label: "year building AI systems" },
  { value: "3", label: "production AI products" },
  { value: "22+", label: "public repositories" },
  { value: "7", label: "live deployments" },
];

export type Project = {
  title: string;
  blurb: string;
  live?: string;
  code?: string;
  page?: string;
  featured?: boolean;
  tag: string;
};

export const projects: Project[] = [
  {
    title: "Voice Activity Detection for a Malayalam Voice Agent",
    tag: "Voice AI · Benchmark",
    blurb:
      "Hearing the caller is the first step of a voice agent, and every later step depends on it. In a six-step workflow, a great sixth step is no use if the third one is bad. This compares ElevenLabs' voice activity detection with the workflow I built, on real Malayalam voices.",
    page: "/projects/voice-agent",
  },
  {
    title: "Flowtropic",
    tag: "Conversational AI · Sales",
    blurb:
      "Sellers on social media lose orders because they can't reply to every customer message in time. On Flowtropic, a seller connects their social media accounts and adds their products. An AI agent then chats with their customers and takes orders, using the product details the seller added.",
    live: "https://www.flowtropic.me",
  },
  {
    title: "Digital Twin of a Fluidised Bed Gasifier",
    tag: "Digital twin · Energy · Patent submitted",
    blurb:
      "A sensor-fitted circular fluidised bed gasifier that turns sawdust into energy, which we designed and built. I wrote the software to control and monitor it, built a digital twin from its sensor data using an LSTM model fine-tuned for accuracy, and added a RAG assistant that explains the system to new users.",
  },
  {
    title: "Agentic AI Pipeline",
    tag: "Agentic AI · Tool calling",
    blurb:
      "An AI agent built from the core parts: a system prompt with its rules, tools it can call, memory of what has happened so far, and a vector database connected through a RAG pipeline. Given a task, it splits it into smaller steps and works through them one by one, picking a tool for each, checking the result and remembering it before moving to the next.",
    code: "https://github.com/amal-gafoor/agentic-demo-workflow",
  },
  {
    title: "Proper RAG Pipeline",
    tag: "RAG · Retrieval",
    blurb:
      "A retrieval pipeline built to give accurate answers with less hallucination. The question is first rewritten to be clearer, then turned into an embedding. Vector search pulls the matching chunks, a cross-encoder reranks them and keeps the top few, those are compressed down to the parts that matter, and only then does the model write the answer.",
    code: "https://github.com/amal-gafoor/agentic-workflow",
  },
];

export const experience = [
  {
    period: "June 2026 to present",
    title: "AI Engineer",
    org: "Eduport Private Limited",
    points: [
      "Built a call analysis system end to end: an Android app that collects call logs and call recordings from the phone, and a web dashboard that pulls them in and uses AI to analyse the recordings and the calling patterns.",
      "Built internal automations that connect Google Play Console, Google Sheets and Google Drive to internal websites.",
      "Focused on internal tools and AI engineering, including speech and voice analysis of recorded calls.",
    ],
  },
  {
    period: "2022 to 2026",
    title: "B.Tech in Chemical Engineering",
    org: "National Institute of Technology, Calicut",
    points: [
      "Shipped a conversational AI sales agent for social media sellers.",
      "Built a digital twin of an industrial gasifier with live sensor data and an AI expert agent.",
      "Designed agentic AI systems and a proper RAG pipeline.",
    ],
  },
];

export const skills: string[] = [
  "Python",
  "FastAPI",
  "Redis",
  "SQLAlchemy",
  "RAG (Retrieval-Augmented Generation)",
  "LLM integration",
  "Agentic AI systems and architecture",
  "PostgreSQL",
  "NumPy",
  "Pandas",
  "Matplotlib",
  "Machine Learning",
  "Digital Twin",
  "System design basics",
  "PyTorch",
  "SQL",
  "Async Python",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Supabase",
  "Vercel",
  "Session management",
  "Rate limiting",
];

export const nav = [
  { href: "#home", label: "Home" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

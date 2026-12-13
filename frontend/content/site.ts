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
  stack: string[];
  live?: string;
  code?: string;
  page?: string;
  featured?: boolean;
  tag: string;
};

export const projects: Project[] = [
  {
    title: "Malayalam Voice Agent",
    tag: "Voice AI · Benchmark",
    blurb:
      "A phone voice agent for Malayalam and Manglish that runs fully on a laptop. Tested against ElevenLabs on real voices with crowds in the background: it notices the caller has finished faster and gets stuck far less. Every test clip is public.",
    stack: ["Voice AI", "Speech to text", "Turn detection", "Benchmarking"],
    page: "/projects/voice-agent",
  },
  {
    title: "Flowtropic",
    tag: "Conversational AI · Sales",
    blurb:
      "Full conversational AI sales agent for Instagram. Handles DMs end-to-end with multimodal RAG over product catalogues, session memory in Redis, and a Next.js dashboard for the business.",
    stack: ["FastAPI", "Redis", "Supabase", "Multimodal RAG", "Next.js"],
  },
  {
    title: "Agentic ReAct Architecture",
    tag: "Agentic AI · Reliability",
    blurb:
      "An agentic ReAct system designed specifically to eliminate LLM hallucination — every claim is grounded through tool calls and verified before it reaches the user.",
    stack: ["Python", "LLM agents", "ReAct", "Tool calling"],
    code: "https://github.com/amal-gafoor/agentic-workflow",
  },
  {
    title: "B2B Sales Automation",
    tag: "Automation",
    blurb:
      "Pipeline that researches prospects, drafts outreach and keeps the CRM current — the manual part of B2B sales, automated.",
    stack: ["Python", "LLM", "Automation"],
    code: "https://github.com/amal-gafoor/B2B-Sales-Automation",
  },
  {
    title: "Industrial Gasifier Digital Twin",
    tag: "Digital twin · IoT",
    blurb:
      "Intelligent digital twin of an industrial gasifier with live sensor integration and an AI expert agent that explains plant state and recommends actions.",
    stack: ["Python", "Live sensors", "AI expert agent", "PostgreSQL"],
  },
  {
    title: "License Plate Detection",
    tag: "Computer vision",
    blurb:
      "Detects and reads vehicle number plates from images and video frames using a trained detection model.",
    stack: ["PyTorch", "OpenCV", "Jupyter"],
    code: "https://github.com/amal-gafoor/license-plate-detection",
  },
];

export const experience = [
  {
    period: "June 2026 to present",
    title: "AI Engineer",
    org: "Eduport Private Limited",
    points: [
      "Shipped a conversational AI sales agent for Instagram (FastAPI + Redis + Supabase + multimodal RAG + Next.js).",
      "Built a digital twin for an industrial gasifier with live sensor data and an AI expert agent.",
      "Designed an agentic ReAct system that grounds every answer to remove hallucination.",
    ],
  },
  {
    period: "Completed May 2026",
    title: "B.Tech",
    org: "National Institute of Technology, Calicut",
    points: [],
  },
];

export const skills = [
  {
    group: "AI / ML",
    items: ["RAG", "Agentic systems", "PyTorch", "Machine Learning", "LLM infra"],
  },
  {
    group: "Backend",
    items: ["Python", "FastAPI", "Redis", "PostgreSQL", "SQLAlchemy", "SQL", "Async"],
  },
  {
    group: "Frontend",
    items: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    group: "Infra",
    items: ["Supabase", "Vercel", "Session management", "Rate limiting"],
  },
];

export const nav = [
  { href: "#home", label: "Home" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

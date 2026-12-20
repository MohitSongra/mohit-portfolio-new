export interface Project {
  slug: string;
  index: string;
  title: string;
  subtitle?: string;
  year: number;
  category: string;
  role: string;
  description: string;
  heroImage: string;
  imageFit?: "cover" | "contain";
  demoVideo?: string;
  tech: string[];
  url?: string;
  github?: string;
  password?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface AchievementItem {
  label: string;
  title: string;
  meta?: string;
  detail: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const projects: Project[] = [
  {
    slug: "healthcare-policy-ai",
    index: "01",
    title: "GovHealth AI — Healthcare Policy Forecasting",
    subtitle: "Featured Open Source",
    year: 2026,
    category: "Applied AI / RAG",
    role: "Developer",
    description:
      "AI decision-support dashboard & RAG pipeline combining a FAISS vector index over 1,115 pages of Indian government health-policy documents with local LLM Q&A (LLaMA 3.1 8B / Ollama), interactive India health-risk maps, and scenario/fund-allocation simulators. Pairs Gradient Boosting regression (R² = 0.87) and a Random Forest model (89.3% accuracy) to forecast 36-state medical infrastructure needs through 2028–29.",
    heroImage: "",
    tech: ["Python", "LLaMA 3.1", "Ollama", "RAG", "FAISS", "Scikit-learn"],
    github: "https://github.com/MohitSongra/Healthcare-Policy-AI-Dashboard",
    featured: true,
  },
  {
    slug: "pixelsearch",
    index: "02",
    title: "PixelSearch",
    subtitle: "IEEE Paper Manuscript (2026)",
    year: 2026,
    category: "On-Device AI / Mobile",
    role: "Developer & Co-author",
    description:
      "Private, offline on-device semantic photo search for Android built in Flutter with MobileCLIP-S1 (ONNX Runtime) and ML Kit — zero server dependency. Fuses semantic, lexical, and face-detection signals in SQLite/drift (verified indexing a 1,916-photo library on-device, targeting sub-2s across 5,000+). Basis of IEEE paper manuscript (2026).",
    heroImage: "/images/work/pixelsearch.jpg",
    imageFit: "cover",
    demoVideo: "/videos/pixelsearch-demo.mp4",
    tech: ["Flutter", "Dart", "ONNX Runtime", "MobileCLIP-S1", "ML Kit", "SQLite"],
    github: "https://github.com/MohitSongra/PixelSearch",
    featured: true,
  },
  {
    slug: "ai-marketing-saas",
    index: "03",
    title: "AI Performance Marketing SaaS",
    subtitle: "GDGVITM Hackbuild 2.0 Winner",
    year: 2024,
    category: "Hackathon",
    role: "Developer",
    description:
      "Competitive ad intelligence SaaS powered by FastAPI (Universal Adapter pattern for Meta Ad Library API), Groq (Llama 3), and Hugging Face. Features an interactive React.js frontend with a real-time competitor ad feed, AI strategy simulator, and explainable AI (XAI) recommendations.",
    heroImage: "/images/work/ai-marketing.png",
    imageFit: "cover",
    tech: ["FastAPI", "React", "Groq AI", "Llama 3", "Hugging Face"],
    github: "https://github.com/GDGVITM/hackbuild-Invictus",
    featured: true,
  },
  {
    slug: "ecoquest",
    index: "04",
    title: "EcoQuest",
    year: 2024,
    category: "Full-Stack",
    role: "Developer",
    description:
      "Full-stack, gamified e-waste recycling platform promoting sustainable habits through interactive challenges and quizzes. Features role-based authentication (Admin/Customer) via Firebase Auth, protected routes, an admin panel, and a real-time Firestore database with security rules supporting full CRUD operations.",
    heroImage: "/images/work/ecoquest.webp",
    imageFit: "cover",
    tech: ["Next.js", "TypeScript", "Firebase", "TailwindCSS"],
    url: "https://eco-quest-rho.vercel.app",
    github: "https://github.com/MohitSongra/EcoQuest",
  },
  {
    slug: "careerreach-ai",
    index: "05",
    title: "CareerReach AI",
    year: 2026,
    category: "AI Agents / Full-Stack",
    role: "Developer",
    description:
      "Human-in-the-loop agentic job-search system that discovers roles across ATS boards and job alerts, matches each to the best resume track, tailors applications, fills career-site forms, and drafts evidence-backed cold emails — requiring explicit approval before every submit or send.",
    heroImage: "/images/work/careerreach-ai.png",
    imageFit: "cover",
    tech: ["Python 3.13", "FastAPI", "Next.js", "AI Agents"],
    github: "https://github.com/MohitSongra/CareerReach-AI",
  },
  {
    slug: "medicheck",
    index: "06",
    title: "MediCheck",
    year: 2025,
    category: "AI / ML",
    role: "Developer",
    description:
      "Bayesian ML-powered symptom checker with real-time health analysis and containerized deployment. Features FastAPI endpoints, a Streamlit dashboard interface, hardened non-root multi-stage Docker builds, and CI/CD via GitHub Actions — translating uncertain symptoms into explainable, probabilistic triage signals.",
    heroImage: "",
    tech: ["Python", "FastAPI", "Streamlit", "Docker", "GitHub Actions"],
    github: "https://github.com/MohitSongra/medicheck",
  },
  {
    slug: "brain-tumor-detection",
    index: "07",
    title: "Brain Tumor Detection",
    year: 2026,
    category: "AI / ML",
    role: "Developer",
    description:
      "2D MRI classification system built with EfficientNetB0, Grad-CAM visual explainability, and a Streamlit interface.",
    heroImage: "/images/work/brain-tumor-detection.png",
    imageFit: "contain",
    tech: ["Python", "EfficientNetB0", "Grad-CAM", "Streamlit"],
    github: "https://github.com/MohitSongra/Brain_tumor_Detection",
  },
];

export const experience: ExperienceItem[] = [
  {
    role: "AI & Cloud Research Intern",
    company: "Intelligent Systems Private Limited (EnterpriseSI)",
    location: "Remote",
    period: "Jan 2026 – Apr 2026",
    highlights: [
      "Developed Generative AI agent and RAG components in Python for the company's internal AGI Playground platform, used in client consulting engagements.",
      "Built and tested end-to-end AI prototypes across AWS, Azure, and GCP as part of cloud system design and NVIDIA AI stack evaluation work.",
      "Authored internal technical documentation and proof-of-concept demos to support team adoption of new Generative AI capabilities.",
    ],
  },
];

export const achievements: AchievementItem[] = [
  {
    label: "Research",
    title: "IEEE Conference Paper",
    meta: "Manuscript in preparation, 2026",
    detail:
      'Co-authoring "PixelSearch: On-Device Semantic Photo Retrieval on Mobile Devices", targeting NCVPRIPG/ICVGIP.',
  },
  {
    label: "Achievement",
    title: "Winner, GDGVITM Hackbuild 2.0",
    detail:
      "Built an AI-driven performance marketing SaaS platform using FastAPI, Meta Ad Library API, and Llama 3 via Groq.",
  },
  {
    label: "Certifications",
    title: "IBM & Google AI Credentials",
    detail: "IBM AI Fundamentals · Google AI Essentials Specialization.",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "Java", "Dart", "SQL"],
  },
  {
    category: "Web / Backend / Mobile",
    items: [
      "React",
      "Next.js",
      "FastAPI",
      "Flask",
      "Node.js",
      "Flutter",
      "TailwindCSS",
      "Riverpod",
      "REST APIs",
    ],
  },
  {
    category: "AI / ML & Data",
    items: [
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "Hugging Face",
      "LLaMA 3.1",
      "RAG",
      "ONNX Runtime",
      "LangChain",
      "NumPy",
      "Pandas",
    ],
  },
  {
    category: "Databases & Search",
    items: ["PostgreSQL", "MongoDB", "Firebase", "SQLite", "FAISS"],
  },
  {
    category: "Cloud & Tools",
    items: [
      "AWS",
      "GCP",
      "Azure",
      "Docker",
      "GitHub Actions",
      "Git",
      "GitHub",
      "Linux",
      "VS Code",
      "Vercel",
      "Figma",
    ],
  },
];

export const contact = {
  email: "mohitsongra918@gmail.com",
  portfolio: "https://mohitcodes.me",
  github: "https://github.com/MohitSongra",
  linkedin: "https://linkedin.com/in/mohitsinghsongra",
  leetcode: "https://leetcode.com/u/MohitSongra/",
  kaggle: "https://www.kaggle.com/mohitsongra",
};

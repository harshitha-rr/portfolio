export type Project = {
  title: string;
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
  highlight?: boolean;
};

export type Experience = {
  role: string;
  org: string;
  location: string;
  period: string;
  bullets: string[];
  type: "work" | "research" | "leadership";
};

export type Skill = {
  category: string;
  items: string[];
};

export const personal = {
  name: "Harshitha Rao Renati",
  title: "B.S. Computer Science · Penn State",
  school: "Pennsylvania State University",
  minors: "Minors: Artificial Intelligence · Entrepreneurship: Product Innovation",
  tagline:
    "AI/ML-focused CS student building intelligent systems — from RAG chatbots to dementia screening tools. Seeking full-time SWE / ML roles for Summer 2027.",
  email: "hpr5214@psu.edu",
  github: "https://github.com/harshitha-rr",
  linkedin: "https://www.linkedin.com/in/harshitha-rao-renati-24b265393",
};

export const experiences: Experience[] = [
  {
    role: "AI/ML Intern",
    org: "Wipro",
    location: "Bengaluru, IN",
    period: "June 2025 – Aug. 2025",
    type: "work",
    bullets: [
      "Performed data preprocessing, cleaning, imputation, and EDA using Python for ML model development.",
      "Built and evaluated predictive models using machine learning algorithms integrated with Flask; developed NLP pipelines for classification and sentiment analysis on real-world datasets.",
      "Developed a conversational chatbot using Generative AI principles, implementing Retrieval-Augmented Generation with LangChain and vector databases for contextual query handling.",
    ],
  },
  {
    role: "Tech Team Member",
    org: "DementiAnalytics — Penn State Research-Based Startup",
    location: "State College, PA",
    period: "May 2025 – Present",
    type: "research",
    bullets: [
      "Collaborated with researchers and clinicians to build, test, and refine AI-powered tools for early dementia screening.",
      "Supported implementation of machine learning models and data pipelines for cognitive assessment and early detection insights.",
    ],
  },
  {
    role: "Math Tutor",
    org: "Penn State Learning",
    location: "State College, PA",
    period: "Jan. 2025 – Present",
    type: "work",
    bullets: [
      "Tutor undergraduate students in 100-level math courses including Pre-Algebra, Algebra, and Calculus.",
      "Conduct individual and small-group sessions to improve student performance.",
    ],
  },
  {
    role: "President & Lead Choreographer",
    org: "Penn State JaDhoom",
    location: "State College, PA",
    period: "May 2024 – Present",
    type: "leadership",
    bullets: [
      "Lead choreography for all routines and mentor a competitive dance team across events in multiple states.",
      "Oversee logistics and financial management including budgeting, event planning, and team scheduling.",
    ],
  },
];

const GITHUB = "https://github.com/harshitha-rr";

export const projects: Project[] = [
  {
    title: "Study Blocker",
    description:
      "Chrome extension that reads the page and decides whether it matches what you're studying, instead of blocking whole sites. A lecture on YouTube stays open; a dance video doesn't. Runs on a free local model or the Claude API.",
    tags: ["JavaScript", "Chrome Extension", "Node.js", "Express", "LLMs"],
    github: `${GITHUB}/study-blocker`,
    highlight: true,
  },
  {
    title: "FocusLens",
    description:
      "Webcam study tracker that shows when and how long you focus best. Face tracking, scoring and storage all happen in the browser, so video never leaves the computer.",
    tags: ["TypeScript", "React", "MediaPipe", "Web Workers", "IndexedDB"],
    github: `${GITHUB}/focuslens`,
    highlight: true,
  },
  {
    title: "PDF Chatbot",
    description:
      "Ask questions about your PDFs and get answers with page citations. Retrieval and the language model both run locally.",
    tags: ["Python", "RAG", "LangChain", "ChromaDB", "Hugging Face", "Gradio"],
    github: `${GITHUB}/pdf-chatbot`,
  },
  {
    title: "JobSift",
    description:
      "Sorts Outlook job emails by whether you're actually eligible, with a one-line reason and the deadline for each.",
    tags: ["Python", "Claude API", "Microsoft Graph"],
    github: `${GITHUB}/jobsift`,
  },
  {
    title: "Little Women GPT",
    description:
      "An 830,000-parameter GPT written in PyTorch and trained from scratch on one novel in under five minutes on a laptop.",
    tags: ["Python", "PyTorch", "Transformers"],
    github: `${GITHUB}/little-women-gpt`,
  },
  {
    title: "NotiSpend",
    description:
      "iPhone expense tracker that builds your spending history from bank alerts, with no bank login. The tested core handles parsing, duplicates and budgets; the app itself is in progress.",
    tags: ["Swift", "SwiftUI", "SwiftData", "App Intents"],
    github: `${GITHUB}/notispend`,
  },
];

export const skills: Skill[] = [
  {
    category: "Languages",
    items: ["Python", "Java", "C", "HTML / CSS"],
  },
  {
    category: "AI / ML Libraries",
    items: [
      "LangChain",
      "scikit-learn",
      "NLTK",
      "Transformers",
      "ChromaDB",
      "Gradio",
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Seaborn",
    ],
  },
  {
    category: "Developer Tools",
    items: [
      "Git",
      "Google Cloud Platform",
      "VS Code",
      "PyCharm",
      "Apache NetBeans",
      "Ubuntu",
      "VMware Fusion",
    ],
  },
  {
    category: "Concepts",
    items: [
      "RAG Pipelines",
      "NLP",
      "Machine Learning",
      "Data Structures & Algorithms",
      "OOP",
      "EDA",
      "Flask APIs",
    ],
  },
];

export const coursework = [
  "Data Structures & Algorithms",
  "OOP with Web-Based Applications",
  "Systems Programming",
  "Digital Design: Theory & Practice",
  "Discrete Mathematics",
  "Calculus I / II / III",
  "Elementary Probability",
];

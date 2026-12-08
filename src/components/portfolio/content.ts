/**
 * Copy and data for the home page, taken verbatim from the design handoff
 * (design_handoff_portfolio/Portfolio.dc.html). The home page words some
 * things more tightly than /experience or /projects do, so it keeps its own
 * copy rather than reshaping the shared data those pages render.
 */
import type { IconName } from "./icons";

export const sections = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "stack", label: "Skills" },
  { id: "writing", label: "Blog" },
  { id: "contact", label: "Contact" },
] as const;

export type Chip = { icon: IconName; label: string };

export type HomeProject = {
  slug: string;
  number: string;
  name: string;
  kicker: string;
  status: "Shipped" | "Active" | "In development";
  description: string;
  chips: Chip[];
  github: string;
  /** Screenshot under /public. Absent until one exists: the card shows its gradient ground. */
  image?: string;
};

export const featuredProject: HomeProject & {
  facts: { key: string; value: string }[];
} = {
  slug: "mwana-ai",
  number: "01",
  name: "Mwana AI",
  kicker: "Medical imaging · 2025",
  status: "Shipped",
  description:
    "An ultrasound classifier for breast cancer screening, built to run offline on-device — designed and deployed at the ETH Lab for clinics where the network can’t be relied on.",
  facts: [
    { key: "Runs on", value: "Android phone · fully offline" },
    { key: "Pipeline", value: "PyTorch → ONNX Runtime → Flutter" },
    { key: "Built at", value: "ETH Lab, MUHAS" },
  ],
  chips: [
    { icon: "python", label: "Python" },
    { icon: "pytorch", label: "PyTorch" },
    { icon: "huggingface", label: "HuggingFace Transformers" },
    { icon: "onnx", label: "ONNX Runtime" },
    { icon: "flutter", label: "Flutter" },
  ],
  github: "https://github.com/Isaackjoshua/breast_cancer_ai",
};

export const projects: HomeProject[] = [
  {
    slug: "lyceum",
    number: "02",
    name: "Lyceum",
    kicker: "AI teaching app · 2025",
    status: "Active",
    description:
      "A cross-platform desktop app that turns any LLM into a structured, interactive tutor — hosted or local, whichever model you bring.",
    chips: [
      { icon: "electron", label: "Electron" },
      { icon: "typescript", label: "TypeScript" },
      { icon: "react", label: "React" },
      { icon: "anthropic", label: "Claude" },
      { icon: "sparkle", label: "GPT" },
    ],
    github: "https://github.com/Isaackjoshua/Lyceum",
  },
  {
    slug: "triage",
    number: "03",
    name: "Triage",
    kicker: "Diagnostics agent · 2025",
    status: "Active",
    description:
      "A transport-agnostic AI agent that autonomously diagnoses faulty computers — and knows exactly where to stop and hand over to a person.",
    chips: [
      { icon: "python", label: "Python" },
      { icon: "wrench", label: "LLM tool-use" },
      { icon: "stethoscope", label: "System diagnostics" },
      { icon: "devices", label: "Cross-platform" },
    ],
    github: "https://github.com/Isaackjoshua/Triage",
  },
  {
    slug: "afya-predict",
    number: "04",
    name: "Afya-Predict",
    kicker: "Epidemiological ML · 2025",
    status: "In development",
    description:
      "A modular AI platform for predicting disease outbreaks across Tanzania — an early-warning system for public health.",
    chips: [
      { icon: "python", label: "Python" },
      { icon: "brain", label: "Machine Learning" },
      { icon: "virus", label: "Epidemiological modelling" },
    ],
    github: "https://github.com/Isaackjoshua/Afya_Predict",
  },
  {
    slug: "amana",
    number: "05",
    name: "Amana",
    kicker: "Fintech backend · 2025",
    status: "Shipped",
    description:
      "A multisignature escrow platform securing mobile money for East African merchants.",
    chips: [
      { icon: "python", label: "Python" },
      { icon: "fastapi", label: "FastAPI" },
      { icon: "postgresql", label: "PostgreSQL" },
      { icon: "celery", label: "Celery" },
      { icon: "plugs-connected", label: "Selcom API" },
    ],
    github: "https://github.com/Isaackjoshua/Escrow",
  },
];

export const roles: {
  period: string;
  title: string;
  org: string;
  bullets: string[];
  chips: Chip[];
}[] = [
  {
    period: "Mar 2025 — Present",
    title: "Machine Learning Engineer",
    org: "Emerging Technologies for Health (ETH) Lab, MUHAS · Dar es Salaam",
    bullets: [
      "Built Mwana AI, an on-device breast cancer ultrasound screening system — a multitask ResNet50 U-Net trained on 1,578 images, reaching 93% sensitivity and 0.96 AUROC; now being tested in hospital settings.",
      "Shipped it as a fully offline Flutter app for Android and iOS: ONNX Runtime inference, on-device reports with Gemma 4, live capture via the Butterfly iQ probe SDK, and 48 automated tests.",
      "Fine-tuned and benchmarked RETFound, DINOv2 and MedSigLIP on 10,470 Tanzanian fundus images for diabetic retinopathy, with patient-level splits and focal loss with threshold tuning.",
      "Built a CNN for TB/HIV co-infection detection from chest X-rays, with Grad-CAM explanations and ROC/AUC evaluation across demographic subgroups.",
      "Applied transfer learning to cardiac imaging and ejection-fraction data to support prediction of dilated cardiomyopathy.",
      "Led data extraction for a multi-institution respiratory study (Aga Khan University, University of Warwick, NTLP), turning scanned forms and echo TIFFs into analysis-ready datasets.",
      "Present methods and results to researchers and clinicians through talks and written reports.",
    ],
    chips: [
      { icon: "pytorch", label: "PyTorch" },
      { icon: "onnx", label: "ONNX Runtime" },
      { icon: "flutter", label: "Flutter" },
      { icon: "sparkle", label: "Gemma 4" },
      { icon: "eye", label: "Grad-CAM" },
      { icon: "cube", label: "Foundation models" },
    ],
  },
  {
    period: "Oct 2026 — Present",
    title: "Technical Lead (Contract)",
    org: "AssetMeneja · Maintenance management (CMMS) platform for hospitals",
    bullets: [
      "Took the platform from an AI-built prototype to production — live with one organisation and onboarding two hospitals.",
      "Led a security audit with live privilege-escalation tests and fixed every finding: role-based access on 41 write endpoints, an auth bypass on IoT and scheduled-job endpoints, cascading deletes, a default signing key, and missing HTTP hardening.",
      "Built the core CMMS features: preventive and meter-based maintenance, per-priority SLA targets with clock-stop states, and labour, parts, downtime and failure-code tracking for MTBF/MTTR.",
      "Added hospital compliance tooling: calibration schedules, IEC 62353 electrical-safety records, an append-only audit trail, and server-side pagination.",
    ],
    chips: [
      { icon: "fastapi", label: "FastAPI" },
      { icon: "react", label: "React" },
      { icon: "postgresql", label: "PostgreSQL" },
      { icon: "supabase", label: "Supabase" },
      { icon: "vercel", label: "Vercel" },
    ],
  },
  {
    period: "Dec 2025 — Present",
    title: "Co-founder & CTO",
    org: "Sora Events (formerly SkyEvents) · Digital invitations and check-in · Dar es Salaam",
    bullets: [
      "Built the platform end to end: personalised invitation cards rendered with Puppeteer and sent over WhatsApp Cloud API and SMS, each with a unique QR or alphanumeric entry code.",
      "Ran check-in for 6 events, the largest with ~700 guests, with role-based access (Super Admin, Admin, Scanner) so clients manage events remotely.",
    ],
    chips: [
      { icon: "react", label: "React" },
      { icon: "nodedotjs", label: "Node.js / Express" },
      { icon: "postgresql", label: "PostgreSQL" },
      { icon: "prisma", label: "Prisma" },
      { icon: "phone", label: "Twilio" },
      { icon: "chat-text", label: "Infobip" },
    ],
  },
];

export type HomeCertificate = {
  title: string;
  org: string;
  date: string;
  /** The original, opened in a new tab from the pop-up. */
  pdf: string;
  /** Page 1 pre-rendered to an image, shown inside the pop-up. */
  image: string;
};

export const certificates: HomeCertificate[] = [
  {
    title: "NASA Open Science 101",
    org: "NASA",
    date: "Oct 2026",
    pdf: "/certificates/nasa-open-science-101.pdf",
    image: "/certificates/nasa-open-science-101.jpg",
  },
  {
    title: "NASA Open Science Essentials",
    org: "NASA",
    date: "Oct 2026",
    pdf: "/certificates/nasa-open-science-essentials.pdf",
    image: "/certificates/nasa-open-science-essentials.jpg",
  },
  {
    title: "Claude 101",
    org: "Anthropic",
    date: "May 2026",
    pdf: "/certificates/claude-101.pdf",
    image: "/certificates/claude-101.jpg",
  },
  {
    title: "Virtual Internship, Machine Learning",
    org: "CodeAlpha",
    date: "Mar 2026",
    pdf: "/certificates/codealpha-machine-learning-internship.pdf",
    image: "/certificates/codealpha-machine-learning-internship.jpg",
  },
];

export const skillGroups: { label: string; items: Chip[] }[] = [
  {
    label: "Machine Learning & AI",
    items: [
      { icon: "brain", label: "Deep learning" },
      { icon: "arrows-left-right", label: "Transfer learning" },
      { icon: "sliders-horizontal", label: "Model fine-tuning" },
      { icon: "onnx", label: "ONNX export" },
      { icon: "device-mobile", label: "On-device inference" },
      { icon: "wrench", label: "LLM tool-use" },
      { icon: "robot", label: "Agentic systems" },
    ],
  },
  {
    label: "Frameworks",
    items: [
      { icon: "pytorch", label: "PyTorch" },
      { icon: "tensorflow", label: "TensorFlow / Keras" },
      { icon: "huggingface", label: "HuggingFace Transformers" },
      { icon: "scikitlearn", label: "Scikit-learn" },
      { icon: "fastapi", label: "FastAPI" },
      { icon: "celery", label: "Celery" },
      { icon: "react", label: "React" },
    ],
  },
  {
    label: "Computer Vision",
    items: [
      { icon: "image", label: "Image preprocessing" },
      { icon: "copy", label: "Augmentation" },
      { icon: "selection-all", label: "Segmentation" },
      { icon: "tag", label: "Classification" },
      { icon: "eye", label: "Grad-CAM explainability" },
    ],
  },
  {
    label: "Languages & Tools",
    items: [
      { icon: "python", label: "Python" },
      { icon: "typescript", label: "TypeScript" },
      { icon: "github", label: "Git / GitHub" },
      { icon: "linux", label: "Linux" },
      { icon: "nginx", label: "nginx" },
      { icon: "streamlit", label: "Streamlit" },
      { icon: "electron", label: "Electron" },
    ],
  },
  {
    label: "Data",
    items: [
      { icon: "broom", label: "Data cleaning" },
      { icon: "magnifying-glass", label: "EDA" },
      { icon: "function", label: "Feature engineering" },
      { icon: "postgresql", label: "PostgreSQL" },
      { icon: "chart-line", label: "Data visualisation" },
    ],
  },
  {
    label: "Mobile & Desktop",
    items: [
      { icon: "flutter", label: "Flutter (Android)" },
      { icon: "electron", label: "Electron (cross-platform desktop)" },
    ],
  },
  {
    label: "Reporting",
    items: [
      { icon: "chart-bar", label: "Power BI" },
      { icon: "table", label: "Microsoft Excel" },
      { icon: "file-text", label: "Microsoft Word" },
      { icon: "canva", label: "Canva" },
    ],
  },
  {
    label: "Professional",
    items: [
      { icon: "chats-circle", label: "Technical communication" },
      { icon: "users-three", label: "Cross-team collaboration" },
      { icon: "puzzle-piece", label: "Problem solving" },
      { icon: "arrows-clockwise", label: "Adaptability" },
    ],
  },
];

/**
 * The tag each post shows on the home page. A post's first frontmatter tag is
 * often a broad one ("ML Engineering"); the design picks the most telling.
 */
export const postTagOverrides: Record<string, string> = {
  "safety-boundaries-for-agents": "Agents",
  "onnx-on-device-inference-tanzania": "ONNX",
  "shipping-models-past-the-notebook": "Deployment",
};

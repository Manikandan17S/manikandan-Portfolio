// Single source of truth for all portfolio content.
// Everything here comes from Manikandan's current Developer + Trainer resumes and LinkedIn.

export type Mode = 'developer' | 'trainer';

export const profile = {
  name: 'Manikandan S',
  shortName: 'Manikandan',
  location: 'Pudukkottai, Tamil Nadu, India',
  email: 'manikandankid17@gmail.com',
  phone: '+91 89402 14796',
  phoneHref: 'tel:+918940214796',
  links: {
    github: 'https://github.com/Manikandan17S',
    linkedin: 'https://www.linkedin.com/in/manikandan1406',
  },
  resumes: {
    developer: { label: 'Developer résumé', href: '/resume/Manikandan_S_GenAI_Engineer_Resume.pdf' },
    trainer: { label: 'Trainer résumé', href: '/resume/Manikandan_S_AI_Trainer_Resume.pdf' },
  },
  motto: 'Learn → Build → Teach → Grow.',
};

export const modeCopy: Record<Mode, {
  label: string;
  role: string;
  intro: string;
  primaryCta: { label: string; href: string };
  contactLine: string;
}> = {
  developer: {
    label: 'Developer',
    role: 'Generative AI Engineer',
    intro:
      'I design and build LLM apps, RAG pipelines, AI agents, deep learning models and computer vision systems, often fully offline and privacy-first, using Python, LangChain, Hugging Face and Ollama.',
    primaryCta: { label: 'See my projects', href: '#work' },
    contactLine: 'Hiring a Generative AI / ML engineer? I’d love to hear what you’re building.',
  },
  trainer: {
    label: 'Trainer',
    role: 'AI/ML & Generative AI Trainer',
    intro:
      'I’ve trained 500+ students and guided 50+ projects in Python, Data Science, Machine Learning, Deep Learning and Generative AI, turning complex AI into hands-on, beginner-friendly lessons.',
    primaryCta: { label: 'How I teach', href: '#training' },
    contactLine: 'Looking for an AI/ML trainer or a workshop speaker? Let’s plan something useful for your learners.',
  },
};

export const stats = [
  { value: 500, suffix: '+', label: 'Students trained' },
  { value: 50, suffix: '+', label: 'Projects guided' },
  { value: 150, suffix: '+', label: 'Students in one GenAI workshop' },
  { value: 7, suffix: '+', label: 'AI products built' },
  { value: 3, suffix: '', label: 'College workshops & seminars' },
];

export const about = {
  paragraphs: [
    'I’m Manikandan, an AI engineer and AI/ML trainer from Pudukkottai, Tamil Nadu, with a B.Tech in Artificial Intelligence & Data Science.',
    'My work has two halves that feed each other. I build AI systems: RAG assistants, multimodal GenAI tools, CNNs and computer-vision interfaces. I also teach students to build their own. Building keeps my teaching grounded in real projects, and teaching keeps my engineering clear and simple.',
  ],
  facts: [
    'B.Tech AI & Data Science · CGPA 7.9',
    'EXIN AI Compliance Professional',
    'English · Tamil',
  ],
};

export const process = [
  {
    step: '01',
    title: 'Frame the real problem',
    body: 'Who is it for, what hurts, and what does “done” look like? Privacy, cost and offline needs shape the design before any code.',
    proof: 'VR Hand Tracking: hardware cost was the barrier, so a webcam + ML cut it by 40%.',
  },
  {
    step: '02',
    title: 'Choose the right architecture',
    body: 'Pick the model, data flow and tools that fit: local LLM or cloud, RAG or plain prompting, deep learning or classical ML.',
    proof: 'Offline RAG Assistant: designed fully offline so documents never leave the machine.',
  },
  {
    step: '03',
    title: 'Build, test, iterate',
    body: 'Get a working version quickly, then improve it with real feedback. Debugging and optimisation are part of the design.',
    proof: 'Daily Words Bot: JSON subscriptions + UptimeRobot instead of a paid database.',
  },
  {
    step: '04',
    title: 'Ship it, then teach it',
    body: 'Deploy, document and share, which is the same loop I take my students through on 50+ projects.',
    proof: 'FaceML: trained CNN, served via Flask API, live on Vercel.',
  },
];

export type ProjectCategory = 'GenAI & LLMs' | 'Deep Learning' | 'Computer Vision' | 'Full-Stack & Automation';

export type Project = {
  id: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  metric: { value: string; label: string };
  summary: string;
  bullets: string[];
  why: string;
  stack: string[];
  links?: { github?: string; live?: string };
  featured?: boolean;
  icon: 'layers' | 'search' | 'smile' | 'eye' | 'hand' | 'scan' | 'wallet' | 'send';
};

const GH = 'https://github.com/Manikandan17S/';

export const projects: Project[] = [
  {
    id: 'production-assistant',
    title: 'Offline AI Production Assistant',
    tagline: 'Multimodal Generative AI platform',
    category: 'GenAI & LLMs',
    metric: { value: '6', label: 'content types from local models' },
    summary:
      'One offline-first platform that generates conversations, images, videos, voice narrations, PDFs and PowerPoint decks, entirely on local AI models.',
    bullets: [
      'Modular, offline-first GenAI platform generating 6 content types: conversations, images, videos, voice narrations, PDF documents and PowerPoint presentations.',
      'Extensible tool-based agent architecture with AI planning, prompt generation and memory, orchestrating Ollama LLMs, Stable Diffusion and Coqui XTTS in one Python app.',
      'Automated end-to-end asset generation and video assembly with MoviePy and FFmpeg, with no cloud API dependency.',
    ],
    why: 'Local, offline-first models keep content creation private and free from cloud API dependency.',
    stack: ['Python', 'Ollama', 'Hugging Face Diffusers', 'Stable Diffusion', 'Coqui XTTS', 'MoviePy', 'FFmpeg'],
    featured: true,
    icon: 'layers',
  },
  {
    id: 'offline-rag',
    title: 'Offline RAG AI Assistant',
    tagline: 'Private document Q&A with local LLMs',
    category: 'GenAI & LLMs',
    metric: { value: '0', label: 'cloud APIs; documents stay private' },
    summary:
      'Ask questions about your PDFs and text files using retrieval-augmented generation, semantic search and quantized local models.',
    bullets: [
      'RAG pipeline with document ingestion, vector embeddings (Sentence Transformers) and semantic search over ChromaDB and FAISS.',
      'Quantized GGUF LLMs served via llama.cpp with conversational memory and streaming responses.',
      'Gradio interface for natural-language querying of PDF and TXT documents.',
    ],
    why: 'Designed fully offline so private documents never leave the machine.',
    stack: ['Python', 'LangChain', 'ChromaDB', 'FAISS', 'Sentence Transformers', 'llama.cpp', 'Gradio'],
    featured: true,
    icon: 'search',
  },
  {
    id: 'faceml',
    title: 'FaceML: Real-Time Emotion Detection',
    tagline: 'Deep learning (CNN) web app',
    category: 'Deep Learning',
    metric: { value: '7', label: 'emotions classified live' },
    summary:
      'A custom PyTorch CNN that reads emotions from live webcam frames and streams confidence scores to a React front end.',
    bullets: [
      'Designed and trained a custom CNN in PyTorch on a FER-2013-style dataset (48×48 grayscale faces) to classify 7 emotions.',
      'Served the model through a Flask REST API that processes webcam frames and returns live confidence scores and emotion distribution.',
      'Responsive React + Tailwind front end with privacy-first local processing.',
    ],
    why: 'Privacy-first: every webcam frame is processed locally.',
    stack: ['PyTorch', 'CNN', 'Flask', 'REST API', 'React', 'Tailwind CSS'],
    links: { github: GH + 'Manikandan17S-FaceML-Emotion-Detection', live: 'https://face-ml-emotion-detection.vercel.app' },
    icon: 'smile',
  },
  {
    id: 'visiontalk',
    title: 'VisionTalk AI',
    tagline: 'Offline voice & vision assistant',
    category: 'GenAI & LLMs',
    metric: { value: '100%', label: 'offline reasoning' },
    summary:
      'A desktop assistant that listens, sees and reasons offline, combining a local LLM, real-time detection and speech.',
    bullets: [
      'Local LLM reasoning with Ollama (Phi-3 Mini) for completely offline processing.',
      'Real-time face and object detection with OpenCV, voice input and offline text-to-speech.',
      'Voice-driven system automation with a modular, extensible PyQt5 interface.',
    ],
    why: 'Everything runs on-device, so conversations and camera input stay private.',
    stack: ['Python', 'Ollama', 'Phi-3 Mini', 'OpenCV', 'PyQt5', 'SpeechRecognition', 'pyttsx3'],
    links: { github: GH + 'VisionTalk-AI' },
    icon: 'eye',
  },
  {
    id: 'hologram-os',
    title: 'Hologram OS',
    tagline: 'Gesture-controlled spatial interface',
    category: 'Computer Vision',
    metric: { value: '5', label: 'hand gestures drive the desktop' },
    summary:
      'Control a holographic-style desktop with your hands: pinch to grab, swipe to navigate, two-hand expand to open folders.',
    bullets: [
      'Real-time hand tracking and gesture recognition with MediaPipe and OpenCV.',
      'Pinch-grab, two-hand expand, swipe, fist-drag and scroll gestures for file navigation and drag-and-drop.',
      'Depth-based, cyberpunk-inspired spatial UI rendered with Pygame.',
    ],
    why: 'Explores touch-free spatial computing using nothing but a webcam.',
    stack: ['Python', 'OpenCV', 'MediaPipe', 'Pygame', 'PyAutoGUI'],
    links: { github: GH + 'Hologram-OS' },
    icon: 'hand',
  },
  {
    id: 'vr-hand-tracking',
    title: 'Cost-Effective VR Hand Tracking',
    tagline: 'ML-based webcam tracking',
    category: 'Computer Vision',
    metric: { value: '−40%', label: 'VR hardware cost' },
    summary:
      'Real-time hand tracking for VR interaction using a regular webcam instead of dedicated tracking hardware.',
    bullets: [
      'Real-time hand tracking system using webcam-based computer vision.',
      'Reduced VR hardware cost by 40% using ML-based tracking.',
    ],
    why: 'Expensive tracking hardware was the barrier, so ML on a webcam removed it.',
    stack: ['Python', 'OpenCV', 'MediaPipe', 'TensorFlow'],
    icon: 'scan',
  },
  {
    id: 'finance-advisor',
    title: 'AI-Powered Finance Advisor',
    tagline: 'Full-stack AI web app',
    category: 'Full-Stack & Automation',
    metric: { value: '2', label: 'clouds: Render + Vercel' },
    summary:
      'A web app that analyses spending patterns and gives personalised insights, with charts and a deployed API.',
    bullets: [
      'Analyses spending patterns and delivers personalised financial insights.',
      'Flask + SQL backend deployed on Render; React + Tailwind + Chart.js front end deployed on Vercel.',
    ],
    why: 'Separate backend and frontend deploys keep each side simple to update.',
    stack: ['Python', 'Flask', 'SQL', 'React', 'Tailwind CSS', 'Chart.js'],
    links: { github: GH + 'ai-finance-advisor' },
    icon: 'wallet',
  },
  {
    id: 'daily-words-bot',
    title: 'Daily English Words Bot',
    tagline: 'Telegram automation',
    category: 'Full-Stack & Automation',
    metric: { value: '₹0', label: 'infrastructure cost' },
    summary:
      'A Telegram bot that sends a daily English word with its Tamil meaning to every subscriber.',
    bullets: [
      'Automated Telegram bot delivering daily English words with Tamil meanings.',
      'JSON-based subscription system with no paid database.',
      'UptimeRobot keeps the Render backend awake.',
    ],
    why: 'No paid database or server: it runs on free infrastructure.',
    stack: ['Python', 'python-telegram-bot', 'JSON', 'Render', 'UptimeRobot'],
    links: { github: GH + 'daily-words-bot' },
    icon: 'send',
  },
];

export const projectCategories: ProjectCategory[] = ['GenAI & LLMs', 'Deep Learning', 'Computer Vision', 'Full-Stack & Automation'];

export const curriculum = [
  { title: 'AI Fundamentals', body: 'Core concepts, real-world applications and AI career paths, taught with simple examples.' },
  { title: 'Python & Data Science', body: 'Python, NumPy, Pandas, Matplotlib, SQL and Power BI for real data analysis.' },
  { title: 'Machine Learning', body: 'Scikit-learn, ML algorithms through real examples, model building, evaluation and optimisation.' },
  { title: 'Deep Learning', body: 'Neural networks and CNNs with PyTorch and TensorFlow.' },
  { title: 'NLP & LLMs', body: 'Prompt engineering, LLMs, Hugging Face, LangChain, RAG and AI agents.' },
  { title: 'Computer Vision', body: 'OpenCV and MediaPipe for face, object and hand tracking.' },
  { title: 'Model Deployment', body: 'Flask APIs, Gradio apps, Render/Vercel and local LLMs with Ollama.' },
  { title: 'AI Ethics & Governance', body: 'Responsible AI and compliance, backed by EXIN AICP certification.' },
];

export const approach = [
  { title: 'Learner-centric & hands-on', body: 'Live coding, visual explanations and real-world examples. Students learn by doing.' },
  { title: 'Project-based', body: 'Every concept ties to a mini or real-time project students can show employers.' },
  { title: 'Critical thinking first', body: 'Frame the problem and plan the solution before writing code.' },
  { title: 'Beginner-friendly', body: 'Complex AI broken into simple steps for freshers and first-time learners.' },
  { title: 'Career-ready', body: 'Career mentoring for Data Analyst, Data Scientist and ML Engineer paths.' },
];

export type TimelineItem = {
  when: string;
  kind: 'Work' | 'Workshop' | 'Seminar' | 'Education';
  title: string;
  org: string;
  bullets: string[];
  highlight?: string;
};

export const timeline: TimelineItem[] = [
  {
    when: '2026',
    kind: 'Workshop',
    title: 'Resource Person · Two-Day Workshop “AI-Cyber Defense: Hunt – Detect – Respond”',
    org: 'Dept. of ICT, National College (Autonomous), Tiruchirappalli',
    bullets: ['Applying AI to modern cybersecurity: identifying threats, analysing suspicious activity, and AI-driven threat detection and response.'],
    highlight: '2-day',
  },
  {
    when: '2026',
    kind: 'Workshop',
    title: 'Chief Guest · “Generative AI Tools” Workshop',
    org: 'EVR College, Tiruchirappalli',
    bullets: [
      'Led students through building a startup from scratch with AI: ideas, brand and logo, website, marketing content, promo videos and voiceovers, automation and deployment.',
      'Covered Responsible AI, AI agents and automation, AI careers and building an AI portfolio.',
    ],
    highlight: '150+',
  },
  {
    when: '2026',
    kind: 'Seminar',
    title: 'Resource Person · “AI Infused Power BI” Seminar',
    org: 'MIET Engineering College, Trichy',
    bullets: ['Integrating AI with Power BI for smarter analytics, real-time data visualisation, and the future of AI-driven business intelligence.'],
    highlight: 'AI × BI',
  },
  {
    when: 'Dec 2025 – Present',
    kind: 'Work',
    title: 'AI & ML Trainer',
    org: 'Big Learn IT, Trichy · Full-time, on-site',
    bullets: [
      'Trained 500+ students and fresh graduates in AI, Machine Learning, Data Science and Generative AI.',
      'Teach Python, NumPy, Pandas, Scikit-learn, TensorFlow, Power BI and modern AI tools with live coding.',
      'Mentor students in LLMs, prompt engineering, Hugging Face, Ollama, LangChain, RAG and AI agents.',
      'Guided 50+ mini and real-time projects end to end, from problem framing to deployment.',
    ],
    highlight: '500+',
  },
  {
    when: '2021 – 2025',
    kind: 'Education',
    title: 'B.Tech, Artificial Intelligence & Data Science',
    org: 'Sudharsan Engineering College, Pudukkottai',
    bullets: ['CGPA 7.9 / 10'],
    highlight: '7.9',
  },
];

export const skillGroups = [
  {
    name: 'Generative AI & LLMs',
    items: ['Large Language Models', 'RAG', 'AI Agents', 'Tool-Based Agent Architecture', 'Prompt Engineering', 'Semantic Search', 'Vector Embeddings', 'Conversational Memory', 'Streaming Responses', 'Local LLM Inference', 'Quantized GGUF Models'],
  },
  {
    name: 'LLM Frameworks & Models',
    items: ['LangChain', 'Hugging Face', 'Diffusers', 'Sentence Transformers', 'Ollama', 'llama.cpp', 'Gradio', 'ChromaDB', 'FAISS', 'Llama 3', 'Gemma', 'Phi-3', 'Qwen', 'Stable Diffusion', 'Coqui XTTS'],
  },
  {
    name: 'Machine & Deep Learning',
    items: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'CNNs', 'Model Training & Evaluation', 'NumPy', 'Pandas', 'Matplotlib'],
  },
  {
    name: 'Computer Vision & Speech',
    items: ['OpenCV', 'MediaPipe', 'Object & Hand Tracking', 'Gesture Recognition', 'Speech Recognition', 'Text-to-Speech'],
  },
  {
    name: 'Code, Backend & Deploy',
    items: ['Python', 'SQL', 'JavaScript', 'Flask', 'REST APIs', 'React.js', 'Tailwind CSS', 'HTML/CSS', 'Git', 'Render', 'Vercel', 'AWS (Cloud Foundations)'],
  },
  {
    name: 'GenAI Tools',
    items: ['ChatGPT', 'Google Gemini', 'Microsoft Copilot', 'Claude Code', 'AI Automation', 'AI in Power BI'],
  },
  {
    name: 'Data & Creative',
    items: ['Power BI', 'MySQL', 'MongoDB', 'Jupyter', 'Google Colab', 'VS Code', 'Linux', 'Canva', 'Photoshop', 'DaVinci Resolve', 'After Effects', 'Blender'],
  },
];

export const marquee = ['Python', 'PyTorch', 'TensorFlow', 'LangChain', 'Hugging Face', 'Ollama', 'llama.cpp', 'RAG', 'AI Agents', 'ChromaDB', 'FAISS', 'OpenCV', 'MediaPipe', 'Stable Diffusion', 'Flask', 'React', 'Power BI', 'Scikit-learn'];

export const certifications = [
  { name: 'Artificial Intelligence Compliance Professional (AICP)', issuer: 'EXIN', note: 'AI ethics, risk & governance' },
  { name: 'AWS Academy Graduate: Cloud Foundations', issuer: 'AWS Academy', note: 'Cloud fundamentals' },
  { name: 'Oracle Cloud Computing', issuer: 'Oracle', note: 'Cloud infrastructure' },
  { name: 'Natural Language Processing Projects', issuer: 'Great Learning', note: 'Applied NLP' },
  { name: 'Getting Started with Artificial Intelligence', issuer: 'IBM SkillsBuild', note: 'AI foundations' },
];

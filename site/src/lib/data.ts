export type Project = {
  slug: string;
  title: string;
  summary: string;
  problem: string;
  stack: string[];
  category: Array<"React" | "Fullstack" | "AI" | "Data">;
  links: {
    github?: string;
    live?: string;
  };
  highlights?: string[];
};

export type Experience = {
  company: string;
  role: string;
  start: string;
  end: string;
  bullets: string[];
};

export type Achievement = {
  title: string;
  issuer: string;
  year: string;
  link?: string;
};

export const profile = {
  name: "Sahith Kasam",
  role: "Aspiring Software Engineer · Full‑Stack (MERN) · Deep Learning",
  location: "Hyderabad, India",
  email: "sahithkasam@gmail.com",
  phone: "+91 8143178112",
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/",
};

export const skills = {
  frontend: [
    "React",
    "JavaScript",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "Framer Motion",
  ],
  backend: ["Node.js", "Express.js", "REST APIs", "JWT", "MongoDB", "Sanity"],
  tools: ["GitHub", "VS Code", "PyCharm", "Canva", "MATLAB"],
  ai: ["Python", "TensorFlow", "Keras", "CNN", "YOLO", "NLP", "BERT", "BiLSTM"],
};

export const projects: Project[] = [
  {
    slug: "hostel-management-system",
    title: "Hostel Management System",
    summary:
      "Full‑stack hostel management system with student/admin dashboards and allocation workflows.",
    problem:
      "Hostel operations (rooms, allocations, users) are hard to manage without a centralized system.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    category: ["Fullstack", "React"],
    links: {
      github: "https://github.com/",
    },
    highlights: [
      "Role‑based authentication",
      "REST APIs for user/room/allocation",
      "Responsive UI with admin + student dashboards",
    ],
  },
  {
    slug: "spam-mail-detection",
    title: "Spam Mail Detection (BiLSTM, BERT)",
    summary:
      "Spam email classification using deep learning + NLP with robust handling of class imbalance.",
    problem:
      "Email datasets are often imbalanced; robust preprocessing and model selection are key for reliable spam detection.",
    stack: ["Python", "NLP", "TF-IDF", "SMOTE", "BiLSTM", "BERT"],
    category: ["AI", "Data"],
    links: {
      github: "https://github.com/sahithkasam/E-mail-spam-detection.git",
    },
    highlights: [
      "Developed and compared BiLSTM and BERT architectures",
      "Applied TF‑IDF vectorization and SMOTE to handle class imbalance",
      "Achieved 95%+ accuracy on real‑world email datasets across multiple configurations",
    ],
  },
  {
    slug: "social-media-app",
    title: "Social Media App (Pinterest‑style)",
    summary:
      "Pinterest‑style app with Google auth, profiles, uploads, search, and social interactions.",
    problem:
      "Need a modern social content app with scalable uploads and fast discovery.",
    stack: ["React", "Sanity", "Tailwind CSS"],
    category: ["React", "Fullstack"],
    links: {
      github: "https://github.com/sahithkasam/full-stack-social-media-app.git",
    },
    highlights: [
      "500+ image uploads",
      "Like/comment/save/search; +40% interaction",
      "Sanity CMS reduced backend time by 50%",
      "100% mobile compatible responsive UI",
    ],
  },
  {
    slug: "traffic-sign-detection",
    title: "Traffic Sign Detection & Recognition",
    summary:
      "Two‑stage computer vision pipeline: YOLO detection + CNN recognition for traffic signs.",
    problem:
      "Real‑world driving systems require accurate sign detection and classification.",
    stack: ["TensorFlow", "Keras", "CNN", "YOLO"],
    category: ["AI", "Data"],
    links: {
      github: "https://github.com/sahithkasam/traffic-sign-detection.git",
    },
    highlights: [
      "Trained on LISA (detection) + GTSRB (recognition)",
      "Preprocessing + augmentation for generalization",
      "Achieved 99.3% accuracy on GTSRB classification",
    ],
  },
];

export const experience: Experience[] = [
  {
    company: "VIT-AP Collaboration (Black Bucks Education)",
    role: "MERN Full Stack Trainee",
    start: "Feb 2025",
    end: "May 2025",
    bullets: [
      "Completed full stack development training with MERN.",
      "Built and shipped full-stack projects with authentication and REST APIs.",
      "Practiced industry workflows: GitHub, API testing, and responsive UI delivery.",
    ],
  },
];

export const achievements: Achievement[] = [
  {
    title: "Full Stack Development with MERN",
    issuer: "Black Bucks Education (VIT‑AP collaboration)",
    year: "2025",
  },
];

export const education = [
  {
    school: "Vellore Institute of Technology, AP",
    degree: "B.Tech — Computer Science and Engineering",
    period: "2022 — 2026",
    score: "CGPA: 8.11",
  },
  {
    school: "Sri Chaitanya Junior College, Hyderabad",
    degree: "Intermediate (12th)",
    period: "2020 — 2022",
    score: "95.2%",
  },
  {
    school: "Siddarth High School, Kodad",
    degree: "Secondary School (10th)",
    period: "2019 — 2020",
    score: "GPA: 10.0",
  },
] as const;


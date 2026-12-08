// All the words and links shown on the portfolio live here.
// Only real, user-provided facts: never add invented certificates, employers or contact details.

export const profile = {
  name: "Munazza Ali",
  badge: "BS Cyber Security Undergraduate • Air University",
  tagline:
    "Exploring cyber defense, digital forensics, Linux environments, and C++ problem solving — building a strong foundation in Cyber Security one semester at a time.",
  email: "2603555@students.au.edu.pk",
  linkedin: "https://www.linkedin.com/in/munazza-ali-84b194377",
  github: "https://github.com/2603555-web",
} as const;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
] as const;

export const aboutParagraphs = [
  "I'm Munazza Ali, a first-semester BS Cyber Security student at the National Cyber Security Academy (NCSA), Air University, Islamabad. At the start of my academic journey, I am focused on mastering core computing and cyber security fundamentals through hands-on practice.",
  "My coursework and lab training cover Introduction to Cyber Security, Programming Fundamentals in C++ (arrays, searching, sorting, and string manipulation), and Applications of ICT (HTML, CSS, JavaScript, and web deployment).",
  "Alongside coding, I actively work with Linux environments, digital forensics tools like Autopsy, and Capture The Flag (CTF) challenges to understand how systems are analyzed, defended, and secured against real-world threats.",
] as const;

export const interests = [
  "Cyber Security",
  "Defensive & Network Security",
  "CTF Challenges",
  "System Memory & File Security",
  "C++ Problem Solving",
  "Web Development",
] as const;

export const education = {
  degree: "Bachelor of Science in Cyber Security",
  short: "BS Cyber Security",
  detail: "First Semester | Section BSCYS-F-26-B",
  institution: "National Cyber Security Academy (NCSA), Air University, Islamabad",
  period: "2026 – Present",
  courses: [
    "Introduction to Cyber Security",
    "Programming Fundamentals (C++)",
    "Applications of Information & Communication Technologies (ICT)",
  ],
} as const;

export type SkillGroup = {
  title: string;
  icon: "code" | "globe" | "shield" | "wrench";
  note: string;
  skills: { name: string; stage: string }[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming Languages",
    icon: "code",
    note: "C++ fundamentals",
    skills: [
      { name: "C++ Arrays", stage: "Practicing" },
      { name: "Linear Search", stage: "Practicing" },
      { name: "Binary Search", stage: "Practicing" },
      { name: "Bubble Sort", stage: "Practicing" },
      { name: "String Manipulation", stage: "Practicing" },
    ],
  },
  {
    title: "Web Technologies",
    icon: "globe",
    note: "Front-end basics",
    skills: [
      { name: "HTML5", stage: "Building Projects" },
      { name: "CSS3", stage: "Building Projects" },
      { name: "JavaScript (ES6)", stage: "Learning" },
      { name: "Bootstrap 5", stage: "Learning" },
    ],
  },
  {
    title: "Cyber Security & Digital Forensics",
    icon: "shield",
    note: "Security & forensics",
    skills: [
      { name: "Linux (Command Line & Environment Basics)", stage: "Practicing" },
      { name: "Autopsy (Digital Forensics & Disk Analysis)", stage: "Learning" },
      { name: "Cyber Security Fundamentals & Threat Analysis", stage: "Learning" },
      { name: "Capture The Flag (CTF) Problem Solving", stage: "Practicing" },
    ],
  },
  {
    title: "Tools & Workflow",
    icon: "wrench",
    note: "Everyday tools",
    skills: [
      { name: "VS Code", stage: "Using Daily" },
      { name: "Dev-C++", stage: "Using Daily" },
      { name: "Git", stage: "Learning" },
      { name: "GitHub", stage: "Building Projects" },
      { name: "Netlify", stage: "Building Projects" },
      { name: "AI-Assisted Development", stage: "Exploring" },
    ],
  },
];

export type Project = {
  title: string;
  kind: string;
  icon: "fortress" | "vault" | "memory" | "algo" | "web";
  description: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    title: "Cyber Fortress",
    kind: "Cyber Security",
    icon: "fortress",
    description:
      "A cyber security-focused project centered on system defense, threat protection, and hardening fundamental digital workflows.",
    tags: ["System Defense", "Threat Protection", "Hardening"],
  },
  {
    title: "Secure Vault",
    kind: "File Security",
    icon: "vault",
    description:
      "A security-oriented storage and file-protection project designed to safeguard sensitive data and prevent unauthorized access.",
    tags: ["File Protection", "Secure Storage", "Access Control"],
  },
  {
    title: "Ghost Buster RAM",
    kind: "System & Memory",
    icon: "memory",
    description:
      "A system and memory-focused utility project aimed at detecting hidden or unwanted processes and cleaning up volatile RAM artifacts.",
    tags: ["Memory", "Process Detection", "RAM Cleanup"],
  },
  {
    title: "C++ Searching & Sorting Algorithms Suite",
    kind: "Programming",
    icon: "algo",
    description:
      "Console applications in C++ implementing Linear Search (integer frequency and case-insensitive character search), Iterative & Modified Binary Search (O(log n) occurrence counter), and Bubble Sort (ascending sort with swap counter and lexicographical string sorting).",
    tags: ["C++", "Linear Search", "Binary Search", "Bubble Sort"],
  },
  {
    title: "Personal Cyber Security Portfolio Website",
    kind: "Web Development",
    icon: "web",
    description:
      "Designed, customized, and deployed a responsive web portfolio using modern HTML, CSS, JavaScript, GitHub version control, and Netlify continuous deployment.",
    tags: ["HTML5", "CSS3", "JavaScript", "GitHub", "Netlify"],
  },
];

export const certification = {
  title: "Capture The Flag (CTF) Certificate",
  event: "CyberQuest",
  date: "October 2026",
  summary:
    "Participation / achievement certificate from the CyberQuest Capture The Flag competition, held in October 2026.",
} as const;

export type SectionId =
  | "overview"
  | "tech-stack"
  | "projects"
  | "experience"
  | "contact";

export const sections: {
  id: SectionId;
  label: string;
  href: string;
  icon: string;
}[] = [
  { id: "overview", label: "Overview", href: "/", icon: "zap" },
  { id: "tech-stack", label: "Tech Stack", href: "/tech-stack", icon: "code" },
  { id: "projects", label: "Projects", href: "/projects", icon: "folder" },
  { id: "experience", label: "Experience", href: "/experience", icon: "briefcase" },
  { id: "contact", label: "Get In Touch", href: "/contact", icon: "mail" },
];

export const profile = {
  name: "Adhavan T S B",
  handle: "adhavantsb",
  title: "Full Stack Developer | .NET & Angular | Azure | Data Engineering",
  eyebrow: "FULL STACK DEVELOPER • CHENNAI, INDIA",
  tagline: "Building practical software, end to end",
  intro:
    "I'm a Full Stack Developer working across .NET, Angular, Azure and data engineering. I enjoy building practical applications, solving technical problems, and turning complex requirements into useful digital experiences.",
  location: "Chennai, Tamil Nadu, India",
  email: "adhavan955@gmail.com",
  phone: "+91 73584 17698",
  github: "https://github.com/ADHAVANTSB",
  linkedin: "https://www.linkedin.com/in/adhavan-tsb/",
  stack: [".NET 8", "Angular", "TypeScript", "Azure", "SQL Server", "Microsoft Fabric"],
  focus: ["Full Stack", "Data Engineering", "Cloud & Azure", "Healthcare Systems"],
};

export type Project = {
  slug: string;
  title: string;
  category: "Full Stack" | "Data & AI" | "Frontend";
  categoryLabel: string;
  year: string;
  role: string;
  description: string;
  contribution: string;
  implementation: string;
  architecture: string;
  features: string[];
  technologies: string[];
  accent: string;
  repo?: string;
  demo?: string;
  featured?: boolean;
  privateNote?: string;
};

export const projects: Project[] = [
  {
    slug: "dial-care",
    title: "Dial Care",
    accent: "#7dd8c4",
    category: "Full Stack",
    categoryLabel: "HEALTHCARE PLATFORM",
    year: "2025",
    role: "Software Engineer",
    description:
      "Enterprise patient appointment booking system built with Angular, ASP.NET Core and SQL Server. Handles registration, scheduling and healthcare workflows, with a responsive Angular Material interface, secure JWT access and Azure Functions supporting document handling.",
    contribution:
      "Built reusable, responsive Angular components with Angular Material, Reactive Forms, routing, guards and typed services. Developed ASP.NET Core Web APIs and microservices for patient registration and appointment scheduling, with validation, exception handling and CRUD operations.",
    implementation:
      "Angular talks to ASP.NET Core APIs backed by Entity Framework Core, SQL Server and Azure SQL. JWT authentication and role-based access protect workflows, while Azure Functions and Blob Storage support document handling.",
    architecture:
      "Angular → ASP.NET Core Web APIs and microservices → Entity Framework Core → SQL Server / Azure SQL, with Azure Functions and Blob Storage for supporting workflows.",
    features: [
      "Patient registration workflows",
      "Appointment scheduling",
      "Responsive Angular Material interface",
      "JWT authentication and role-based access",
      "REST APIs and microservices",
      "Azure Functions and Blob Storage",
    ],
    technologies: [
      "Angular",
      "TypeScript",
      "Angular Material",
      "ASP.NET Core",
      "C#",
      "Entity Framework Core",
      "SQL Server",
      "Azure",
      "JWT",
    ],
    featured: true,
    privateNote: "Internal enterprise project — source is not public.",
  },
  {
    slug: "nakshatra",
    title: "Nakshatra",
    accent: "#b9a6ff",
    category: "Full Stack",
    categoryLabel: "EVENT MANAGEMENT",
    year: "2025",
    role: "Independent project",
    description:
      "Angular application for managing an arts event programme across shelter homes, from participant import through events, attendance, scoring, certificates and reports.",
    contribution:
      "Built the Angular application and its documented workflows, including authentication, participant imports, event management, attendance, scoring, certificates, reporting and role-based access.",
    implementation:
      "Angular feature areas use guards, services and typed models. The repository documents Google Sheets integration, an all-homes sync job and Playwright, Vitest and axe accessibility coverage.",
    architecture:
      "Angular client → approved-account authentication → Google Sheets participant imports → event, attendance and scoring modules → certificate and reporting views.",
    features: [
      "Approved Google accounts with eight-hour sessions",
      "Shelter homes import participants from their own Sheets",
      "Events, registration, teams, attendance, scoring and results",
      "Certificate records, reports and role-based settings",
      "Stage presentation view and sync-all-homes job",
      "Playwright, Vitest and axe accessibility coverage",
    ],
    technologies: [
      "Angular 21",
      "TypeScript",
      "Playwright",
      "Vitest",
      "axe-core",
      "Google Sheets",
    ],
    repo: "https://github.com/ADHAVANTSB/nakshatra-app",
    demo: "https://adhavantsb.github.io/nakshatra-app/",
    featured: true,
  },
  {
    slug: "aval",
    title: "Aval Speak & Listen",
    accent: "#ffb88a",
    category: "Frontend",
    categoryLabel: "VOICE ASSISTANT",
    year: "2025",
    role: "Independent project",
    description:
      "A browser-based AI voice assistant built with React and TypeScript, using the Web Speech API for recognition and speech synthesis.",
    contribution:
      "Built the React application, voice interaction flow, task list and timer widget. Speech recognition creates tasks, and completed items persist in local storage.",
    implementation:
      "React components manage task state and persistence, while the browser's SpeechRecognition and SpeechSynthesis APIs handle voice input and spoken responses. Vite provides the build and development environment.",
    architecture:
      "React components → Web Speech API (recognition and synthesis) → task state → localStorage persistence.",
    features: [
      "Speech recognition and speech synthesis",
      "Creates tasks from spoken input",
      "Complete and delete tasks, persisted locally",
      "Timer widget",
      "Responsive single-page interface",
    ],
    technologies: [
      "React 18",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "shadcn/ui",
      "Web Speech API",
    ],
    repo: "https://github.com/ADHAVANTSB/aval-speak-listen-do",
    demo: "https://adhavantsb.github.io/aval-speak-listen-do/",
    featured: true,
  },
  {
    slug: "document-extraction",
    title: "Document Extraction API",
    accent: "#8fc4ff",
    category: "Data & AI",
    categoryLabel: "DOCUMENT AUTOMATION",
    year: "2024",
    role: "GenAI Trainee",
    description:
      "Document extraction API using Python, FastAPI and Azure Form Recognizer to turn uploaded documents into structured JSON.",
    contribution:
      "Built an extraction API with Python and FastAPI, implemented multi-file upload endpoints, connected Azure Form Recognizer, and returned structured JSON responses for downstream use.",
    implementation:
      "FastAPI receives uploaded documents, sends them to Azure Form Recognizer, normalises the recognised fields and returns structured JSON to the caller.",
    architecture:
      "Client → FastAPI upload endpoint → Azure Form Recognizer → normalised structured JSON response.",
    features: [
      "Multi-file upload REST endpoint",
      "Azure Form Recognizer extraction",
      "Structured JSON responses",
      "FastAPI service design",
    ],
    technologies: ["Python", "FastAPI", "Azure Form Recognizer", "REST APIs", "JSON"],
    privateNote: "Built during an early-career GenAI role — source is not public.",
  },
  {
    slug: "adf-fabric",
    title: "ADF to Microsoft Fabric",
    accent: "#78bdf5",
    category: "Data & AI",
    categoryLabel: "DATA PLATFORM",
    year: "2025",
    role: "Software Engineer",
    description:
      "Assessment and migration work for enterprise data pipelines moving from Azure Data Factory to Microsoft Fabric.",
    contribution:
      "Worked through source assessment, pipeline analysis, migration configuration and validation as part of the data engineering effort.",
    implementation:
      "Pipeline sources and dependencies were reviewed, migration configuration was prepared, and migrated flows were checked through validation work. Company-specific pipeline definitions and data remain private.",
    architecture:
      "Azure Data Factory sources → assessment and migration configuration → Microsoft Fabric pipelines → validation.",
    features: [
      "Source and pipeline assessment",
      "Migration configuration",
      "Validation of migrated data flows",
    ],
    technologies: ["Azure Data Factory", "Microsoft Fabric", "Data Pipelines", "SQL"],
    privateNote: "Enterprise data project — pipeline details are confidential.",
  },
  {
    slug: "sympo",
    title: "Sympo / ZeitGeist",
    accent: "#d6e88a",
    category: "Frontend",
    categoryLabel: "EVENT WEBSITE",
    year: "2023",
    role: "Frontend developer",
    description:
      "Symposium website for the CSE department with a live countdown and dedicated event detail pages.",
    contribution:
      "Built the event website, including its countdown and event detail pages.",
    implementation:
      "A static front end presents the symposium schedule and individual event pages, with a countdown built in JavaScript.",
    architecture: "Static event pages → event details and schedule → JavaScript countdown.",
    features: ["Symposium landing page", "Live event countdown", "Individual event detail pages"],
    technologies: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/ADHAVANTSB/sympo",
    demo: "https://adhavantsb.github.io/vit-sympo-cse/",
  },
];

export const techGroups = [
  {
    index: "01",
    kicker: "CLIENT & UI",
    tag: "INTERFACE",
    title: "Client & UI",
    subtitle: "Responsive interfaces with typed, testable front ends.",
    icon: "layout",
    items: [
      "Angular",
      "TypeScript",
      "JavaScript",
      "Angular Material",
      "Reactive Forms",
      "HTML & CSS",
    ],
    points: [
      "Responsive, accessible interfaces",
      "Typed services, guards and routing",
      "Reactive forms and validation",
      "Reusable component systems",
    ],
  },
  {
    index: "02",
    kicker: "SERVER & APIS",
    tag: "BACKEND",
    title: "Server & APIs",
    subtitle: "APIs that carry real workflows, not just CRUD.",
    icon: "server",
    items: [
      "C#",
      ".NET 8",
      "ASP.NET Core",
      "Web API",
      "REST",
      "Entity Framework Core",
      "JWT",
    ],
    points: [
      "REST APIs and microservices",
      "Authentication and role-based access",
      "Validation and exception handling",
      "SQL-backed domain workflows",
    ],
  },
  {
    index: "03",
    kicker: "DATA & STORAGE",
    tag: "DATA",
    title: "Data & Storage",
    subtitle: "Relational foundations with reporting on top.",
    icon: "database",
    items: [
      "SQL Server",
      "Azure SQL",
      "T-SQL",
      "Entity Framework Core",
      "Power BI",
      "Microsoft Fabric",
    ],
    points: [
      "Relational schema and query work",
      "EF Core persistence and migrations",
      "Reporting and semantic models",
      "Fabric pipelines and lakehouse",
    ],
  },
  {
    index: "04",
    kicker: "CLOUD & DELIVERY",
    tag: "CLOUD",
    title: "Cloud & Delivery",
    subtitle: "Services, pipelines and the work around them.",
    icon: "cloud",
    items: [
      "Azure",
      "Azure Functions",
      "Blob Storage",
      "Azure DevOps",
      "Power Automate",
      "Power BI",
    ],
    points: [
      "Serverless document workflows",
      "Cloud storage integration",
      "CI/CD with Azure DevOps",
      "Production support and debugging",
    ],
  },
];

export const experienceCards = [
  {
    kind: "WORK",
    period: "DEC 2024 — PRESENT",
    title: "TechStar Group",
    role: "Full Stack Developer / Data Engineer",
    description:
      "Building full-stack applications and data solutions across .NET, Angular, Azure and Microsoft Fabric.",
    points: [
      "Full-stack features with .NET 8 and Angular",
      "REST APIs, microservices and role-based access",
      "Azure Functions, Blob Storage and SQL Server",
      "Data pipelines, Power BI and Fabric reporting",
    ],
  },
  {
    kind: "SHIPPED",
    period: "2025",
    title: "Dial Care",
    role: "Healthcare booking platform",
    description:
      "Patient registration and appointment scheduling for an enterprise healthcare application.",
    points: [
      "Responsive Angular Material workflows",
      "Secure ASP.NET Core APIs with EF Core",
      "JWT authentication and role-based access",
      "Azure Functions and Blob Storage",
    ],
  },
  {
    kind: "SHIPPED",
    period: "2025",
    title: "Nakshatra",
    role: "Event management platform",
    description:
      "An arts event programme across shelter homes — from participant import to certificates.",
    points: [
      "Angular 21 feature areas and typed models",
      "Google Sheets participant imports",
      "Attendance, scoring and certificate records",
      "Playwright, Vitest and axe coverage",
    ],
  },
  {
    kind: "COMMUNITY",
    period: "VOLUNTEER SINCE 2020",
    title: "Bhumi Chennai",
    role: "Zonal President",
    description:
      "Leading volunteers and running community projects across Chennai alongside full-time work.",
    points: [
      "Ignite Fest: 25+ homes and 900+ participants",
      "Raised ₹30,000 and served 500 people",
      "Volunteer coordination and development",
      "Project leadership and event management",
    ],
  },
];

export const learning = {
  kicker: "LEARNING",
  label: "EDUCATION & CERTIFICATIONS",
  title: "B.E. Computer Science & Engineering",
  subtitle: "Velammal Institute of Technology · Anna University",
  description:
    "Computer science foundations followed by hands-on cloud, data and platform certifications.",
  points: [
    "Graduated 2024 with a CGPA of 8.88",
    "Microsoft Fabric Analytics Engineer Associate",
    "Power Platform Fundamentals (PL-900)",
    "Azure Network Engineer Associate",
  ],
  tags: ["2020 — 2024", "CGPA 8.88", "Chennai"],
};

export const contactLinks = [
  {
    label: "LINKEDIN",
    value: "linkedin.com/in/adhavan-tsb",
    href: "https://www.linkedin.com/in/adhavan-tsb/",
    icon: "linkedin",
  },
  {
    label: "GITHUB",
    value: "github.com/ADHAVANTSB",
    href: "https://github.com/ADHAVANTSB",
    icon: "github",
  },
  {
    label: "EMAIL",
    value: "adhavan955@gmail.com",
    href: "mailto:adhavan955@gmail.com",
    icon: "mail",
  },
  {
    label: "PHONE",
    value: "+91 73584 17698",
    href: "tel:+917358417698",
    icon: "phone",
  },
];

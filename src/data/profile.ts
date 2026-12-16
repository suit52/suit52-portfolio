export const profile = {
  name: "Rahul Kumar Sinha",
  shortName: "Rahul Kumar Sinha",
  role: "Backend Engineer",
  location: "Gurgaon, India",
  tagline: "Distributed systems · Ex-Zomato · SDE @ Tanla",
  bio: [
    "I build high-performance backend ecosystems with Go, Java, and service-oriented architectures. I design REST and gRPC APIs, optimize data layers, and ship features that scale to millions of users.",
    "Beyond production code, I write about backend engineering on Medium and contribute to open source. I care about observability, resilient microservices, and clean delivery pipelines.",
  ],
  stats: {
    experienceYears: "5+",
    projects: "10+",
    cloud: "AWS & Cloud Native",
    availability: "OPEN",
  },
  links: {
    github: "https://github.com/suit52",
    linkedin: "https://www.linkedin.com/in/rahul-sinha-3b6a75153/",
    medium: "https://medium.com/@cshelper",
    email: "mailto:rahulsinha4698@gmail.com",
  },
};

export const skillGroups = [
  {
    id: "01",
    title: "Backend Engineering",
    skills: [
      { name: "Go / Golang", level: 90 },
      { name: "Java / Spring", level: 85 },
      { name: "REST & gRPC APIs", level: 90 },
      { name: "Microservices", level: 88 },
      { name: "System Design", level: 82 },
    ],
  },
  {
    id: "02",
    title: "Database & Storage",
    skills: [
      { name: "PostgreSQL / MySQL", level: 85 },
      { name: "Redis / Caching", level: 82 },
      { name: "Data Modeling", level: 84 },
      { name: "Query Optimization", level: 80 },
      { name: "Search & Indexing", level: 75 },
    ],
  },
  {
    id: "03",
    title: "DevOps & Cloud",
    skills: [
      { name: "Docker / K8s", level: 78 },
      { name: "AWS (EC2, S3, RDS)", level: 76 },
      { name: "CI/CD Pipelines", level: 80 },
      { name: "Linux / Shell", level: 82 },
      { name: "Monitoring & Logs", level: 78 },
    ],
  },
  {
    id: "04",
    title: "Architecture & Core",
    skills: [
      { name: "Distributed Systems", level: 85 },
      { name: "Data Structures & Algo", level: 84 },
      { name: "Message Queues", level: 76 },
      { name: "Performance Tuning", level: 82 },
      { name: "Git / Code Review", level: 90 },
    ],
  },
];

export const techMarquee = [
  "Go",
  "Java",
  "gRPC",
  "Docker",
  "Kubernetes",
  "AWS",
  "Linux",
  "PostgreSQL",
  "Redis",
  "Git",
  "Kafka",
  "Nginx",
];

export const projects = [
  {
    id: "zomato-ugc",
    date: "2020 — 2022",
    category: "Production · Food Tech",
    title: "Zomato Photos & UGC Platform",
    tech: ["Java", "Microservices", "gRPC", "High Traffic"],
    summary:
      "Backend services for photo uploads, moderation, metadata, and content delivery at Zomato. Migrated critical paths from REST to gRPC, cutting latency by ~40%.",
    href: "https://www.linkedin.com/in/rahul-sinha-3b6a75153/",
  },
  {
    id: "self-project",
    date: "Ongoing",
    category: "Personal · Go",
    title: "self-project",
    tech: ["Go", "Backend", "Experiments"],
    summary:
      "Personal playground for backend experiments, API design, and tooling in Go.",
    href: "https://github.com/suit52/self-project",
  },
  {
    id: "medium",
    date: "Writing",
    category: "Technical Blog",
    title: "@cshelper on Medium",
    tech: ["Backend", "System Design", "Essays"],
    summary:
      "Articles on scalable systems, backend patterns, and lessons learned from production engineering.",
    href: "https://medium.com/@cshelper",
  },
];

export const timeline = [
  { year: "2020", label: "Genesis", detail: "Joined Zomato as backend engineer — photos & UGC." },
  { year: "2022", label: "Scale", detail: "gRPC migrations, microservices, high-traffic APIs." },
  { year: "2024", label: "Tanla", detail: "SDE at Tanla Platforms — distributed systems." },
  { year: "2025+", label: "Publish", detail: "Writing on Medium & open-source contributions." },
];
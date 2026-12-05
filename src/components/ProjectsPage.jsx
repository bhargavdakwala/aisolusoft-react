import { ArrowLeft, ArrowUpRight, ShieldCheck, FileText, Workflow, BriefcaseBusiness, Database, Code2 } from "lucide-react";

const projects = [
  {
    number: "01",
    name: "AI Paste Guard",
    category: "AI Security · Windows",
    status: "Engineering project",
    description:
      "A Windows-based AI paste protection concept designed to inspect clipboard content before it is pasted into AI tools. The architecture uses local inference with ONNX and supports centrally managed agents.",
    highlights: ["Clipboard inspection workflow", "Local ONNX model", "Windows agent deployment", "Central administration and kill switch"],
    stack: "Python · ONNX · Windows · AI security",
    icon: ShieldCheck,
  },
  {
    number: "02",
    name: "AI Kill Switch",
    category: "Focus & Productivity",
    status: "Product concept",
    description:
      "A local Windows productivity tool that detects selected AI applications and browser tabs and closes matching distractions while focus mode is active.",
    highlights: ["Windows desktop application", "AI application detection", "Browser tab detection", "Local focus mode"],
    stack: "Windows · Desktop engineering · Application monitoring",
    icon: ShieldCheck,
  },
  {
    number: "03",
    name: "Operiva AI",
    category: "Business AI · Document Intelligence",
    status: "Local MVP",
    description:
      "An AI business document and support assistant for analysing business files and turning unstructured information into useful support insights.",
    highlights: ["PDF, Markdown, TXT and Excel inputs", "AI-assisted support analysis", "React interface", "API-based document workflow"],
    stack: "React · Python · OpenAI · .NET",
    icon: FileText,
  },
  {
    number: "04",
    name: "JIRA Asset Management",
    category: "Enterprise Software",
    status: "Desktop application",
    description:
      "A Windows desktop workflow for capturing asset and commissioning protocols, storing complete records locally and preparing data for JIRA integration.",
    highlights: ["WPF wizard-style interface", "SQLite persistence", "Offline data capture", "JIRA import workflow"],
    stack: "C# · WPF · .NET · SQLite · JIRA",
    icon: Database,
  },
  {
    number: "05",
    name: "OpsBridge",
    category: "Connected Operations",
    status: "Product concept",
    description:
      "An edge operations platform concept for connected field devices, combining connectivity awareness, GPS, offline-first data, application health and software updates.",
    highlights: ["Offline-first operation", "Connectivity and GPS monitoring", "Local data synchronisation", "Application health and updates"],
    stack: ".NET · REST APIs · GPS · Offline synchronisation",
    icon: Workflow,
  },
  {
    number: "06",
    name: "Enterprise Automotive Solutions",
    category: "Automotive · Digital Platforms",
    status: "Professional delivery",
    description:
      "Enterprise software and integration work across automotive applications, including access-management workflows, connected systems and modernisation initiatives.",
    highlights: ["Enterprise application architecture", "REST APIs and microservices", "Offline-first synchronisation", "AI-enabled process automation"],
    stack: ".NET · Azure · REST APIs · Microservices · DevOps",
    icon: BriefcaseBusiness,
  },
  {
    number: "07",
    name: "AISoluSoft AI SDK",
    category: "Developer Tools · AI",
    status: "Planned SDK",
    description:
      "A reusable Python SDK concept for document analysis, designed around a clean DocumentAnalyzer API and provider abstraction.",
    highlights: ["Document analysis API", "PDF, TXT, Markdown and Excel", "Structured output and entity extraction", "Provider abstraction"],
    stack: "Python · OpenAI · SDK engineering · CI",
    icon: Code2,
  },
];

export default function ProjectsPage({ onBack }) {
  return (
    <main className="portfolio-page">
      <section className="portfolio-hero">
        <div className="portfolio-container">
          <button className="portfolio-back" onClick={onBack}>
            <ArrowLeft size={16} /> Back to home
          </button>
          <span className="portfolio-eyebrow">SELECTED WORK & EXPERIMENTS</span>
          <h1>Projects built to solve <span>real problems.</span></h1>
          <p>
            A collection of AI, enterprise software, desktop engineering and
            connected-operations projects by Bhargav Dakwala.
          </p>
          <div className="portfolio-hero-meta">
            <span>AI & Automation</span><span>.NET & Cloud</span><span>Windows Applications</span><span>Enterprise Architecture</span>
          </div>
        </div>
      </section>

      <section className="portfolio-projects">
        <div className="portfolio-container">
          <div className="portfolio-section-heading">
            <span className="portfolio-eyebrow">PROJECT PORTFOLIO</span>
            <h2>Selected projects</h2>
            <p>Product concepts, prototypes and professional engineering work are labelled separately.</p>
          </div>
          <div className="portfolio-project-grid">
            {projects.map((project) => {
              const Icon = project.icon;
              return (
                <article className="portfolio-project-card" key={project.name}>
                  <div className="portfolio-project-top">
                    <span className="portfolio-project-number">{project.number}</span>
                    <span className="portfolio-project-status">{project.status}</span>
                  </div>
                  <div className="portfolio-project-icon"><Icon size={22} /></div>
                  <span className="portfolio-project-category">{project.category}</span>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <ul>
                    {project.highlights.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <div className="portfolio-project-stack">{project.stack}</div>
                </article>
              );
            })}
          </div>
          <div className="portfolio-note">
            Project descriptions are intentionally high-level. Confidential client,
            employer and system details are not included.
          </div>
        </div>
      </section>
      <section className="portfolio-cta">
        <div className="portfolio-container">
          <div><span className="portfolio-eyebrow">HAVE A CHALLENGE?</span><h2>Let's build something useful.</h2></div>
          <a href="mailto:info@aisolusoft.com">Discuss a project <ArrowUpRight size={17} /></a>
        </div>
      </section>
    </main>
  );
}

import { ArrowLeft, Award, Cloud, Cpu, Layers3, TrendingUp, Workflow } from "lucide-react";

const achievements = [
  {
    icon: TrendingUp,
    metric: "18+ years",
    title: "Software & IT experience",
    description: "Professional experience spanning software engineering, enterprise application development and solution architecture.",
  },
  {
    icon: Layers3,
    metric: "22+",
    title: "Automotive applications",
    description: "Architecture and engineering contributions across a portfolio of automotive applications and enterprise workflows.",
  },
  {
    icon: Workflow,
    metric: "20%+",
    title: "Automation impact",
    description: "AI-enabled automation initiatives targeting and achieving effort reduction of more than 20% in applicable workflows.",
  },
  {
    icon: Award,
    metric: "Azure",
    title: "Solutions Architect Expert",
    description: "Microsoft Azure Solutions Architect Expert certification.",
  },
  {
    icon: Award,
    metric: "CSM",
    title: "Certified ScrumMaster",
    description: "Certified ScrumMaster credential, combining technical delivery with agile collaboration.",
  },
  {
    icon: Cpu,
    metric: "AI + .NET",
    title: "Modern solution architecture",
    description: "Bringing AI capabilities into established .NET platforms, APIs, microservices and enterprise workflows.",
  },
];

const capabilities = [
  [Cloud, "Cloud & platform architecture", "Microsoft Azure, deployment architecture, integration and operational reliability."],
  [Cpu, "AI engineering & automation", "GenAI integration, document intelligence, workflow automation and local inference concepts."],
  [Layers3, "Enterprise software", ".NET, C#, REST APIs, microservices, distributed systems and application modernisation."],
  [Workflow, "Connected & offline-first systems", "Device connectivity, GPS-aware workflows, local persistence and synchronisation strategies."],
];

export default function AchievementsPage({ onBack }) {
  return (
    <main className="portfolio-page">
      <section className="portfolio-hero achievements-hero">
        <div className="portfolio-container">
          <button className="portfolio-back" onClick={onBack}>
            <ArrowLeft size={16} /> Back to home
          </button>
          <span className="portfolio-eyebrow">PROFESSIONAL PROFILE</span>
          <h1>Bhargav <span>Dakwala.</span></h1>
          <p>
            Solution Architect focused on AI transformation, enterprise software,
            cloud architecture and practical engineering outcomes.
          </p>
          <div className="portfolio-hero-meta">
            <span>18+ Years in IT</span><span>Azure Solutions Architect Expert</span><span>Certified ScrumMaster</span>
          </div>
        </div>
      </section>

      <section className="portfolio-projects">
        <div className="portfolio-container">
          <div className="portfolio-section-heading">
            <span className="portfolio-eyebrow">CAREER HIGHLIGHTS</span>
            <h2>Professional achievements</h2>
            <p>Selected experience, outcomes and credentials.</p>
          </div>
          <div className="achievement-grid">
            {achievements.map((item) => {
              const Icon = item.icon;
              return (
                <article className="achievement-card" key={item.title}>
                  <div className="portfolio-project-icon"><Icon size={22} /></div>
                  <strong className="achievement-metric">{item.metric}</strong>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="capabilities-section">
        <div className="portfolio-container">
          <div className="portfolio-section-heading">
            <span className="portfolio-eyebrow">TECHNICAL STRENGTHS</span>
            <h2>Architecture across the stack</h2>
          </div>
          <div className="capability-grid">
            {capabilities.map(([Icon, title, description]) => (
              <article className="capability-card" key={title}>
                <Icon size={21} />
                <div><h3>{title}</h3><p>{description}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="portfolio-cta">
        <div className="portfolio-container">
          <div><span className="portfolio-eyebrow">LET'S CONNECT</span><h2>Turning complex ideas into practical solutions.</h2></div>
          <a href="mailto:info@aisolusoft.com">Get in touch <TrendingUp size={17} /></a>
        </div>
      </section>
    </main>
  );
}

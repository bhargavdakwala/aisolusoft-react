import "./AboutMePage.css";
import {
  ArrowDown, ArrowRight, Award, BriefcaseBusiness, CheckCircle2,
  Cloud, Code2, ExternalLink, Globe2, Mail,
  MapPin, Phone, ShieldCheck, Sparkles, Workflow
} from "lucide-react";

import bhargavPhoto from "../assets/bhargav-profile.jpg";
const experience = [
  {
    period: "April 2025 — Present",
    role: "Senior Solution Architect",
    company: "Bachner Group · BMW AG projects",
    summary: "Technical leadership and engineering for enterprise automotive solutions, including bus terminal operations and employee access management.",
    details: [
      "Lead end-to-end development and solution design using C#, .NET, WCF and SQLite.",
      "Develop GPS-related vehicle workflows and integrations, alongside employee card-reader and access-control capabilities.",
      "Design reliable data flows between vehicle locations, employee credentials and backend services.",
      "Work with cross-functional teams to meet enterprise performance, security and reliability expectations."
    ],
    stack: ["C#", ".NET", "WCF", "SQLite", "GPS integration", "Automotive"]
  },
  {
    period: "March 2023 — March 2025",
    role: "Technical Head",
    company: "Charge at Friends GmbH",
    summary: "Led development of an EV charging portal for charge point operators and customers.",
    details: [
      "Built an online EV charging portal with booking and payment gateway functionality using .NET Core 7, MVC, React and microservices.",
      "Enabled CPO registration, station listings and configurable electricity tariff plans.",
      "Used Azure Table Storage and SQL Server for data management and secure storage.",
      "Contributed across analysis, solution design, development, implementation and code reviews."
    ],
    stack: [".NET Core 7", "React", "Microservices", "Azure", "SQL Server"]
  },
  {
    period: "August 2022 — February 2023",
    role: "Development Engineer",
    company: "Bertrandt Group",
    summary: "Worked on the Mercedes-Benz Operations System (MB.OS) portal and cloud delivery workflows.",
    details: [
      "Maintained the MB.OS portal and supported accurate, timely upload of operational outputs.",
      "Automated deployment workflows using Jenkins pipelines and used Terraform for infrastructure provisioning.",
      "Worked with cloud-based security policies, virtual machines and on-premise/cloud architectures."
    ],
    stack: ["MB.OS", "Jenkins", "Terraform", "Cloud", "CI/CD"]
  },
  {
    period: "October 2019 — July 2022",
    role: "Project Manager",
    company: "Advantmed LLP",
    summary: "Managed technical projects, including migration and modernisation of existing products towards microservices architecture.",
    details: [
      "Led project delivery and coordinated technical work across product development activities.",
      "Worked with ASP.NET, Azure, VB.NET, C#, MVC, Web API, SOAP services, React and SQL Server.",
      "Supported system analysis, implementation and delivery quality."
    ],
    stack: ["ASP.NET", "Azure", "C#", "React", "SQL Server", "MongoDB"]
  },
  {
    period: "October 2007 — September 2019",
    role: "Junior Developer → Project Lead",
    company: "Etech Global Services",
    summary: "Progressed from software development into project leadership over a twelve-year period.",
    details: [
      "Contributed to system analysis, design, development, testing and implementation.",
      "Built business logic using C#/.NET Framework assemblies and developed interactive web interfaces.",
      "Worked directly with clients and business teams to support scalability, consistency and application quality."
    ],
    stack: ["C#", ".NET Framework", "AJAX", "CSS", "SQL", "Client delivery"]
  }
];

const skillGroups = [
  { title: "Programming & frameworks", icon: Code2, skills: ["C#", ".NET Core", "ASP.NET", "ReactJS", "WCF", "WinForms", "Entity Framework", "Windows Services", "JavaScript"] },
  { title: "Cloud & DevOps", icon: Cloud, skills: ["Microsoft Azure", "Azure Functions", "Blob Storage", "Azure DevOps", "AWS", "Docker", "Kubernetes", "Jenkins", "Terraform", "CI/CD", "YAML"] },
  { title: "Data & integration", icon: Workflow, skills: ["MS SQL Server", "MongoDB", "SQLite", "Elasticsearch", "ADO.NET", "T-SQL", "REST API", "SOAP", "JSON", "XML"] },
  { title: "AI & intelligent automation", icon: Sparkles, skills: ["Tesseract OCR", "OCR pre/post-processing", "Text extraction", "NLP", "Document workflows", "AI integration"] },
  { title: "Automotive & engineering", icon: ShieldCheck, skills: ["CANoe", "HIL", "SIL", "Diagnostics", "Vehicle GPS integration", "Connected systems"] },
  { title: "Delivery & collaboration", icon: BriefcaseBusiness, skills: ["Agile", "Scrum", "JIRA", "Confluence", "Sprint planning", "User stories", "Git", "GitHub", "Bitbucket", "Postman", "Swagger", "Visual Studio"] }
];

const projects = [
  { name: "BMW AG — Bus Terminal & Employee Access Management", kind: "Automotive enterprise systems", description: "Enterprise workflows for vehicle operations, GPS-related data and employee access management.", tags: ["C#", ".NET", "WCF", "SQLite"] },
  { name: "Charge at Friends — EV Charging Portal", kind: "EV charging platform", description: "A digital platform for CPO onboarding, charging-station listings, tariff management, booking and payment workflows.", tags: [".NET Core", "React", "Azure", "Microservices"], href: "https://cpo.chargeatfriends.com/" },
  { name: "Mercedes-Benz Operations System (MB.OS)", kind: "Automotive software", description: "Portal maintenance and automated delivery workflows for an automotive operations platform.", tags: ["Jenkins", "Terraform", "Cloud"] }
];

const referenceProjects = [
  ["iSolutions Technology", "http://www.isolutionstechnology.com.au/"],
  ["I-ST", "http://www.i-st.com.au"],
  ["AHSCA WA", "http://www.ahscawa.com.au/"],
  ["Avon Legal", "http://www.avonlegal.com.au/"],
  ["Danny's Pools", "http://www.dannyspools.com.au/"],
  ["Mainswest", "http://www.mainswest.com.au/"],
  ["MTM Physio", "http://www.mtmphysio.com.au/"],
  ["Pacific Forest Alliance", "http://www.pacificforestalliance.org"],
  ["On The Spot Detailing", "http://www.onthespotdetailing.com.au"],
  ["PJ Wright & Associates", "http://www.pjwrightandassociates.com.au/"],
  ["Paul Bradley Jeweller", "http://www.paulbradlyjeweller.com.au"],
  ["Taylor Made TC", "http://www.taylormadetc.com/"],
  ["TC Classics", "http://www.tcclassics.com.au/"],
  ["Welltrain", "http://www.welltrain.com.au/"],
  ["Mundaring Weir Hotel", "http://www.mundaringweirhotel.com.au"],
  ["Aussie Offroad Equipment", "http://www.aussieoffroadequipment.com.au/"],
  ["Ulbrich Direct", "http://www.ulbrichdirect.com"],
  ["IAAI", "https://www.iaai.com"],
  ["Glory Gang", "http://glorygang.org/"],
  ["AGSSM", "http://www.agssm.org"]
];

export default function AboutMePage({ onBack }) {
  return (
    <main className="bd-about">
      <section className="bd-hero" id="bd-top">
        <div className="bd-shell">
          <div className="bd-hero-top">
            <button className="bd-back" onClick={onBack}>← Back to AISoluSoft</button>
            <span className="bd-location"><MapPin size={15}/> Munich, Germany</span>
          </div>
          <div className="bd-hero-grid">
            <div className="bd-hero-copy">
              <span className="bd-kicker"><i/> ABOUT ME / PROFESSIONAL PROFILE</span>
              <h1>Bhargav <span>Dakwala</span></h1>
              <h2>Senior Solution Architect <b>·</b> AI & Cloud Transformation <b>·</b> .NET & Azure <b>·</b>Enterprise Architecture <b>·</b>GenAI</h2>
              <p className="bd-intro">I build and lead software solutions that turn complex business needs into dependable digital products. With 18+ years across enterprise software, automotive, cloud platforms and project delivery, I bring hands-on engineering together with architecture and team leadership.</p>
              <div className="bd-hero-actions">
                <a className="bd-btn bd-btn-primary" href="mailto:bdakwala@gmail.com"><Mail size={17}/> Contact me</a>
                <a className="bd-btn bd-btn-quiet" href="#bd-experience">Explore my experience <ArrowDown size={16}/></a>
              </div>
              <div className="bd-socials">
                <a href="https://www.linkedin.com/in/bhargavdakwala" target="_blank" rel="noreferrer">LinkedIn</a>
                <a href="https://github.com/bhargavdakwala" target="_blank" rel="noreferrer"><Code2  size={16}/> GitHub <ExternalLink size={12}/></a>
                <a href="mailto:bdakwala@gmail.com"><Mail size={16}/> Email</a>
              </div>
            </div>
            <aside className="bd-hero-card">
              {/* <div className="bd-monogram">BD<span>.</span></div> */}
<div className="bd-profile-photo">
  <img
    src={bhargavPhoto}
    alt="Bhargav Dakwala"
  />
</div>
              <div className="bd-card-rule"/>
              <p className="bd-card-label">MY PROFESSIONAL FOCUS</p>
              <h3>Architecture.<br/>Engineering.<br/><em>Delivery.</em></h3>
              <p className="bd-card-note">From the first technical decision to production delivery — creating software that works in the real world.</p>
              <div className="bd-card-bottom"><span>18+ YEARS</span><span>SOFTWARE & IT</span></div>
            </aside>
          </div>
          <div className="bd-stats">
            <div><strong>18+</strong><span>Years of experience</span></div>
            <div><strong>22+</strong><span>Automotive applications</span></div>
            <div><strong>20%+</strong><span>AI automation effort reduction</span></div>
            <div><strong>25</strong><span>Professional certifications</span></div>
          </div>
        </div>
      </section>

      <nav className="bd-section-nav"><div className="bd-shell">
        <a href="#bd-profile">Profile</a><a href="#bd-experience">Experience</a><a href="#bd-skills">Skills</a><a href="#bd-projects">Projects</a><a href="#bd-credentials">Credentials</a><a href="#bd-contact">Contact</a>
      </div></nav>

      <section className="bd-section bd-profile" id="bd-profile"><div className="bd-shell bd-two-col">
        <div><span className="bd-kicker">01 / PROFILE</span><h2>Technology leadership grounded in hands-on engineering.</h2></div>
        <div className="bd-body-copy"><p>I am a detail-oriented technology professional with experience spanning software development, technical project management and solution delivery. My work has covered monolithic and microservices architectures, Microsoft technologies, ReactJS, CI/CD, Azure, AWS, API integration, OCR and NLP.</p><p>I enjoy connecting business goals with sound engineering: clarifying requirements, shaping a maintainable design, guiding implementation and helping teams deliver reliable software. My experience ranges from long-running enterprise applications to cloud platforms and automotive systems.</p><p>My current interests include practical AI adoption, intelligent document processing, workflow automation and modernising established software platforms without adding unnecessary complexity.</p></div>
      </div></section>

      <section className="bd-section bd-experience" id="bd-experience"><div className="bd-shell">
        <div className="bd-heading"><span className="bd-kicker">02 / CAREER JOURNEY</span><h2>Professional experience</h2><p>A career progression from software development to technical leadership and enterprise engineering.</p></div>
        <div className="bd-timeline">{experience.map((job, i) => <article className="bd-job" key={job.company}><div className="bd-job-index">{String(i+1).padStart(2,"0")}</div><div className="bd-job-content"><div className="bd-job-meta"><span>{job.period}</span><span className="bd-job-dot"/> <span>{job.company}</span></div><h3>{job.role}</h3><p className="bd-job-summary">{job.summary}</p><ul>{job.details.map(d => <li key={d}>{d}</li>)}</ul><div className="bd-chips">{job.stack.map(s => <span key={s}>{s}</span>)}</div></div></article>)}</div>
      </div></section>

      <section className="bd-section bd-skills" id="bd-skills"><div className="bd-shell">
        <div className="bd-heading"><span className="bd-kicker">03 / TOOLKIT</span><h2>Skills & technologies</h2><p>A broad technical toolkit across software engineering, cloud, integration and delivery.</p></div>
        <div className="bd-skill-grid">{skillGroups.map(group => {const Icon=group.icon; return <article className="bd-skill-card" key={group.title}><div className="bd-skill-title"><span><Icon size={19}/></span><h3>{group.title}</h3></div><div className="bd-chips">{group.skills.map(s=><span key={s}>{s}</span>)}</div></article>})}</div>
      </div></section>

      <section className="bd-section bd-projects" id="bd-projects"><div className="bd-shell">
        <div className="bd-heading"><span className="bd-kicker">04 / SELECTED WORK</span><h2>Projects & delivery highlights</h2><p>Examples of platforms and enterprise systems from my professional experience.</p></div>
        <div className="bd-project-grid">{projects.map((p,i)=><article className="bd-project-card" key={p.name}><span className="bd-project-number">0{i+1}</span><span className="bd-project-kind">{p.kind}</span><h3>{p.name}</h3><p>{p.description}</p><div className="bd-chips">{p.tags.map(t=><span key={t}>{t}</span>)}</div>{p.href&&<a href={p.href} target="_blank" rel="noreferrer">Visit project <ArrowRight size={15}/></a>}</article>)}</div>
        <details className="bd-reference-details" open><summary>Additional reference websites from earlier project work <span>View links</span></summary><div className="bd-reference-grid">{referenceProjects.map(([name,url])=><a key={url} href={url} target="_blank" rel="noreferrer">{name}<ExternalLink size={13}/></a>)}</div></details>
      </div></section>

      <section className="bd-section bd-credentials" id="bd-credentials"><div className="bd-shell bd-credentials-grid">
        <div><span className="bd-kicker">05 / CREDENTIALS</span><h2>Certifications & education</h2><p className="bd-muted">Professional learning built on a foundation in information technology.</p>
          <article className="bd-credential-card"><span className="bd-credential-icon"><Award size={22}/></span><div><h3>Microsoft Certified: Azure Solutions Architect Expert</h3><p>Design and implementation of secure, scalable cloud and hybrid solutions on Microsoft Azure.</p><span className="bd-credential-link">Microsoft certification</span></div></article>
          <article className="bd-credential-card"><span className="bd-credential-icon"><CheckCircle2 size={22}/></span><div><h3>Certified ScrumMaster (CSM)</h3><p>Agile team collaboration, facilitation and structured delivery.</p></div></article>
          <article className="bd-credential-card"><span className="bd-credential-icon"><Globe2 size={22}/></span><div><h3>B.E. — Information & Technology</h3><p>CIC-Changa, Gujarat University · 2004–2007</p></div></article>
        </div>
        <div className="bd-side-info"><span className="bd-kicker">LANGUAGES</span><h3>Working across teams and cultures.</h3><div className="bd-language"><span>English</span><strong>C2</strong><i><b style={{width:"100%"}}/></i></div><div className="bd-language"><span>German</span><strong>B1</strong><i><b style={{width:"55%"}}/></i></div><div className="bd-language"><span>Hindi</span><strong>C2</strong><i><b style={{width:"100%"}}/></i></div><div className="bd-extra-awards"><span className="bd-kicker">ADDITIONAL CONTRIBUTIONS</span><p><strong>Guest Speaker — EV Technology Seminar, Munich</strong><br/>Presentation on electric vehicle architecture and sustainability trends.</p><p><strong>Community Service Leader — Lions Club</strong><br/>Secretary, Lions Club Ahmedabad, District 3232 B2, Region 3; community initiatives in environment, education and development.</p><p><strong>Agile facilitator</strong><br/>Supporting team collaboration and continuous improvement through Scrum practices.</p></div>
        </div>
      </div></section>

      <section className="bd-contact" id="bd-contact"><div className="bd-shell bd-contact-inner"><div><span className="bd-kicker">06 / CONTACT</span><h2>Let's discuss what<br/><em>we can build next.</em></h2><p>For software engineering, technical leadership, architecture or AI opportunities, feel free to get in touch.</p></div><div className="bd-contact-card"><a href="mailto:bdakwala@gmail.com"><Mail size={18}/><span><small>EMAIL</small>bdakwala@gmail.com</span><ArrowRight size={17}/></a><a href="tel:+4917646507773"><Phone size={18}/><span><small>PHONE</small>+49 176 4650 7773</span><ArrowRight size={17}/></a><a href="https://www.linkedin.com/in/bhargavdakwala" target="_blank" rel="noreferrer"><span><small>LINKEDIN</small>linkedin.com/in/bhargavdakwala</span><ExternalLink size={16}/></a><a href="https://github.com/bhargavdakwala" target="_blank" rel="noreferrer"><Code2  size={18}/><span><small>GITHUB</small>github.com/bhargavdakwala</span><ExternalLink size={16}/></a><div className="bd-contact-location"><MapPin size={18}/> Munich, Germany</div></div></div></section>
      <footer className="bd-footer"><div className="bd-shell"><span>© {new Date().getFullYear()} Bhargav Dakwala</span><span>Built with curiosity. Delivered with purpose.</span><a href="#bd-top">Back to top ↑</a></div></footer>
    </main>
  );
}

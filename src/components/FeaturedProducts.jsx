import { useEffect, useRef, useState } from "react";

import {
  ArrowRight,
  Bot,
  CheckCircle,
  Code2,
  Cpu,
  Network,
  Sparkles,
  Zap,
  Shield,
  Radio,
  CloudCog,
} from "lucide-react";

const featuredProducts = [
  
    {
    id: "ops-bridge",
    number: "01",
    label: "Connected Operations",
    title: "OpsBridge",
    subtitle: "Reliable software for connected devices.",
    description:
      "A resilient edge operations platform designed for connected field devices, combining connectivity awareness, GPS, offline-first data, application health and automated software updates.",
    features: [
      "Offline-first edge application",
      "Connectivity & GPS monitoring",
      "Local data synchronization",
      "Automated software updates",
    ],
    icon: Radio,
    type: "ops-bridge",
  },
  {
    id: "kill-switch",
    number: "02",
    label: "Windows Productivity",
    title: "AI Kill Switch",
    subtitle: "Take control of your focus.",
    description:
      "A local Windows productivity tool that detects selected AI applications and browser tabs and closes matching distractions while focus mode is active.",
    features: [
      "Windows desktop application",
      "AI application detection",
      "Browser tab detection",
      "Local focus mode",
    ],
    icon: Shield,
    type: "kill-switch",
  },

  {
    id: "ai-recruiter",
    number: "03",
    label: "AI Recruitment",
    title: "AI Recruiter",
    subtitle: "Find the right people faster.",
    description:
      "An AI-powered recruitment platform designed to help teams analyse candidate profiles, compare requirements and simplify the hiring workflow.",
    features: [
      "Candidate profile analysis",
      "Job requirement matching",
      "AI-assisted screening",
      "Recruitment workflow",
    ],
    icon: Bot,
    type: "recruiter",
  },

  {
    id: "energy-dashboard",
    number: "04",
    label: "Energy Intelligence",
    title: "Personal Energy Dashboard",
    subtitle: "Understand where your energy goes.",
    description:
      "A personal energy dashboard for visualising consumption, identifying patterns and making everyday energy usage easier to understand.",
    features: [
      "Energy consumption tracking",
      "Usage visualisation",
      "Trend analysis",
      "Personal insights",
    ],
    icon: Zap,
    type: "energy",
  },

  {
    id: "ai-tools",
    number: "05",
    label: "AI Software",
    title: "AI Tools",
    subtitle: "Small tools. Real problems.",
    description:
      "A growing collection of practical AI utilities for developers, businesses and technical teams.",
    features: [
      "Document analysis",
      "Developer utilities",
      "Support automation",
      "Business AI workflows",
    ],
    icon: Cpu,
    type: "tools",
  },


  {
    id: "ai-paste-guard",
    number: "06",
    label: "AI Security",
    title: "AI Paste Guard",
    subtitle: "Protect sensitive data before it reaches AI tools.",
    description:
      "A Windows-based AI security project designed to inspect clipboard content before it is pasted into AI applications, using local ONNX inference and centrally managed agents.",
    features: [
      "Clipboard inspection workflow",
      "Local ONNX model inference",
      "Windows agent deployment",
      "Central administration and kill switch",
    ],
    icon: Shield,
    type: "paste-guard",
  },

  // Example placeholder — delete or replace when the next
  // product is ready. Shows how a fifth entry slots in cleanly.
  // {
  //   id: "next-product",
  //   number: "05",
  //   label: "Coming Soon",
  //   title: "Your Next Product",
  //   subtitle: "One line describing the value.",
  //   description: "A short paragraph describing what it does.",
  //   features: ["Feature one", "Feature two", "Feature three"],
  //   icon: Sparkles,
  //   type: "tools",
  // },
];

function KillSwitchPreview({ title = "AI Kill Switch" }) {
  const apps = [
    "ChatGPT",
    "Claude",
    "Gemini",
    "Copilot",
    "Perplexity",
  ];

  return (
    <div className="product-screen">

      <div className="screen-header">

        <div className="screen-dots">
          <span />
          <span />
          <span />
        </div>

        <strong>{title}</strong>

        <div className="screen-active">
          <i />
          ACTIVE
        </div>

      </div>

      <div className="screen-body">

        <div className="switch-card">

          <div>
            <small>FOCUS MODE</small>
            <strong>ON</strong>
          </div>

          <div className="big-toggle">
            <span />
          </div>

        </div>

        <div className="screen-caption">
          BLOCKED APPLICATIONS
        </div>

        {apps.map((app) => (
          <div className="app-row" key={app}>
            <span>{app}</span>
            <small>BLOCKED</small>
          </div>
        ))}

        <div className="console">

          <div>
            <span>12:42:08</span>
            Closed tab: ChatGPT
          </div>

          <div>
            <span>12:42:10</span>
            Closed tab: Claude
          </div>

          <div>
            <span>12:42:12</span>
            Focus mode active
          </div>

        </div>

      </div>

    </div>
  );
}

function RecruiterPreview() {
  return (
    <div className="product-screen">

      <div className="screen-header">

        <div className="screen-dots">
          <span />
          <span />
          <span />
        </div>

        <strong>AI Recruiter</strong>

        <div className="screen-active">
          <i />
          AI ACTIVE
        </div>

      </div>

      <div className="screen-body">

        <div className="candidate-score">

          <div>
            <small>MATCH SCORE</small>
            <strong>94%</strong>
          </div>

          <div className="score-ring">
            94
          </div>

        </div>

        <div className="screen-caption">
          CANDIDATE ANALYSIS
        </div>

        <div className="candidate-row">
          <span>Technical Skills</span>
          <strong>98%</strong>
        </div>

        <div className="candidate-row">
          <span>Experience</span>
          <strong>92%</strong>
        </div>

        <div className="candidate-row">
          <span>Role Fit</span>
          <strong>95%</strong>
        </div>

        <div className="ai-insight">

          <Sparkles size={17} />

          <div>

            <strong>AI Insight</strong>

            <p>
              Strong match for the selected role
              based on skills and experience.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}
function EnergyPreview() {
  return (
    <div className="product-screen">

      <div className="screen-header">

        <div className="screen-dots">
          <span />
          <span />
          <span />
        </div>

        <strong>Personal Energy</strong>

        <div className="screen-active">
          <i />
          LIVE
        </div>

      </div>

      <div className="screen-body">

        <div className="energy-summary">

          <small>TODAY'S CONSUMPTION</small>

          <strong>
            11.8 kWh
          </strong>

          <span>
            −8.4% vs yesterday
          </span>

        </div>

        <div className="energy-bars">

          <span style={{ height: "35%" }} />
          <span style={{ height: "50%" }} />
          <span style={{ height: "42%" }} />
          <span style={{ height: "68%" }} />
          <span style={{ height: "58%" }} />
          <span style={{ height: "82%" }} />
          <span style={{ height: "64%" }} />
          <span style={{ height: "45%" }} />
          <span style={{ height: "70%" }} />
          <span style={{ height: "52%" }} />
          <span style={{ height: "38%" }} />
          <span style={{ height: "30%" }} />

        </div>

        <div className="energy-insights">

          <div>
            <Zap size={17} />

            <span>
              Peak usage
              <strong>18:00</strong>
            </span>
          </div>

          <div>
            <CheckCircle size={17} />

            <span>
              Weekly trend
              <strong>Improving</strong>
            </span>
          </div>

        </div>

      </div>

    </div>
  );
}
function ToolsPreview() {
  return (
    <div className="tools-visual">

      <div className="tool-orbit orbit-a" />
      <div className="tool-orbit orbit-b" />
      <div className="tool-orbit orbit-c" />

      <div className="tool-core">
        <Sparkles size={34} />
      </div>

      <div className="tool-node tool-one">
        <Bot size={20} />
      </div>

      <div className="tool-node tool-two">
        <Code2 size={20} />
      </div>

      <div className="tool-node tool-three">
        <Network size={20} />
      </div>

    </div>
  );
}
  function OpsBridgePreview() {
  return (
    <div className="ops-dashboard">

      {/* SIDEBAR */}
      <aside className="ops-sidebar">

        <div className="ops-logo">
          <Radio size={18} />
          <span>OpsBridge</span>
        </div>

        <nav className="ops-menu">
          <div className="ops-menu-item active">
            <Network size={15} />
            Dashboard
          </div>

          <div className="ops-menu-item">
            <Cpu size={15} />
            Devices
          </div>

          <div className="ops-menu-item">
            <Code2 size={15} />
            Applications
          </div>

          <div className="ops-menu-item">
            <Zap size={15} />
            Services
          </div>

          <div className="ops-menu-item">
            <CloudCog size={15} />
            Updates
          </div>
        </nav>

      </aside>


      {/* MAIN DASHBOARD */}
      <div className="ops-dashboard-main">

        {/* HEADER */}
        <div className="ops-dashboard-header">

          <div>
            <small>DEVICE OPERATIONS</small>
            <h3>Operations Dashboard</h3>
          </div>

          <div className="ops-online">
            <i />
            ONLINE
          </div>

        </div>


        {/* TOP METRICS */}
        <div className="ops-top-metrics">

          <div className="ops-card">

            <div className="ops-card-icon blue">
              <Radio size={17} />
            </div>

            <div>
              <small>DEVICE STATUS</small>
              <strong>Connected</strong>
              <span>Ready</span>
            </div>

          </div>


          <div className="ops-card">

            <div className="ops-card-icon green">
              <Network size={17} />
            </div>

            <div>
              <small>NETWORK</small>
              <strong>LTE</strong>
              <span>Connected</span>
            </div>

          </div>


          <div className="ops-card">

            <div className="ops-card-icon purple">
              <Zap size={17} />
            </div>

            <div>
              <small>SYNCHRONIZATION</small>
              <strong>100%</strong>
              <span>Up to date</span>
            </div>

          </div>

        </div>


        {/* MIDDLE AREA */}
        <div className="ops-dashboard-grid">

          {/* LOCATION */}
          <div className="ops-panel location-panel">

            <div className="ops-panel-header">
              <div>
                <small>LOCATION</small>
                <strong>GPS Position</strong>
              </div>

              <span className="ops-live">
                <i />
                LIVE
              </span>
            </div>


            <div className="ops-map">

              <div className="map-grid" />

              <div className="map-road road-one" />
              <div className="map-road road-two" />
              <div className="map-road road-three" />

              <div className="map-pin">
                <div>
                  <Radio size={13} />
                </div>
              </div>

              <span className="map-label">
                Device location
              </span>

            </div>


            <div className="location-footer">

              <span>
                <strong>GPS</strong>
                Active
              </span>

              <span>
                <strong>Signal</strong>
                Strong
              </span>

              <span>
                <strong>Accuracy</strong>
                ±5 m
              </span>

            </div>

          </div>


          {/* SYSTEM HEALTH */}
          <div className="ops-panel">

            <div className="ops-panel-header">
              <div>
                <small>SYSTEM HEALTH</small>
                <strong>Service Status</strong>
              </div>

              <CheckCircle
                size={17}
                className="health-icon"
              />
            </div>


            <div className="ops-service-list">

              <div className="ops-service-row">
                <div>
                  <i />
                  <span>Connectivity Service</span>
                </div>

                <strong>RUNNING</strong>
              </div>


              <div className="ops-service-row">
                <div>
                  <i />
                  <span>Location Service</span>
                </div>

                <strong>RUNNING</strong>
              </div>


              <div className="ops-service-row">
                <div>
                  <i />
                  <span>Synchronization</span>
                </div>

                <strong>READY</strong>
              </div>


              <div className="ops-service-row">
                <div>
                  <i />
                  <span>Update Service</span>
                </div>

                <strong>RUNNING</strong>
              </div>

            </div>


            <div className="ops-health-score">

              <div>
                <small>OVERALL HEALTH</small>
                <strong>98%</strong>
              </div>

              <div className="health-bar">
                <span />
              </div>

            </div>

          </div>

        </div>


        {/* APPLICATIONS */}
        <div className="ops-panel applications-panel">

          <div className="ops-panel-header">

            <div>
              <small>APPLICATION MONITORING</small>
              <strong>Running Applications</strong>
            </div>

            <span className="application-count">
              4 ACTIVE
            </span>

          </div>


          <div className="application-grid">

            <div className="application-item">

              <div className="application-icon">
                <Cpu size={15} />
              </div>

              <div>
                <strong>Operations Client</strong>
                <span>Running</span>
              </div>

              <i />

            </div>


            <div className="application-item">

              <div className="application-icon">
                <Network size={15} />
              </div>

              <div>
                <strong>Connectivity Agent</strong>
                <span>Running</span>
              </div>

              <i />

            </div>


            <div className="application-item">

              <div className="application-icon">
                <CloudCog size={15} />
              </div>

              <div>
                <strong>Sync Agent</strong>
                <span>Running</span>
              </div>

              <i />

            </div>


            <div className="application-item">

              <div className="application-icon">
                <Zap size={15} />
              </div>

              <div>
                <strong>Update Manager</strong>
                <span>Ready</span>
              </div>

              <i />

            </div>

          </div>

        </div>


        {/* FOOTER */}
        <div className="ops-dashboard-footer">

          <span>
            Application version
            <strong>Latest</strong>
          </span>

          <span>
            Last synchronization
            <strong>Just now</strong>
          </span>

          <span>
            Device uptime
            <strong>12h 42m</strong>
          </span>

        </div>

      </div>

    </div>
  );
}


export default function FeaturedProducts() {
  const [activeProduct, setActiveProduct] = useState(0);
  const [direction, setDirection] = useState("next");
  const [isPaused, setIsPaused] = useState(false);

  const timerRef = useRef(null);

  const product = featuredProducts[activeProduct];
  const Icon = product.icon;
  const total = String(featuredProducts.length).padStart(2, "0");

  const goToProduct = (index, dir = "next") => {
    setDirection(dir);
    setActiveProduct(index);
  };

  const nextProduct = () => {
    goToProduct(
      (activeProduct + 1) % featuredProducts.length,
      "next"
    );
  };

  const previousProduct = () => {
    goToProduct(
      (activeProduct - 1 + featuredProducts.length) %
        featuredProducts.length,
      "previous"
    );
  };

  useEffect(() => {
    if (isPaused) {
      return;
    }

    timerRef.current = setInterval(() => {
      setActiveProduct((current) => {
        setDirection("next");

        return (
          (current + 1) %
          featuredProducts.length
        );
      });
    }, 5000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isPaused]);

  return (
    <section
      className="featured-section"
      id="featured"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="featured-background" />

      <div className="container">

        {/* HEADING */}

        <div className="featured-heading">

          <div>

            <div className="section-tag light-tag">
              <Sparkles size={14} />
              Featured products
            </div>

            <h2>
              AI products
              <br />
              built to be useful.
            </h2>

          </div>         
      <p>
        Explore AISoluSoft products and technology concepts
        built around real-world AI, software, automation
        and connected-device challenges.
      </p>
        </div>


        {/* CAROUSEL */}

        <div className="featured-carousel">

          <div
            key={product.id}
            className={`featured-main ${
              direction === "next"
                ? "slide-next"
                : "slide-previous"
            }`}
          >

            {/* LEFT */}

            <div className="featured-copy">

              <div className="product-number">
                {product.number} / {total}
              </div>

              <div className="featured-label">
                {product.label}
              </div>

              <div className="featured-icon">
                <Icon size={26} />
              </div>

              <h3>
                {product.title}
              </h3>

              <h4>
                {product.subtitle}
              </h4>

              <p>
                {product.description}
              </p>


              <div className="featured-features">

                {product.features.map((feature) => (
                  <div key={feature}>
                    <CheckCircle size={15} />
                    {feature}
                  </div>
                ))}

              </div>


              {/* CONTROLS */}

              <div className="featured-controls">

                <button
                  type="button"
                  onClick={previousProduct}
                  aria-label="Previous product"
                >
                  ←
                </button>


                <div className="featured-dots">

                  {featuredProducts.map(
                    (item, index) => (
                      <button
                        type="button"
                        key={item.id}
                        className={
                          index === activeProduct
                            ? "active"
                            : ""
                        }
                        onClick={() =>
                          goToProduct(
                            index,
                            index > activeProduct
                              ? "next"
                              : "previous"
                          )
                        }
                        aria-label={`Show ${item.title}`}
                      />
                    )
                  )}

                </div>


                <button
                  type="button"
                  onClick={nextProduct}
                  aria-label="Next product"
                >
                  →
                </button>

              </div>


              {/* PROGRESS */}

              <div className="featured-progress">
                <div
                  key={`${product.id}-progress`}
                  className="featured-progress-bar"
                />
              </div>

            </div>


            {/* RIGHT */}

            <div className="featured-preview">
             {product.type === "ops-bridge" && (
                <OpsBridgePreview />
              )}
              {(product.type === "kill-switch" || product.type === "paste-guard") && (
                <KillSwitchPreview title={product.title} />
              )}

              {product.type === "recruiter" && (
                <RecruiterPreview />
              )}

              {product.type === "energy" && (
                <EnergyPreview />
              )}

              {product.type === "tools" && (
                <ToolsPreview />
              )}
       
            </div>

          </div>


          {/* PRODUCT NAV */}

          <div className="featured-product-nav">

            {featuredProducts.map(
              (item, index) => {

                const ItemIcon = item.icon;

                return (
                  <button
                    type="button"
                    key={item.id}
                    className={
                      index === activeProduct
                        ? "product-nav-item active"
                        : "product-nav-item"
                    }
                    onClick={() =>
                      goToProduct(
                        index,
                        index > activeProduct
                          ? "next"
                          : "previous"
                      )
                    }
                  >

                    <ItemIcon size={17} />

                    <span>
                      <small>
                        {item.number}
                      </small>

                      {item.title}
                    </span>

                  </button>
                );
              }
            )}

          </div>

        </div>

      </div>
    </section>
  );
}

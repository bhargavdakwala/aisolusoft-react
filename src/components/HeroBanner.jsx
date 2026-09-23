import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle } from "lucide-react";

/**
 * HERO SLIDES
 * ---------------------------------------------------------
 * Add or remove banners here — nothing else needs to change.
 * Each slide needs: id, kicker, title (array of lines),
 * accent (the highlighted line), description, trust points,
 * primary/secondary CTA labels + the section id they scroll to,
 * and a visualLabel for the graphic on the right.
 */
const slides = [
  {
    id: "build",
    kicker: "AI • Software • Architecture",
    lines: ["Build software", "that thinks bigger."],
    description:
      "AISoluSoft designs practical AI solutions, modern software architecture and developer tools for teams that need to move fast without breaking things.",
    trust: [".NET & Azure", "AI Engineering", "Cloud Architecture"],
    primaryCta: { label: "Explore products", target: "featured" },
    secondaryCta: { label: "Free architecture review", target: "review" },
    visualTop: "AI ENGINE",
    visualBottom: "ARCHITECTURE / CODE / CLOUD",
  },
  {
    id: "ship",
    kicker: "AI Engineering",
    lines: ["Ship AI features", "without the guesswork."],
    description:
      "From proof of concept to production: we scope the model, the data and the integration so your AI feature ships on a timeline you can plan around.",
    trust: ["Applied AI", "Data Readiness", "Production Rollout"],
    primaryCta: { label: "See AI products", target: "featured" },
    secondaryCta: { label: "Talk to an engineer", target: "contact" },
    visualTop: "MODEL LAYER",
    visualBottom: "DATA / TRAINING / DEPLOY",
  },
  {
    id: "scale",
    kicker: "Cloud & .NET Architecture",
    lines: ["Architecture that", "scales with the business."],
    description:
      "A clear-eyed review of your APIs, services and cloud infrastructure — so growth is a scaling problem, not a rebuild.",
    trust: ["Azure Native", "Microservices", "Security Review"],
    primaryCta: { label: "Request a review", target: "review" },
    secondaryCta: { label: "View our work", target: "featured" },
    visualTop: "CLOUD LAYER",
    visualBottom: "API / SERVICES / INFRA",
  },
];

const ROTATE_MS = 6500;

export default function HeroBanner({ scrollTo }) {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);

  const slide = slides[active];

  useEffect(() => {
    if (isPaused || slides.length < 2) {
      return;
    }

    timerRef.current = setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, ROTATE_MS);

    return () => clearInterval(timerRef.current);
  }, [isPaused]);

  return (
    <section
      className="hero"
      id="home"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >

      <div className="hero-grid" />

      <div className="hero-glow glow-one" />
      <div className="hero-glow glow-two" />


      <div className="container hero-content">

        {/* LEFT */}

        <div className="hero-copy" key={slide.id}>

          <div className="hero-kicker">
            <span className="pulse-dot" />
            {slide.kicker}
          </div>


          <h1>
            {slide.lines[0]}
            <br />
            <span>{slide.lines[1]}</span>
          </h1>


          <p className="hero-description">
            {slide.description}
          </p>


          <div className="hero-buttons">

            <button
              className="button button-primary"
              onClick={() => scrollTo(slide.primaryCta.target)}
            >
              {slide.primaryCta.label}
              <ArrowRight size={18} />
            </button>


            <button
              className="button button-secondary"
              onClick={() => scrollTo(slide.secondaryCta.target)}
            >
              {slide.secondaryCta.label}
            </button>

          </div>


          <div className="hero-trust">
            {slide.trust.map((item) => (
              <div key={item}>
                <CheckCircle size={16} />
                <span>{item}</span>
              </div>
            ))}
          </div>


          {/* BANNER ROTATION CONTROLS */}

          <div className="hero-banner-nav">

            <div className="hero-banner-dots">
              {slides.map((item, index) => (
                <button
                  type="button"
                  key={item.id}
                  className={index === active ? "active" : ""}
                  onClick={() => setActive(index)}
                  aria-label={`Show banner ${index + 1}`}
                />
              ))}
            </div>

            <div className="hero-banner-progress">
              <div
                key={`${slide.id}-progress`}
                className="hero-banner-progress-bar"
                style={{
                  animationDuration: `${ROTATE_MS}ms`,
                  animationPlayState: isPaused ? "paused" : "running",
                }}
              />
            </div>

          </div>

        </div>


        {/* AI VISUAL */}

        <div className="ai-visual">

          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-orbit orbit-three" />


          <div className="connection connection-one" />
          <div className="connection connection-two" />
          <div className="connection connection-three" />
          <div className="connection connection-four" />


          <div className="ai-node node-main">
            <span className="ai-core-letter">AI</span>
          </div>


          <div className="ai-node node-one">
            <span>01</span>
          </div>

          <div className="ai-node node-two">
            <span>API</span>
          </div>

          <div className="ai-node node-three">
            <span>☁</span>
          </div>

          <div className="ai-node node-four">
            <span>AI</span>
          </div>


          <div className="visual-label label-top">
            {slide.visualTop}
          </div>

          <div className="visual-label label-bottom">
            {slide.visualBottom}
          </div>

        </div>

      </div>

    </section>
  );
}

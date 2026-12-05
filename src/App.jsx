import { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle,
  Menu,
  X,
  Sparkles,
  CloudCog,
  SearchCheck,
  Code2,
} from "lucide-react";

import "./App.css";
import FeaturedProducts from "./components/FeaturedProducts";
import HeroBanner from "./components/HeroBanner";
import BlogPage from "./components/BlogPage";
import ProjectsPage from "./components/ProjectsPage";
import AboutMePage from "./components/AboutMePage";
import "./components/PortfolioPages.css";

// import A2SLogo from "./components/A2SLogo";
// import "./components/A2SLogo.css";

import A2SLogo from "./components/A2SLogo";
import "./components/A2SLogo.css";

const consultingServices = [
  {
    id: "ai-consulting",
    icon: Sparkles,
    title: "AI & Technology Consulting",
    description:
      "Turn an AI idea into a practical architecture, implementation plan and technical roadmap.",
  },
  {
    id: "net-azure",
    icon: CloudCog,
    title: ".NET & Azure Architecture",
    description:
      "Review APIs, cloud infrastructure, microservices, security and deployment architecture.",
  },
  {
    id: "architecture-review",
    icon: SearchCheck,
    title: "Architecture Review",
    description:
      "Identify scalability, reliability and maintainability improvements before they become expensive problems.",
  },
  {
    id: "code-review",
    icon: Code2,
    title: "Code & Solution Review",
    description:
      "Independent technical feedback for important systems, implementation decisions and software designs.",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  // const [currentPage, setCurrentPage] = useState("home");

  const getPageFromUrl = () => {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";

  const routes = {
    "/": "home",
    "/about": "about",
    "/projects": "projects",
    "/blog": "blog",
  };

  return routes[path] || "home";
};
useEffect(() => {
  const handlePopState = () => {
    setCurrentPage(getPageFromUrl());
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  window.addEventListener("popstate", handlePopState);

  return () => {
    window.removeEventListener("popstate", handlePopState);
  };
}, []);
const [currentPage, setCurrentPage] = useState(getPageFromUrl);

const openPage = (page) => {
  const routes = {
    home: "/",
    about: "/about",
    projects: "/projects",
    blog: "/blog",
  };

  window.history.pushState({}, "", routes[page] || "/");
  setCurrentPage(page);
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const openBlog = () => openPage("blog");
const openHome = () => openPage("home");

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    setMenuOpen(false);
  };

  return (
    <div className="app">

      {/* =========================================================
          NAVIGATION
      ========================================================= */}

      <header className="navbar">

        <div className="container nav-container">

          {/* BRAND */}

<div className="brand">
  <A2SLogo />
</div>

          {/* DESKTOP NAVIGATION */}

          <nav
            className={
              menuOpen
                ? "nav-links mobile-open"
                : "nav-links"
            }
          >

            <button onClick={openHome}>Home</button>

            <button
              onClick={() => scrollTo("featured")}
            >
              Products
            </button>

            <button onClick={() => openPage("projects")}>
              Projects
            </button>

            <button onClick={() => openPage("about")}>
              About Me
            </button>

            <button
              onClick={() => scrollTo("consulting")}
            >
              Consulting
            </button>

            <button
              onClick={() => scrollTo("review")}
            >
              Architecture
            </button>
          <button onClick={openBlog}>
            Blog
          </button>
            <button
              onClick={() => scrollTo("contact")}
            >
              Contact
            </button>

          </nav>


          {/* NAV ACTIONS */}

          <div className="nav-actions">

            <button
              className="nav-review"
              onClick={() => scrollTo("review")}
            >
              Free Review
              <ArrowRight size={15} />
            </button>


            <button
              className="mobile-menu"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={
                menuOpen
                  ? "Close navigation"
                  : "Open navigation"
              }
              aria-expanded={menuOpen}
            >

              {menuOpen ? (
                <X size={23} />
              ) : (
                <Menu size={23} />
              )}

            </button>

          </div>

        </div>

      </header>


      {/* =========================================================
          MAIN
      ========================================================= */}

    <main>

  {currentPage === "blog" ? (
    <BlogPage onBack={openHome} />
  ) : currentPage === "projects" ? (
    <ProjectsPage onBack={openHome} />
  ) : currentPage === "about" ? (
    <AboutMePage onBack={openHome} />
  ) : (
    <>
        <HeroBanner scrollTo={scrollTo} />


        {/* =======================================================
            TECHNOLOGY STRIP
        ======================================================= */}

        <section className="stats-section">

          <div className="container stats-grid">

            <div className="stat">
              <strong>AI</strong>
              <span>Engineering</span>
            </div>

            <div className="stat">
              <strong>.NET</strong>
              <span>Enterprise Software</span>
            </div>

            <div className="stat">
              <strong>Azure</strong>
              <span>Cloud Architecture</span>
            </div>

            <div className="stat">
              <strong>∞</strong>
              <span>Ideas → Solutions</span>
            </div>

          </div>

        </section>


        {/* =======================================================
            FEATURED PRODUCTS
        ======================================================= */}

        <FeaturedProducts />


        {/* =======================================================
            CONSULTING
        ======================================================= */}

        <section
          className="section consulting-section"
          id="consulting"
        >

          <div className="container consulting-layout">

            <div className="consulting-intro">

              <div className="section-tag">
                Consulting
              </div>


              <h2 className="large-heading">
                Engineering clarity
                <br />
                before engineering code.
              </h2>


              <p className="section-lead">
                Practical technology consulting for companies
                that want to use AI, cloud and modern software
                architecture without adding unnecessary complexity.
              </p>

            </div>


<div className="services-list">
  {consultingServices.map((service, index) => {
    const ServiceIcon = service.icon;

    return (
      <div className="service-card" key={service.id}>
        <div className="service-card-top">
          <span className="service-number">
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="service-icon-wrap">
            <ServiceIcon size={24} strokeWidth={1.8} />
          </div>

          <div className="service-arrow">
            →
          </div>
        </div>

        <div className="service-copy">
          <h3>{service.title}</h3>
          <p>{service.description}</p>
        </div>

        <div className="service-glow" />
      </div>
    );
  })}
</div>

          </div>

        </section>



<section className="review-section" id="review">
  <div className="review-container">

    <div className="review-heading">
<span className="review-eyebrow">TECHNOLOGY EXPERIENCE</span>

<h2>
  Building solutions across
  <span> modern technology</span>
</h2>

<p>
  Combining AI, cloud architecture and software engineering
  to turn complex technology challenges into practical solutions.
</p>
    </div>

   <div className="client-track">

  <div className="client-item">Enterprise AI</div>
  <div className="client-item">Cloud Solutions</div>
  <div className="client-item">.NET Engineering</div>
  <div className="client-item">Azure Architecture</div>
  <div className="client-item">Digital Platforms</div>
  <div className="client-item">Connected Systems</div>

  {/* Duplicate for seamless scrolling */}
  <div className="client-item">Enterprise AI</div>
  <div className="client-item">Cloud Solutions</div>
  <div className="client-item">.NET Engineering</div>
  <div className="client-item">Azure Architecture</div>
  <div className="client-item">Digital Platforms</div>
  <div className="client-item">Connected Systems</div>

</div>

  </div>
</section>

        {/* =======================================================
            FREE ARCHITECTURE REVIEW
        ======================================================= */}

        <section
          className="review-section"
          id="review"
        >

          <div className="container review-card">

            <div className="review-copy">

              <div className="section-tag">
                Free architecture review
              </div>


              <h2>
                Bring us the
                <br />
                difficult problem.
              </h2>


              <p>

                Tell us briefly about your architecture,
                software challenge or AI idea. We will review
                it and provide practical technical feedback.

              </p>


              <div className="review-points">

                <div>
                  <CheckCircle size={17} />
                  <span>
                    Architecture feedback
                  </span>
                </div>

                <div>
                  <CheckCircle size={17} />
                  <span>
                    AI integration ideas
                  </span>
                </div>

                <div>
                  <CheckCircle size={17} />
                  <span>
                    Cloud & .NET guidance
                  </span>
                </div>

              </div>

            </div>


            {/* FORM */}

            <form
              className="review-form"
              onSubmit={(event) => {

                event.preventDefault();

                alert(
                  "Thank you! The form is ready to be connected to your email/backend."
                );

              }}
            >

              <label>
                Your name

                <input
                  required
                  type="text"
                  name="name"
                  placeholder="John Smith"
                />
              </label>


              <label>
                Email address

                <input
                  required
                  type="email"
                  name="email"
                  placeholder="you@company.com"
                />
              </label>


              <label>
                Your challenge

                <textarea
                  required
                  name="message"
                  placeholder="Describe your architecture, software problem or AI idea..."
                />
              </label>


              <button
                type="submit"
                className="button button-primary"
              >

                Request free review

                <ArrowRight size={18} />

              </button>

            </form>

          </div>

        </section>


        {/* =======================================================
            CONTACT
        ======================================================= */}

        <section
          className="contact-section"
          id="contact"
        >

          <div className="container contact-card">

            <div>

              <div className="section-tag">
                Let's talk
              </div>


              <h2>
                Have an idea?
                <br />
                Let's build it.
              </h2>


              <p>
                AI, software architecture, .NET, Azure
                or something completely new.
              </p>

            </div>


            <a
              className="contact-button"
              href="mailto:bdakwala@gmail.com"
            >

              Contact AISoluSoft

              <ArrowRight size={18} />

            </a>

          </div>

        </section>

    </>

  )}

</main>


      {/* =========================================================
          FOOTER
      ========================================================= */}

      {/* <footer>

        <div className="container footer">

          <div className="footer-brand">

            <div className="brand-mark small">
              <span>A</span>
              <i />
            </div>


            <div>

              <strong>
                AISoluSoft
              </strong>

              <span>
                AI • Software • Architecture
              </span>

            </div>

          </div>


          <div className="footer-links">

            <button
              onClick={() => scrollTo("home")}
            >
              Home
            </button>

            <button onClick={openHome}>Home</button>

            <button
              onClick={() => scrollTo("featured")}
            >
              Products
            </button>

            <button onClick={() => openPage("projects")}>
              Projects
            </button>

            <button onClick={() => openPage("about")}>
              About Me
            </button>

            <button
              onClick={() => scrollTo("consulting")}
            >
              Consulting
            </button>

            <button
              onClick={() => scrollTo("review")}
            >
              Review
            </button>

          </div>


          <div className="footer-right">

            © {new Date().getFullYear()} AISoluSoft

          </div>

        </div>

      </footer> */}



<footer className="site-footer">

  <div className="container">

    <div className="footer-grid">

      {/* BRAND */}

      <div className="footer-about">

<div className="footer-brand">
  <A2SLogo footer />
</div>

        <p>
          Practical AI, software engineering and architecture
          for businesses building their next generation of
          digital products.
        </p>
        <p className="footer-personal-signature">
          Built and led by <strong>Bhargav Dakwala</strong>
        </p>

      </div>


      {/* SOLUTIONS */}

      <div className="footer-column">

        <h4>Solutions</h4>

        <button onClick={() => {
          openHome();
          setTimeout(() => scrollTo("consulting"), 50);
        }}>
          AI & Technology Consulting
        </button>

        <button onClick={() => {
          openHome();
          setTimeout(() => scrollTo("consulting"), 50);
        }}>
          .NET & Azure
        </button>

        <button onClick={() => {
          openHome();
          setTimeout(() => scrollTo("review"), 50);
        }}>
          Architecture Review
        </button>

        <button onClick={() => {
          openHome();
          setTimeout(() => scrollTo("review"), 50);
        }}>
          Code & Solution Review
        </button>

        <button onClick={() => {
          openHome();
          setTimeout(() => scrollTo("featured"), 50);
        }}>
          AI Software
        </button>

      </div>


      {/* RESOURCES */}

      <div className="footer-column">

        <h4>Resources</h4>

        <button onClick={openBlog}>
          Blog
        </button>

        <button onClick={openBlog}>
          AI Insights
        </button>

        <button onClick={openBlog}>
          Architecture Guides
        </button>

        <button onClick={() => {
          openHome();
          setTimeout(() => scrollTo("featured"), 50);
        }}>
          Product Demos
        </button>

        <button onClick={() => {
          openHome();
          setTimeout(() => scrollTo("review"), 50);
        }}>
          Free Architecture Review
        </button>

      </div>


      {/* COMPANY */}

      <div className="footer-column">

        <h4>Company</h4>

        <button onClick={() => {
          openHome();
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          });
        }}>
          About AISoluSoft
        </button>

        <button onClick={() => openPage("projects")}>All Projects</button>
        <button onClick={() => openPage("about")}>About Me</button>

        <button onClick={() => scrollTo("contact")}>
          Contact
        </button>

        <a href="mailto:bdakwala@gmail.com">
          Email us
        </a>

        <a href="https://www.linkedin.com/in/bhargavdakwala" target="_blank" rel="noreferrer">
          LinkedIn
        </a>

        <a href="https://github.com/bhargavdakwala" target="_blank" rel="noreferrer">
          GitHub
        </a>

      </div>


      {/* NEWSLETTER */}

      <div className="footer-newsletter">

        <h4>Stay in the loop</h4>

        <p>
          Practical insights about AI, software architecture
          and modern engineering.
        </p>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            alert("Newsletter signup is ready to connect.");
          }}
        >

          <input
            type="email"
            required
            placeholder="Your email address"
          />

          <button type="submit">
            Subscribe
            <ArrowRight size={15} />
          </button>

        </form>

      </div>

    </div>


    {/* FOOTER BOTTOM */}

    <div className="footer-bottom">

      <span>
        © {new Date().getFullYear()} AISoluSoft. All rights reserved.
      </span>

      <div>

        <a href="#">
          Privacy
        </a>

        <a href="#">
          Terms
        </a>

        <a href="#">
          Imprint
        </a>

      </div>

    </div>

  </div>

</footer>

    </div>
  );
}

export default App;

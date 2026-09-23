import { useState } from "react";

import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock3,
  Sparkles,
  BookOpen,
  ChevronRight,
} from "lucide-react";

import "./BlogPage.css";

const blogPosts = [
  {
    id: 1,
    category: "AI Architecture",
    title: "How to Build AI Software That Actually Works in Production",
    excerpt:
      "Moving from an AI prototype to a reliable production system requires more than choosing the right model. Architecture, data, security, monitoring and integration all matter.",
    date: "September 23, 2026",
    readTime: "7 min read",
    image: "/blog/ai-production-architecture.svg",
    content: [
      {
        type: "intro",
        text: 'AI projects often begin with a simple question: "Can we make this work?"',
      },
      {
        type: "paragraph",
        text: "The answer is frequently yes. Modern AI models can summarize documents, understand conversations, classify information and automate many business processes.",
      },
      {
        type: "paragraph",
        text: "The harder question is what happens after the prototype. A production AI application needs a reliable architecture around the model itself.",
      },
      {
        type: "heading",
        text: "1. Start with the business problem",
      },
      {
        type: "paragraph",
        text: "A successful AI solution should begin with a measurable business problem rather than the technology. Define what the system should improve, automate or simplify before selecting a model or framework.",
      },
      {
        type: "heading",
        text: "2. Design the architecture around the AI",
      },
      {
        type: "paragraph",
        text: "The AI model is only one component. Production systems also need APIs, authentication, data processing, observability, error handling, security and deployment strategies.",
      },
      {
        type: "highlight",
        title: "Good AI engineering is not only about the model.",
        text: "It is about creating a reliable system around the model.",
      },
      {
        type: "heading",
        text: "3. Plan for failure",
      },
      {
        type: "paragraph",
        text: "AI systems can produce unexpected results. Production applications therefore need validation, fallback behaviour, monitoring and clear boundaries around automated decisions.",
      },
      {
        type: "heading",
        text: "4. Keep the architecture simple",
      },
      {
        type: "paragraph",
        text: "Not every AI project requires a large distributed platform. Start with the smallest architecture that solves the problem and evolve it when real usage justifies additional complexity.",
      },
      {
        type: "heading",
        text: "Conclusion",
      },
      {
        type: "paragraph",
        text: "The strongest AI applications combine useful models with solid software engineering. The goal is not simply to demonstrate that AI can work, but to build something that people can depend on.",
      },
    ],
  },

  {
    id: 2,
    category: ".NET & Architecture",
    title: "Modern .NET Architecture: Building Software That Can Grow",
    excerpt:
      "A practical look at designing maintainable .NET applications without introducing unnecessary complexity.",
    date: "September 20, 2026",
    readTime: "8 min read",
    image: "/blog/dotnet-architecture.svg",
    content: [
      {
        type: "intro",
        text: "Good software architecture should make change easier, not make the application harder to understand.",
      },
      {
        type: "paragraph",
        text: "Modern .NET provides excellent building blocks for APIs, background services, cloud applications and enterprise software. The challenge is deciding how much architecture the application actually needs.",
      },
      {
        type: "heading",
        text: "1. Start with clear boundaries",
      },
      {
        type: "paragraph",
        text: "Separate business responsibilities from infrastructure concerns. Clear boundaries make the system easier to test, maintain and evolve.",
      },
      {
        type: "heading",
        text: "2. Avoid unnecessary complexity",
      },
      {
        type: "paragraph",
        text: "A small application does not automatically need dozens of projects, multiple databases or a distributed architecture. Complexity should solve a real problem.",
      },
      {
        type: "highlight",
        title: "Architecture should serve the product.",
        text: "The goal is maintainability, reliability and clear ownership of responsibilities.",
      },
      {
        type: "heading",
        text: "3. Design for change",
      },
      {
        type: "paragraph",
        text: "Requirements change. Good architecture allows individual components to evolve without forcing changes throughout the entire application.",
      },
      {
        type: "heading",
        text: "4. Make observability part of the design",
      },
      {
        type: "paragraph",
        text: "Logging, metrics and tracing should not be an afterthought. They help development teams understand what is happening when software reaches production.",
      },
      {
        type: "heading",
        text: "Conclusion",
      },
      {
        type: "paragraph",
        text: "A strong .NET architecture is not necessarily the most complicated one. It is the architecture that gives the team enough structure to build, operate and change the product confidently.",
      },
    ],
  },

  {
    id: 3,
    category: "AI Engineering",
    title: "From AI Prototype to Production",
    excerpt:
      "What changes when an AI experiment becomes a real business application used by customers and employees.",
    date: "September 17, 2026",
    readTime: "6 min read",
    image: "/blog/ai-production.svg",
    content: [
      {
        type: "intro",
        text: "A successful AI demo proves that something is possible. A production system proves that people can depend on it.",
      },
      {
        type: "paragraph",
        text: "The transition from prototype to production introduces a completely different set of engineering requirements.",
      },
      {
        type: "heading",
        text: "1. Define the expected behaviour",
      },
      {
        type: "paragraph",
        text: "Before deployment, define what the AI system should do, what it should not do and how unexpected outputs should be handled.",
      },
      {
        type: "heading",
        text: "2. Protect sensitive information",
      },
      {
        type: "paragraph",
        text: "Production AI applications often process business documents and customer information. Data handling, access control and secure integration therefore become important architectural concerns.",
      },
      {
        type: "heading",
        text: "3. Measure the system",
      },
      {
        type: "paragraph",
        text: "Track application performance, model usage, failures and user feedback. Without measurement, it becomes difficult to understand whether the solution is actually delivering value.",
      },
      {
        type: "highlight",
        title: "A prototype asks: Can it work?",
        text: "Production engineering asks: Can people rely on it?",
      },
      {
        type: "heading",
        text: "Conclusion",
      },
      {
        type: "paragraph",
        text: "Moving AI into production is primarily an engineering exercise. The model matters, but the surrounding software system determines how reliable and useful the final product becomes.",
      },
    ],
  },

  {
    id: 4,
    category: "Cloud Architecture",
    title: "Designing Reliable Cloud Applications",
    excerpt:
      "Security, observability, resilience and scalability are essential parts of modern cloud architecture.",
    date: "September 14, 2026",
    readTime: "7 min read",
    image: "/blog/cloud-architecture.svg",
    content: [
      {
        type: "intro",
        text: "Cloud infrastructure makes it easier to deploy software, but reliability still has to be designed.",
      },
      {
        type: "paragraph",
        text: "A cloud application can scale quickly, but scaling alone does not guarantee that the system will remain reliable or maintainable.",
      },
      {
        type: "heading",
        text: "1. Design for failure",
      },
      {
        type: "paragraph",
        text: "Networks fail, services become unavailable and deployments occasionally introduce unexpected behaviour. Production systems should have clear recovery strategies.",
      },
      {
        type: "heading",
        text: "2. Make security part of the architecture",
      },
      {
        type: "paragraph",
        text: "Authentication, authorization, secret management and network boundaries should be considered during architecture design rather than added at the end.",
      },
      {
        type: "heading",
        text: "3. Observe what is happening",
      },
      {
        type: "paragraph",
        text: "A production system needs useful logs, metrics and traces. Teams should be able to identify problems without manually inspecting every component.",
      },
      {
        type: "highlight",
        title: "Cloud does not remove complexity.",
        text: "It changes where that complexity lives and how it is managed.",
      },
      {
        type: "heading",
        text: "Conclusion",
      },
      {
        type: "paragraph",
        text: "Reliable cloud applications are built around resilience, security, observability and operational simplicity.",
      },
    ],
  },

  {
    id: 5,
    category: "Connected Systems",
    title: "Designing Offline-First Applications",
    excerpt:
      "How connected applications can continue working when networks are unreliable or temporarily unavailable.",
    date: "September 10, 2026",
    readTime: "8 min read",
    image: "/blog/offline-first.svg",
    content: [
      {
        type: "intro",
        text: "Not every application can assume that the network will always be available.",
      },
      {
        type: "paragraph",
        text: "Applications running on field devices, tablets and connected equipment often operate in environments where connectivity can disappear temporarily.",
      },
      {
        type: "heading",
        text: "1. Treat the local device as part of the system",
      },
      {
        type: "paragraph",
        text: "Important application state should not always depend on a remote service being immediately available.",
      },
      {
        type: "heading",
        text: "2. Synchronize intelligently",
      },
      {
        type: "paragraph",
        text: "When connectivity returns, the application should synchronize local changes safely and predictably.",
      },
      {
        type: "heading",
        text: "3. Make connectivity visible",
      },
      {
        type: "paragraph",
        text: "Users should understand whether the application is online, offline or synchronizing. Clear status information reduces confusion during network interruptions.",
      },
      {
        type: "highlight",
        title: "Offline-first is not simply an offline mode.",
        text: "It is an architecture where connectivity interruptions are expected and handled deliberately.",
      },
      {
        type: "heading",
        text: "Conclusion",
      },
      {
        type: "paragraph",
        text: "For connected applications, reliability often means continuing to provide useful functionality even when the network temporarily cannot be trusted.",
      },
    ],
  },

  {
    id: 6,
    category: "Software Architecture",
    title: "What to Look for During an Architecture Review",
    excerpt:
      "A practical checklist for reviewing application architecture, dependencies, security and reliability.",
    date: "September 6, 2026",
    readTime: "9 min read",
    image: "/blog/architecture-review.svg",
    content: [
      {
        type: "intro",
        text: "An architecture review is an opportunity to identify problems before they become expensive to fix.",
      },
      {
        type: "paragraph",
        text: "A useful review should look beyond diagrams. The goal is to understand how the system behaves, evolves and operates in the real world.",
      },
      {
        type: "heading",
        text: "1. Understand the boundaries",
      },
      {
        type: "paragraph",
        text: "Identify the major components and understand why each component exists. Unclear responsibilities are often a source of future maintenance problems.",
      },
      {
        type: "heading",
        text: "2. Review dependencies",
      },
      {
        type: "paragraph",
        text: "Look at external services, databases, libraries and internal dependencies. Pay particular attention to critical dependencies that could become single points of failure.",
      },
      {
        type: "heading",
        text: "3. Examine security",
      },
      {
        type: "paragraph",
        text: "Authentication, authorization, secrets, data access and external integrations should all be considered.",
      },
      {
        type: "heading",
        text: "4. Think about operations",
      },
      {
        type: "paragraph",
        text: "Ask how the system will be monitored, deployed, upgraded and recovered when something goes wrong.",
      },
      {
        type: "highlight",
        title: "A good architecture review asks difficult questions early.",
        text: "Finding a problem during design is usually easier than finding it after production deployment.",
      },
      {
        type: "heading",
        text: "Conclusion",
      },
      {
        type: "paragraph",
        text: "Architecture reviews are most useful when they focus on practical risks, system boundaries and future change rather than architecture diagrams alone.",
      },
    ],
  },
];

function BlogPage({ onBack }) {
  const [selectedPost, setSelectedPost] = useState(null);

  /*
   * ------------------------------------------------------------
   * ARTICLE DETAIL VIEW
   * ------------------------------------------------------------
   */

  if (selectedPost) {
    const relatedPosts = blogPosts
      .filter((post) => post.id !== selectedPost.id)
      .slice(0, 3);

    return (
      <main className="blog-page">
        {/* ARTICLE HERO */}

        <section className="blog-post-hero">
          <div className="container">
            <button
              className="blog-back"
              onClick={() => setSelectedPost(null)}
            >
              <ArrowLeft size={16} />
              Back to Blog
            </button>
            <br></br>
            <div className="blog-post-category">
              <Sparkles size={14} />
              {selectedPost.category}
            </div>

            <h1>{selectedPost.title}</h1>

            <p className="blog-post-excerpt">
              {selectedPost.excerpt}
            </p>

            <div className="blog-meta blog-post-meta">
              <span>
                <CalendarDays size={14} />
                {selectedPost.date}
              </span>

              <span>
                <Clock3 size={14} />
                {selectedPost.readTime}
              </span>
            </div>
          </div>
        </section>

        {/* ARTICLE IMAGE */}

        <section className="blog-post-image-section">
          <div className="container">
            <div className="blog-post-image-wrapper">
              <img
                src={selectedPost.image}
                alt={selectedPost.title}
              />

              <div className="blog-image-overlay">
                AI • SOFTWARE • ARCHITECTURE
              </div>
            </div>
          </div>
        </section>

        {/* ARTICLE CONTENT */}

        <section className="blog-article-section">
          <div className="container">
            <article className="blog-article">
              <div className="blog-article-label">
                AISOLUSOFT INSIGHTS
              </div>

              {selectedPost.content.map((block, index) => {
                if (block.type === "intro") {
                  return (
                    <p
                      className="blog-intro"
                      key={index}
                    >
                      {block.text}
                    </p>
                  );
                }

                if (block.type === "heading") {
                  return (
                    <h3 key={index}>
                      {block.text}
                    </h3>
                  );
                }

                if (block.type === "highlight") {
                  return (
                    <div
                      className="blog-highlight"
                      key={index}
                    >
                      <strong>{block.title}</strong>

                      <span>{block.text}</span>
                    </div>
                  );
                }

                return (
                  <p key={index}>
                    {block.text}
                  </p>
                );
              })}
            </article>
          </div>
        </section>

        {/* RELATED ARTICLES */}

        <section className="blog-related-section">
          <div className="container">
            <div className="blog-related-header">
              <div>
                <div className="section-tag">
                  <BookOpen size={14} />
                  Keep reading
                </div>

                <h2>
                  More from
                  <br />
                  <span>AISoluSoft Insights.</span>
                </h2>
              </div>

              <button
                className="blog-related-back"
                onClick={() => setSelectedPost(null)}
              >
                All articles
                <ArrowRight size={16} />
              </button>
            </div>

            <div className="blog-grid blog-related-grid">
              {relatedPosts.map((post) => (
                <article
                  className="blog-card"
                  key={post.id}
                  onClick={() => {
                    setSelectedPost(post);
                    window.scrollTo({
                      top: 0,
                      behavior: "smooth",
                    });
                  }}
                >
                  <div className="blog-card-image">
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                    />

                    <div className="blog-image-overlay">
                      AISOLUSOFT
                    </div>
                  </div>

                  <div className="blog-card-content">
                    <div className="blog-category">
                      {post.category}
                    </div>

                    <h3>{post.title}</h3>

                    <p>{post.excerpt}</p>

                    <div className="blog-card-footer">
                      <div className="blog-meta">
                        <span>
                          <CalendarDays size={13} />
                          {post.date}
                        </span>
                      </div>

                      <span className="blog-card-arrow">
                        <ArrowRight size={16} />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}

        <BlogCTA onBack={() => setSelectedPost(null)} />
      </main>
    );
  }

  /*
   * ------------------------------------------------------------
   * BLOG LIST VIEW
   * ------------------------------------------------------------
   */

  return (
    <main className="blog-page">
      {/* BLOG HERO */}

      <section className="blog-hero">
        <div className="container">
          <button
            className="blog-back"
            onClick={onBack}
          >
            <ArrowLeft size={16} />
            Back to AISoluSoft
          </button>

          {/* <div className="blog-hero-content">
            <div>
              <div className="section-tag">
                <Sparkles size={14} />
                AISoluSoft Insights
              </div>

              <h1>
                Ideas,
                <br />
                <span>Architecture & AI.</span>
              </h1>

              <p>
                Practical articles about artificial intelligence,
                software architecture, .NET, cloud engineering and
                building reliable digital products.
              </p>
            </div>
          </div> */}
        </div>
      </section>

      {/* ARTICLES */}

      <section className="blog-featured-section">
        <div className="container">
          <div className="blog-section-heading">
            <div>
              <div className="section-tag">
                <BookOpen size={14} />
                Latest articles
              </div>

              <h2>
                Engineering ideas
                <br />
                <span>worth exploring.</span>
              </h2>
            </div>

            <p>
              Explore practical thinking around AI, software,
              architecture and modern technology.
            </p>
          </div>

          <div className="blog-grid">
            {blogPosts.map((post, index) => (
              <article
                className={
                  index === 0
                    ? "blog-card blog-card-featured"
                    : "blog-card"
                }
                key={post.id}
                onClick={() => {
                  setSelectedPost(post);

                  window.scrollTo({
                    top: 0,
                    behavior: "smooth",
                  });
                }}
              >
                <div className="blog-card-image">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading={index === 0 ? "eager" : "lazy"}
                  />

                  <div className="blog-image-overlay">
                    AI • SOFTWARE • ARCHITECTURE
                  </div>

                  {index === 0 && (
                    <div className="blog-featured-badge">
                      Featured
                    </div>
                  )}
                </div>

                <div className="blog-card-content">
                  <div className="blog-category">
                    {post.category}
                  </div>

                  <h3>{post.title}</h3>

                  <p>{post.excerpt}</p>

                  <div className="blog-meta">
                    <span>
                      <CalendarDays size={13} />
                      {post.date}
                    </span>

                    <span>
                      <Clock3 size={13} />
                      {post.readTime}
                    </span>
                  </div>

                  <div className="blog-read-button">
                    Read article
                    <ArrowRight size={17} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}

      <BlogCTA onBack={onBack} />
    </main>
  );
}

/*
 * ------------------------------------------------------------
 * BLOG CTA
 * ------------------------------------------------------------
 */

function BlogCTA({ onBack }) {
  return (
    <section className="blog-cta">
      <div className="container">
        <div className="blog-cta-card">
          <div>
            <div className="section-tag light-tag">
              Have a technical challenge?
            </div>

            <h2>
              Let's turn the idea
              <br />
              into something real.
            </h2>
          </div>

          <div className="blog-cta-actions">
            <a
              href="mailto:info@aisolusoft.com"
              className="blog-cta-button"
            >
              Talk to AISoluSoft
              <ArrowRight size={17} />
            </a>

            <button
              className="blog-cta-back"
              onClick={onBack}
            >
              Back to AISoluSoft
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BlogPage;
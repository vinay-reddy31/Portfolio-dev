import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiGithub, FiExternalLink, FiStar } from "react-icons/fi";
import "./index.css";

const projects = [
  {
    id: 1,
    title: "Interactive Portfolio",
    description:
      "This site — a single-page portfolio built with React, Tailwind v4, and Framer Motion. Glass UI, smooth scroll, polished interactions.",
    category: "Web",
    featured: true,
    github: "https://github.com/vinay-reddy31/portfolio",
    live: "#",
    image:
      "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=1200&q=70",
    stack: ["React", "Tailwind", "Framer Motion"],
  },
  {
    id: 2,
    title: "E-Commerce Platform",
    description:
      "A storefront where users browse a product catalogue, manage carts, and check out — built with a clean component-based architecture.",
    category: "Web",
    github: "#",
    live: "#",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=70",
    stack: ["React", "Node.js", "MongoDB"],
  },
  {
    id: 3,
    title: "Ecom Price Tracker",
    description:
      "Tracks listed prices across e-commerce sites and notifies users the moment a watched product drops to a target price.",
    category: "Finance",
    github: "#",
    live: "#",
    image:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=70",
    stack: ["Node.js", "Cheerio", "Nodemailer"],
  },
  {
    id: 4,
    title: "Task Manager",
    description:
      "A focused to-do app for capturing, organising, and completing daily tasks with a fast keyboard-first interface.",
    category: "Web",
    github: "#",
    live: "#",
    image:
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=1200&q=70",
    stack: ["React", "LocalStorage"],
  },
  {
    id: 5,
    title: "Book Recommender",
    description:
      "Recommends top books based on a chosen title using collaborative filtering on a real-world rating dataset.",
    category: "AI/ML",
    github: "#",
    live: "#",
    image:
      "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=1200&q=70",
    stack: ["Python", "Pandas", "Scikit-learn"],
  },
  {
    id: 6,
    title: "Chronic Disease Predictor",
    description:
      "ML-driven web tool predicting risk for chronic conditions from patient inputs — built end-to-end from model to UI.",
    category: "AI/ML",
    github: "#",
    live: "#",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=70",
    stack: ["Python", "Flask", "Scikit-learn"],
  },
];

const categories = ["All", "Web", "AI/ML", "Finance"];

const Projects = () => {
  const [filter, setFilter] = useState("All");
  const filtered =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="projects-head"
      >
        <span className="eyebrow">Selected Work</span>
        <h2 className="section-title">
          Projects I'm <span className="gradient-text shimmer">proud of</span>
        </h2>
        <p className="section-sub">
          A mix of product, infra, and ML work. Filter by what you're curious about.
        </p>
      </motion.div>

      <div className="filter-bar">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`filter-pill ${filter === c ? "is-active" : ""}`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        <AnimatePresence mode="popLayout">
          {filtered.map((p) => (
            <motion.article
              key={p.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="project-card glass glass-hover"
            >
              <div className="project-media">
                <img src={p.image} alt={p.title} loading="lazy" />
                {p.featured && (
                  <span className="project-badge">
                    <FiStar /> Featured
                  </span>
                )}
              </div>
              <div className="project-body">
                <div className="project-row">
                  <h3>{p.title}</h3>
                  <span className="project-cat">{p.category}</span>
                </div>
                <p>{p.description}</p>
                <div className="project-stack">
                  {p.stack.map((s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ))}
                </div>
                <div className="project-links">
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                    aria-label={`${p.title} GitHub repository`}
                  >
                    <FiGithub /> Code
                  </a>
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link project-link--primary"
                    aria-label={`${p.title} live demo`}
                  >
                    <FiExternalLink /> Live
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;

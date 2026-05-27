import { motion } from "framer-motion";
import { FiBriefcase } from "react-icons/fi";
import "./index.css";

const experiences = [
  {
    id: 1,
    role: "Software Engineer Intern",
    company: "PascalCase",
    duration: "Aug 2025 — May 2026",
    location: "Remote",
    image: "/pascalcase_logo.png",
    bullets: [
      "Refactored the global Notification System across the platform to unify real-time events from VMs, Buckets, and Static Web Apps using a centralized provider over WebSockets — improved alert accuracy by 98% with non-persistence.",
      "Designed and developed an Audit Logging system across VMs and containers and led full-stack enhancements in Static Web Apps with dynamic validation, pagination, and live progress tracking — reduced task latency by 80% across the cloud.",
      "Engineered the full Virtual Machines (VM) Management UI & API layer, enabling seamless creation and configuration of 100+ VMs at 95% reliability via advanced validation and error handling.",
      "Designed and implemented a Wallet Notification Job across Prefect, RabbitMQ, and Azure Communication Services for billing alerts — scalable mail dispatching with reliable idempotent delivery across high-volume wallet operations.",
    ],
    stack: ["React", "Node.js", "WebSockets", "Azure", "Prefect", "RabbitMQ"],
  },
  {
    id: 2,
    role: "AI Backend Intern",
    company: "Turtil",
    duration: "May 2025 — Jun 2025",
    location: "Remote",
    image: "/turtil_logo.jpeg",
    bullets: [
      "Designed and deployed a production-grade ID Card Content Extraction microservice using FastAPI, spaCy NER, OCR, and Docker — generates offline structured JSON from image inputs in under 1 second.",
      "Boosted field-level extraction accuracy to 91% by training a custom NER model on 100+ annotated OCR samples with field variants, regex patterns, and confidence-based fallback strategies.",
      "Built a modern, responsive web interface with TailwindCSS and JavaScript for real-time uploads and JSON display, containerized and deployed seamlessly on Render's free-tier cloud.",
    ],
    stack: ["FastAPI", "spaCy", "OCR", "Docker", "TailwindCSS", "Render"],
  },
  {
    id: 3,
    role: "SDE Intern",
    company: "Ruthi",
    duration: "Sep 2024 — Jan 2025",
    location: "Remote",
    image:
      "https://storage.googleapis.com/ruthiassets/static-assets/Ruthi_full_Logo.png",
    bullets: [
      "Designed and shipped a full recruiter dashboard that surfaces every job-applied candidate, streamlining the end-to-end hiring flow with a mobile-first, accessible UI.",
    ],
    stack: ["React", "Tailwind", "REST APIs", "Responsive UI"],
  },
  {
    id: 4,
    role: "Summer Research Intern",
    company: "NIT Warangal",
    duration: "Jun 2024 — Jul 2024",
    location: "Warangal, IN",
    image: "https://www.nitw.ac.in/images/logo-170x172.png",
    logoBg: "dark",
    bullets: [
      "Built a Content-Based Image Retrieval (CBIR) system reaching 85% retrieval accuracy on a 1,000-image benchmark using feature extraction + similarity scoring.",
    ],
    stack: ["Python", "OpenCV", "Feature Engineering", "ML"],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="section">
      <motion.div
        className="exp-head"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        <span className="eyebrow">
          <FiBriefcase /> Experience
        </span>
        <h2 className="section-title">
          Where I've <span className="gradient-text shimmer">shipped</span>
        </h2>
        <p className="section-sub">
          A focused track record of internships where I owned features and
          shipped them into production.
        </p>
      </motion.div>

      <div className="timeline">
        <div className="timeline-rail" aria-hidden />
        {experiences.map((exp) => (
          <div key={exp.id} className="timeline-item">
            <div
              className={`timeline-node ${
                exp.logoBg === "dark" ? "timeline-node--dark" : "timeline-node--white"
              }`}
            >
              <img src={exp.image} alt={`${exp.company} logo`} loading="lazy" />
            </div>
            <article className="glass glass-hover timeline-card">
              <div className="timeline-meta">
                <span className="timeline-company">{exp.company}</span>
                <span className="timeline-dot">•</span>
                <span className="timeline-location">{exp.location}</span>
              </div>
              <h3 className="timeline-role">{exp.role}</h3>
              <span className="timeline-duration">{exp.duration}</span>

              <ul className="timeline-bullets">
                {exp.bullets.map((b, bi) => (
                  <li key={bi}>
                    <span className="bullet-dot" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="timeline-stack">
                {exp.stack.map((s) => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;

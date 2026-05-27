import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiAward, FiArrowUpRight, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "./index.css";

const accomplishments = [
  {
    id: 1,
    image: "/btl.png",
    tag: "Hackathon — 1st Place",
    title: "Bharat Tech League 2024 Winner",
    description:
      "Built an AI-powered solution for agriculture and won the Bharat Tech League hackathon for innovative use of applied AI.",
  },
  {
    id: 2,
    image: "/aws.png",
    tag: "AWS — Hackathon",
    title: "Amazon PartyRock Generative AI Hackathon",
    description:
      "Awarded $250 in AWS credits for an eligible project and a featured technical blog post.",
  },
  {
    id: 3,
    image: "/gssoc.png",
    tag: "Open Source",
    title: "GSSoC '24 Contributor",
    description:
      "Contributed to multiple open-source projects with 3+ merged PRs during GirlScript Summer of Code 2024.",
  },
  {
    id: 4,
    image: "/academic.png",
    tag: "University Award",
    title: "Academic Excellence — SR University",
    description:
      "Received the Academic Excellence Certificate from the Head of CS-AI and the Dean of SR University.",
  },
];

const certifications = [
  {
    id: 1,
    title: "Azure AI Engineer Associate",
    issuer: "Microsoft",
    date: "May 2024",
    link: "https://learn.microsoft.com/en-us/users/vinayarukala-9463/credentials/e014b62af6a93305",
  },
  {
    id: 2,
    title: "Azure AI Fundamentals",
    issuer: "Microsoft",
    date: "Mar 2024",
    link: "https://drive.google.com/file/d/15yRqJf4U1DDO22b0rlPR_sDPXTlgcHyj/view",
  },
  {
    id: 3,
    title: "AWS Cloud Foundations",
    issuer: "AWS Academy",
    date: "May 2024",
    link: "https://drive.google.com/file/d/11kLK5ujsqg2zAywTR4DE622jLz1wBzyK/view",
  },
];

const Accomplishments = () => {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(
      () => setIdx((i) => (i + 1) % accomplishments.length),
      5000
    );
    return () => clearInterval(t);
  }, [paused]);

  const go = (n) =>
    setIdx((i) => (i + n + accomplishments.length) % accomplishments.length);

  const current = accomplishments[idx];

  return (
    <section id="accomplishments" className="section">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="acc-head"
      >
        <span className="eyebrow">
          <FiAward /> Awards & Certs
        </span>
        <h2 className="section-title">
          Recognition & <span className="gradient-text shimmer">credentials</span>
        </h2>
        <p className="section-sub">
          Hackathon wins, open-source contributions, and recognised cloud certifications.
        </p>
      </motion.div>

      <div
        className="carousel glass"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="carousel-stage">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              className="carousel-slide"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.45 }}
            >
              <div className="carousel-image-wrap">
                <img src={current.image} alt={current.title} />
              </div>
              <div className="carousel-text">
                <span className="carousel-tag">{current.tag}</span>
                <h3>{current.title}</h3>
                <p>{current.description}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          className="carousel-nav carousel-nav--prev"
          onClick={() => go(-1)}
          aria-label="Previous"
        >
          <FiChevronLeft />
        </button>
        <button
          className="carousel-nav carousel-nav--next"
          onClick={() => go(1)}
          aria-label="Next"
        >
          <FiChevronRight />
        </button>

        <div className="carousel-dots">
          {accomplishments.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className={`carousel-dot ${i === idx ? "is-active" : ""}`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="cert-grid">
        {certifications.map((cert, i) => (
          <motion.a
            key={cert.id}
            href={cert.link}
            target="_blank"
            rel="noopener noreferrer"
            className="cert-card glass glass-hover"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <div className="cert-card-head">
              <div className="cert-icon">
                <FiAward />
              </div>
              <FiArrowUpRight className="cert-arrow" />
            </div>
            <h3>{cert.title}</h3>
            <div className="cert-meta">
              <span>{cert.issuer}</span>
              <span className="cert-dot">•</span>
              <span>{cert.date}</span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
};

export default Accomplishments;

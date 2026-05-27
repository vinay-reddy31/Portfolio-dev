import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FiArrowDown,
  FiArrowUpRight,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
} from "react-icons/fi";
import Particles from "../FX/Particles";
import "./index.css";

const ROLES = [
  "Full-Stack Developer",
  "Frontend Engineer",
  "ML & AI Enthusiast",
  "Cloud Practitioner",
];

const FLOAT_CHIPS = [
  { label: "⚛︎ React", color: "#7dd3fc", className: "chip-react" },
  { label: "⬢ Node", color: "#86efac", className: "chip-node" },
  { label: "☁︎ AWS", color: "#fbbf24", className: "chip-aws" },
  { label: "🐍 Python", color: "#fda4af", className: "chip-py" },
];

const useTypewriter = (words, speed = 90, pause = 1600) => {
  const [text, setText] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    let timer;
    if (!deleting && text === current) {
      timer = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setWordIdx((i) => (i + 1) % words.length);
    } else {
      timer = setTimeout(
        () => {
          setText((prev) =>
            deleting ? prev.slice(0, -1) : current.slice(0, prev.length + 1)
          );
        },
        deleting ? speed / 2 : speed
      );
    }
    return () => clearTimeout(timer);
  }, [text, deleting, wordIdx, words, speed, pause]);

  return text;
};

const Home = () => {
  const role = useTypewriter(ROLES);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="hero">
      <Particles count={64} />

      <div className="hero-grid">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="eyebrow">Software Engineer</span>

          <h1 className="hero-title">
            <span className="hero-hi">Hi, I'm</span>
            <span className="hero-name gradient-text shimmer">Vinay Teja</span>
            <span className="hero-role">
              {role}
              <span className="caret" />
            </span>
          </h1>

          <p className="hero-desc">
            I design and build interactive, performant web experiences — from
            polished React frontends to AI-powered systems. Currently focused on
            blending product engineering with applied machine learning.
          </p>

          <div className="hero-actions">
            <button
              className="btn-primary glow-on-hover"
              onClick={() => scrollTo("projects")}
            >
              View My Work <FiArrowUpRight />
            </button>
            <a
              href="https://drive.google.com/file/d/1VYY2R21n72apmm1eAwyVqBLxh5Wb7dTR/view"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <FiDownload /> Download Resume
            </a>
          </div>

          <div className="hero-socials" aria-label="Social links">
            <a
              href="https://www.linkedin.com/in/vinay-arukala/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FiLinkedin />
            </a>
            <a
              href="https://github.com/vinay-reddy31"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FiGithub />
            </a>
            <a href="mailto:indian.devopsguru@gmail.com" aria-label="Email">
              <FiMail />
            </a>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <span className="stat-num">3+</span>
              <span className="stat-label">Years building for web</span>
            </div>
            <div className="stat">
              <span className="stat-num">10+</span>
              <span className="stat-label">Shipped projects</span>
            </div>
            <div className="stat">
              <span className="stat-num">4×</span>
              <span className="stat-label">Hackathons & awards</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
        >
          <div className="portrait-wrap">
            <div className="portrait-ring" />
            <div className="portrait-halo" />
            <img
              src="/profilepic.png"
              alt="Vinay Teja Arukala"
              className="portrait"
              loading="eager"
            />
            {FLOAT_CHIPS.map((t) => (
              <div
                key={t.label}
                className={`portrait-chip ${t.className}`}
                style={{ color: t.color, borderColor: `${t.color}55` }}
              >
                {t.label}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <button
        className="scroll-cue"
        onClick={() => scrollTo("about")}
        aria-label="Scroll to about"
      >
        <span>Scroll</span>
        <FiArrowDown />
      </button>
    </section>
  );
};

export default Home;

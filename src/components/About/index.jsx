import { motion } from "framer-motion";
import { FiCode, FiCpu, FiCloud, FiZap } from "react-icons/fi";
import "./index.css";

const highlights = [
  {
    icon: <FiCode />,
    title: "Web Engineering",
    body: "3+ years building responsive, accessible UIs with React, Tailwind, and modern tooling.",
  },
  {
    icon: <FiCpu />,
    title: "ML & AI",
    body: "Built a Chronic Disease Prediction system and an 85%-accurate CBIR pipeline at NITW.",
  },
  {
    icon: <FiCloud />,
    title: "Cloud-Ready",
    body: "Azure AI Engineer Associate & AWS Cloud Foundations — comfortable shipping to the cloud.",
  },
  {
    icon: <FiZap />,
    title: "Product Mindset",
    body: "Mobile-first, performance-aware. I care about how it feels, not just whether it works.",
  },
];

const About = () => {
  return (
    <section id="about" className="section">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="about-head"
      >
        <span className="eyebrow">About</span>
        <h2 className="section-title">
          Engineer at the seam of <span className="gradient-text shimmer">web & AI</span>
        </h2>
        <p className="section-sub">
          I'm Vinay Teja — a developer who enjoys turning fuzzy problems into
          shipped product. From recruiter dashboards to image retrieval systems,
          I like working across the stack and learning whatever the project
          needs next.
        </p>
      </motion.div>

      <div className="about-grid">
        {highlights.map((h, i) => (
          <motion.div
            key={h.title}
            className="glass glass-hover about-card"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <div className="about-icon">{h.icon}</div>
            <h3>{h.title}</h3>
            <p>{h.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default About;

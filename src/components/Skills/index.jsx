import { motion } from "framer-motion";
import SkillItem from "../SkillItem";
import "./index.css";

const groups = [
  {
    title: "Frontend",
    accent: "#7dd3fc",
    items: [
      { title: "HTML", imageUrl: "https://www.w3.org/html/logo/badge/html5-badge-h-solo.png" },
      { title: "CSS", imageUrl: "https://img.icons8.com/?size=512&id=21278&format=png" },
      { title: "JavaScript", imageUrl: "https://img.icons8.com/?size=512&id=108784&format=png" },
      { title: "React", imageUrl: "https://img.icons8.com/?size=512&id=123603&format=png" },
      { title: "Tailwind", imageUrl: "https://img.icons8.com/color/96/tailwindcss.png" },
      { title: "Bootstrap", imageUrl: "https://img.icons8.com/?size=512&id=PndQWK6M1Hjo&format=png" },
    ],
  },
  {
    title: "Backend",
    accent: "#86efac",
    items: [
      { title: "Node.js", imageUrl: "https://img.icons8.com/color/96/nodejs.png" },
      { title: "Express", imageUrl: "https://img.icons8.com/color/96/express-js.png" },
      { title: "MongoDB", imageUrl: "https://img.icons8.com/color/96/mongodb.png" },
      { title: "MySQL", imageUrl: "https://img.icons8.com/color/96/mysql-logo.png" },
      { title: "SQLite", imageUrl: "https://logos-download.com/wp-content/uploads/2018/09/SQLite_Logo.png" },
    ],
  },
  {
    title: "Languages",
    accent: "#fda4af",
    items: [
      { title: "Python", imageUrl: "https://img.icons8.com/color/96/python.png" },
      { title: "Java", imageUrl: "https://img.icons8.com/color/96/java-coffee-cup-logo.png" },
      { title: "C++", imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/ISO_C%2B%2B_Logo.svg/800px-ISO_C%2B%2B_Logo.svg.png" },
      { title: "C", imageUrl: "https://img.icons8.com/?size=512&id=shQTXiDQiQVR&format=png" },
    ],
  },
  {
    title: "Tools & Cloud",
    accent: "#fbbf24",
    items: [
      { title: "Git", imageUrl: "https://img.icons8.com/color/96/git.png" },
      { title: "GitHub", imageUrl: "https://img.icons8.com/?size=100&id=3tC9EQumUAuq&format=png&color=ffffff" },
      { title: "AWS", imageUrl: "https://img.icons8.com/color/96/amazon-web-services.png" },
      { title: "Azure", imageUrl: "https://img.icons8.com/color/96/azure-1.png" },
      { title: "VS Code", imageUrl: "https://img.icons8.com/color/96/visual-studio-code-2019.png" },
      { title: "Power BI", imageUrl: "https://img.icons8.com/color/96/power-bi.png" },
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="section">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="skills-head"
      >
        <span className="eyebrow">Toolkit</span>
        <h2 className="section-title">
          Skills & <span className="gradient-text shimmer">technologies</span>
        </h2>
        <p className="section-sub">
          The tools I reach for when building products end-to-end.
        </p>
      </motion.div>

      <div className="skills-grid">
        {groups.map((g, gi) => (
          <motion.div
            key={g.title}
            className="glass glass-hover skill-group"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: gi * 0.1 }}
          >
            <div className="skill-group-head">
              <span
                className="skill-group-dot"
                style={{ background: g.accent }}
              />
              <h3>{g.title}</h3>
              <span className="skill-group-count">{g.items.length}</span>
            </div>
            <div className="skill-list">
              {g.items.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: gi * 0.05 + i * 0.04 }}
                >
                  <SkillItem eachItem={item} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;

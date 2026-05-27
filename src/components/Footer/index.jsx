import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiSend,
  FiTwitter,
  FiCheck,
} from "react-icons/fi";
import "./index.css";

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/vinay-arukala/",
    icon: <FiLinkedin />,
  },
  {
    label: "GitHub",
    href: "https://github.com/vinay-reddy31",
    icon: <FiGithub />,
  },
  {
    label: "Twitter",
    href: "https://twitter.com/",
    icon: <FiTwitter />,
  },
  {
    label: "Email",
    href: "mailto:indian.devopsguru@gmail.com",
    icon: <FiMail />,
  },
];

const Footer = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!consent) return setError("Please confirm I can email you back.");
    if (!form.email || !form.message) return setError("Email and message are required.");
    setError("");

    const mailto = `mailto:indian.devopsguru@gmail.com?subject=${encodeURIComponent(
      form.subject || `Hello from ${form.name || "your portfolio"}`
    )}&body=${encodeURIComponent(`${form.message}\n\n— ${form.name}`)}`;
    window.location.href = mailto;
    setSent(true);
  };

  return (
    <section id="contact" className="contact-section section">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="contact-head"
      >
        <span className="eyebrow">Get in touch</span>
        <h2 className="section-title">
          Let's build <span className="gradient-text shimmer">something</span>
        </h2>
        <p className="section-sub">
          Have a project, an internship, or just want to say hi? Drop a note —
          I usually reply within a day.
        </p>
      </motion.div>

      <div className="contact-grid">
        <motion.div
          className="glass contact-info"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <h3>Reach me</h3>
          <p>
            I'm open to internship roles, freelance work, and collaboration on
            interesting open-source projects.
          </p>

          <div className="contact-socials">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social"
                aria-label={s.label}
              >
                {s.icon}
                <span>{s.label}</span>
              </a>
            ))}
          </div>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          className="glass contact-form"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.1 }}
        >
          <div className="form-row">
            <label>
              <span>Your name</span>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Jane Doe"
              />
            </label>
            <label>
              <span>Email</span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="jane@company.com"
                required
              />
            </label>
          </div>
          <label>
            <span>Subject</span>
            <input
              type="text"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="Project inquiry"
            />
          </label>
          <label>
            <span>Message</span>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me a bit about what you'd like to build…"
              rows={5}
              required
            />
          </label>

          <label className="consent">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
            />
            <span>You can reach me at the email I provided above.</span>
          </label>

          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="btn-primary form-submit">
            {sent ? (
              <>
                <FiCheck /> Opening mail client…
              </>
            ) : (
              <>
                <FiSend /> Send message
              </>
            )}
          </button>
        </motion.form>
      </div>

      <div className="site-footer">
        <span>© {new Date().getFullYear()} Vinay Teja Arukala</span>
        <span>Designed & built with React + Framer Motion</span>
      </div>
    </section>
  );
};

export default Footer;

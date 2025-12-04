import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-overlay" />
      <div className="hero-content">
        <motion.div
          className="hero-card"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="hero-kicker">PAWAN KUMAR • CREATIVE TECHNOLOGIST</p>
          <h1>
            Building <span>intelligent</span> systems that{" "}
            <span>protect & guide</span> people in the real world.
          </h1>
          <p className="hero-subtitle">
            Undergraduate CSE engineer crafting IoT, AI-driven safety
            platforms, and full-stack web experiences. Focused on turning raw
            data and hardware into reliable, human-centered solutions.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn primary">
              View Projects
            </a>
            <a href="#contact" className="btn ghost">
              Let&apos;s Collaborate
            </a>
          </div>
          <div className="hero-meta">
            <span>Patiala, India</span>
            <span>IoT · AI Safety · Full‑Stack</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;



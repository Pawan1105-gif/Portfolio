import Section from "./Section";

const Projects = () => {
  return (
    <Section
      id="projects"
      title="Selected Projects"
      eyebrow="IoT, AI, CivicTech & Full‑Stack Builds"
    >
      <div className="cards-grid">
        <article className="project-card">
          <header>
            <p className="tag">IoT · Safety</p>
            <h3>Anti-Sleep System for Drivers</h3>
          </header>
          <p className="project-period">Apr 2024 – May 2024 · Developer & Hardware Specialist</p>
          <p className="project-desc">
            Designed an IoT-based system using Arduino to detect driver
            drowsiness and trigger real-time alerts, reducing accident risk on
            highways and long routes.
          </p>
          <ul className="project-bullets">
            <li>Integrated sensors, buzzer and motors for live feedback.</li>
            <li>Optimized hardware layout for reliability in moving vehicles.</li>
          </ul>
          <p className="project-stack">
            Tech stack: Arduino, C++, Sensors, Embedded Systems
          </p>
        </article>

        <article className="project-card">
          <header>
            <p className="tag">AI · Surveillance</p>
            <h3>HERSHIELD: AI‑Driven Women Safety System</h3>
          </header>
          <p className="project-period">Jun 2024 – Jul 2024 · Marketing Manager & Developer</p>
          <p className="project-desc">
            Built a real-time AI surveillance solution that analyses camera
            feeds to detect threats and track gender ratios, autonomously
            escalating suspicious situations.
          </p>
          <ul className="project-bullets">
            <li>Implemented anomaly detection on male‑female ratios.</li>
            <li>Integrated automated alerting pipeline for authorities.</li>
          </ul>
          <p className="project-stack">
            Tech stack: Python, React, Flask, MongoDB, HTML, CSS, JavaScript ·{" "}
            <a
              href="https://github.com/Pawan052126/HerShield"
              target="_blank"
              rel="noreferrer"
            >
              View on GitHub
            </a>
          </p>
        </article>

        <article className="project-card">
          <header>
            <p className="tag">CivicTech · ML</p>
            <h3>CivicX – Smart Civic Issue Detection &amp; Reporting System</h3>
          </header>
          <p className="project-period">
            CivicTech Collaborator · AI‑powered urban issue reporting
          </p>
          <p className="project-desc">
            Intelligent platform that helps citizens capture photos of urban
            problems—like garbage piles, potholes, or damaged infrastructure—and
            automatically classifies them using a machine‑learning model before
            sending geo‑tagged reports to municipal authorities.
          </p>
          <ul className="project-bullets">
            <li>
              Uses image classification to detect the issue category directly
              from user‑captured photos.
            </li>
            <li>
              Provides a streamlined reporting flow and admin dashboard so
              authorities can track, triage, and resolve complaints.
            </li>
          </ul>
          <p className="project-stack">
            Tech stack: Python, Django, React, HTML, CSS ·{" "}
            <a
              href="https://github.com/mandeepsinghmankoo/CivicX"
              target="_blank"
              rel="noreferrer"
            >
              View on GitHub
            </a>
          </p>
        </article>
      </div>
    </Section>
  );
};

export default Projects;



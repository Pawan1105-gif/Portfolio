import Section from "./Section";

const Patents = () => {
  return (
    <Section
      id="patents"
      title="Patents & Intellectual Property"
      eyebrow="Innovation in Motion"
    >
      <div className="cards-grid two-column">
        <article className="project-card">
          <header>
            <p className="tag">Automotive · Safety</p>
            <h3>
              Adaptive Signaling System for Four‑Wheelers with Predictive Error
              Correction
            </h3>
          </header>
          <p className="project-period">
            Application No. 202511024460 A (India)
          </p>
          <p className="project-desc">
            A smart signaling system that anticipates potential indicator
            failures and adapts accordingly to keep communication between
            vehicles reliable.
          </p>
          <p className="project-stack">
            Filed: 19 March 2025 · Published: 04 April 2025
          </p>
        </article>

        <article className="project-card">
          <header>
            <p className="tag">Automotive · UX</p>
            <h3>
              Process Flow of the Revolutionary Smart Indicator System
            </h3>
          </header>
          <p className="project-period">
            Application No. 202511067266 A (India)
          </p>
          <p className="project-desc">
            Defines a next‑gen process flow for responsive vehicle indicators
            that respond intelligently to driving context and user intent.
          </p>
          <p className="project-stack">
            Filed: 15 July 2025 · Published: 08 August 2025
          </p>
        </article>
      </div>
    </Section>
  );
};

export default Patents;



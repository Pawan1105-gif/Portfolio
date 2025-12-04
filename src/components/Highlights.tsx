import Section from "./Section";

const Highlights = () => {
  return (
    <Section
      id="achievements"
      title="Leadership, Achievements & Beyond Code"
      eyebrow="Highlights"
    >
      <div className="highlights-grid">
        <div className="highlight-group">
          <h3>Certifications & Achievements</h3>
          <ul>
            <li>LinkedIn Learning – Design Thinking and Creativity for Innovation</li>
            <li>LinkedIn Learning – Python from Beginner to Expert</li>
            <li>2nd Position – HACK the Hills Hackathon</li>
            <li>Top 15 – Project Exhibition at Chandigarh University</li>
          </ul>
        </div>
        <div className="highlight-group">
          <h3>Leadership & Community</h3>
          <ul>
            <li>D4 Community Campus Lead</li>
            <li>NCC Cadet</li>
            <li>Class Representative</li>
          </ul>
        </div>
        <div className="highlight-group">
          <h3>Beyond the Screen</h3>
          <ul>
            <li>District‑level football player</li>
            <li>Football & Cricket enthusiast</li>
          </ul>
        </div>
      </div>
    </Section>
  );
};

export default Highlights;



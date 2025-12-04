import Section from "./Section";

const Skills = () => {
  return (
    <Section id="skills" title="Technical Superpowers" eyebrow="Skills">
      <div className="skills-grid">
        <div className="skill-card">
          <p className="skill-title">Programming</p>
          <p className="skill-items">Python · C++</p>
        </div>
        <div className="skill-card">
          <p className="skill-title">Frameworks & Tools</p>
          <p className="skill-items">Django · Flask · React · Git</p>
        </div>
        <div className="skill-card">
          <p className="skill-title">IoT & Hardware</p>
          <p className="skill-items">Arduino · Sensors · Embedded Systems</p>
        </div>
        <div className="skill-card">
          <p className="skill-title">CS Fundamentals</p>
          <p className="skill-items">Data Structures & Algorithms</p>
        </div>
        <div className="skill-card">
          <p className="skill-title">Soft Skills</p>
          <p className="skill-items">
            Teamwork · Leadership · Communication · Management · Creative &
            Analytical Thinking · Quick Learner
          </p>
        </div>
        <div className="skill-card">
          <p className="skill-title">Languages</p>
          <p className="skill-items">English · Hindi · Punjabi</p>
        </div>
      </div>
    </Section>
  );
};

export default Skills;



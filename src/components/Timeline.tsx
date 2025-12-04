import Section from "./Section";

const Timeline = () => {
  return (
    <Section
      id="about"
      title="Academic Journey"
      eyebrow="Education"
    >
      <div className="timeline">
        <div className="timeline-item">
          <div className="timeline-dot" />
          <div className="timeline-content">
            <p className="timeline-period">2023 – 2027</p>
            <h3>B.E. Computer Science & Engineering</h3>
            <p className="timeline-meta">
              Chandigarh University, Gharuan · CGPA: 7.62
            </p>
          </div>
        </div>
        <div className="timeline-item">
          <div className="timeline-dot" />
          <div className="timeline-content">
            <p className="timeline-period">2022 – 2023</p>
            <h3>Intermediate (CBSE)</h3>
            <p className="timeline-meta">
              Army Public School, Chandimandir · 69.8%
            </p>
          </div>
        </div>
        <div className="timeline-item">
          <div className="timeline-dot" />
          <div className="timeline-content">
            <p className="timeline-period">2020 – 2021</p>
            <h3>Matriculation (CBSE)</h3>
            <p className="timeline-meta">
              Army Public School, Chandimandir · 77%
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Timeline;



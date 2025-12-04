import Section from "./Section";

const Contact = () => {
  return (
    <Section
      id="contact"
      title="Let’s Build Something Impactful"
      eyebrow="Contact"
    >
      <div className="contact-layout">
        <div className="contact-intro">
          <p>
            I&apos;m currently looking for{" "}
            <strong>internship opportunities</strong> where I can contribute to
            IoT, AI‑driven safety systems, or full‑stack products—while learning
            from experienced teams.
          </p>
          <p>
            If you&apos;re building something that blends{" "}
            <strong>hardware, data and human safety</strong>, I&apos;d love to
            talk.
          </p>
          <div className="contact-details">
            <p>
              <span>Phone</span>
              <a href="tel:+919027403253">+91 90274 03253</a>
            </p>
            <p>
              <span>Email</span>
              <a href="mailto:mapawan1105@gmail.com">mapawan1105@gmail.com</a>
            </p>
            <p>
              <span>Location</span>
              <span>Patiala, India</span>
            </p>
            <p>
              <span>LinkedIn</span>
              <a
                href="https://www.linkedin.com/in/pawan-kumar-965b2619a/"
                target="_blank"
                rel="noreferrer"
              >
                View profile
              </a>
            </p>
            <p>
              <span>Instagram</span>
              <a
                href="https://www.instagram.com/p1_k._.11?igsh=MXZjOTRkenB5YTdjMg=="
                target="_blank"
                rel="noreferrer"
              >
                @p1_k._.11
              </a>
            </p>
            <p>
              <span>Snapchat</span>
              <a
                href="https://www.snapchat.com/add/btd_pawan1119?share_id=yTfqFxhXd70&locale=en-IN"
                target="_blank"
                rel="noreferrer"
              >
                @btd_pawan1119
              </a>
            </p>
          </div>
        </div>
        <form
          className="contact-form"
          onSubmit={(e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const data = new FormData(form);
            const subject = encodeURIComponent(
              `Collaboration opportunity from ${data.get("name") || "website"}`
            );
            const body = encodeURIComponent(
              `Name: ${data.get("name")}\nEmail: ${data.get(
                "email"
              )}\n\nMessage:\n${data.get("message")}`
            );
            window.location.href = `mailto:mapawan1105@gmail.com?subject=${subject}&body=${body}`;
          }}
        >
          <div className="field">
            <label htmlFor="name">Name</label>
            <input id="name" name="name" placeholder="Your name" required />
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="you@example.com"
              required
            />
          </div>
          <div className="field">
            <label htmlFor="message">How can I help?</label>
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="Share a brief about the role, project, or idea..."
              required
            />
          </div>
          <button type="submit" className="btn primary full">
            Send Message
          </button>
        </form>
      </div>
      <p className="footer-note">
        Designed & built in React · Inspired by human‑centered, AI‑enabled
        futures.
      </p>
    </Section>
  );
};

export default Contact;



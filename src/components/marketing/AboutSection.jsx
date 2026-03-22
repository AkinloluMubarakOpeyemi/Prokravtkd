import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import "./AboutSection.css";

const aboutHighlights = [
  "Respect is visible in every session, from bow-in to cool-down.",
  "Students build power, control, and confidence through repeated clean technique.",
  "Families get an academy environment that feels disciplined, safe, and aspirational.",
];

export default function AboutSection() {
  return (
    <section id="about" className="about-section">
      <Container>
        <SectionHeading
          eyebrow="About Us"
          title="A training culture built around discipline and care."
          description="We combine traditional Taekwondo values with modern coaching so students grow in confidence, fitness, and self-control."
        />
        <div className="about-section__layout">
          <div className="about-section__panel">
            <p>
              Students train in an environment that values respect, consistency, and steady
              personal growth. Every session is designed to feel structured, encouraging, and
              purposeful.
            </p>
            <div className="about-section__points">
              <div className="about-section__point">
                <strong>Clear instruction</strong>
                <span>Lessons are broken down into practical steps students can retain and apply.</span>
              </div>
              <div className="about-section__point">
                <strong>Character development</strong>
                <span>Confidence, focus, courtesy, and accountability matter as much as technique.</span>
              </div>
              <div className="about-section__point">
                <strong>Visible progress</strong>
                <span>Students see where they are, what comes next, and how to keep improving.</span>
              </div>
            </div>
          </div>

          <aside className="about-section__visual">
            <div className="about-section__image-card">
              <img
                src="/images/Dojan.jpg"
                alt="Focused martial arts training"
                className="about-section__image"
              />
              <div className="about-section__image-overlay">
                <span className="about-section__image-kicker">Dojo Atmosphere</span>
                <strong>Technique, focus, and discipline should feel visible before anyone reads the copy.</strong>
              </div>
            </div>

            <div className="about-section__list-card">
              {aboutHighlights.map((item) => (
                <div key={item} className="about-section__list-item">
                  <span className="about-section__list-mark" />
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}

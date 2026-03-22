import Container from "../ui/Container";
import Button from "../ui/Button";
import "./HeroSlider.css";

const pillars = [
  "Children, teens, and adults",
  "Structured belt progression",
  "Confidence, fitness, and discipline",
];

const programs = [
  { label: "Kids", age: "Ages 5-12" },
  { label: "Teens", age: "Ages 13-17" },
  { label: "Adults", age: "Beginner to advanced" },
];

export default function HeroSlider() {
  return (
    <section id="top" className="hero-slider">
      <Container>
        <div className="hero-slider__card">
          <div className="hero-slider__mesh hero-slider__mesh--blue" />
          <div className="hero-slider__mesh hero-slider__mesh--gold" />
          <div className="hero-slider__mesh hero-slider__mesh--red" />

          <div className="hero-slider__content">
            <div className="hero-slider__copy">
              <span className="hero-slider__brand-tag">Confidence. Control. Character.</span>

              <h1 className="hero-slider__title">
                Build confidence, discipline, and sharp technique at every stage.
              </h1>

              <p className="hero-slider__description">
                Prokrav Taekwondo Academy gives children, teens, and adults a focused training
                environment where every class feels structured, disciplined, and worth showing up for.
              </p>

              <div className="hero-slider__actions">
                <Button href="#programs">Explore Programs</Button>
                <Button href="#contact" variant="outline">
                  Book a Trial Class
                </Button>
              </div>

              <div className="hero-slider__pillars">
                {pillars.map((pillar) => (
                  <span key={pillar}>{pillar}</span>
                ))}
              </div>
            </div>

            <div className="hero-slider__showcase">
              <div className="hero-slider__badge">Now Enrolling</div>
              <div className="hero-slider__visual">
                <div className="hero-slider__visual-ring hero-slider__visual-ring--one" />
                <div className="hero-slider__visual-ring hero-slider__visual-ring--two" />
                <div className="hero-slider__visual-ring hero-slider__visual-ring--three" />
                <img
                  src="/images/tkd1.jpg"
                  alt="Taekwondo athlete in action"
                  className="hero-slider__athlete"
                />
              </div>

              <div className="hero-slider__panel hero-slider__panel--feature">
                <div className="hero-slider__panel-head">
                  <span className="hero-slider__panel-label">Programs</span>
                  <span className="hero-slider__panel-chip">Elite Coaching</span>
                </div>

                <strong className="hero-slider__feature-title">
                  Serious training energy with a clean academy structure.
                </strong>

                <div className="hero-slider__program-grid">
                  {programs.map((program) => (
                    <div key={program.label} className="hero-slider__program-card">
                      <span>{program.label}</span>
                      <strong>{program.age}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

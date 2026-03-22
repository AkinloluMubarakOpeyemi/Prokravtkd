import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import "./WhyTrainWithUs.css";

const reasons = [
  {
    title: "Certified instruction",
    text: "Students learn under coaches who emphasize technique quality, safety, and progression.",
  },
  {
    title: "Structured belt progression",
    text: "Every level has clear expectations so families and students understand the journey.",
  },
  {
    title: "Inclusive training environment",
    text: "Beginners, returning learners, and experienced athletes all have room to grow well.",
  },
  {
    title: "Focused class rhythm",
    text: "Warmups, drills, corrections, and guided practice are delivered with consistent pace.",
  },
];

export default function WhyTrainWithUs() {
  return (
    <section className="why-train">
      <Container>
        <div className="why-train__layout">
          <div className="why-train__lead">
            <SectionHeading
              eyebrow="Why Prokrav"
              title="Training that balances challenge with support."
              description="Students stay motivated because expectations are clear, coaching is personal, and milestones are celebrated."
            />
            <div className="why-train__feature why-train__feature--text">
              <div className="why-train__feature-copy">
                <span>Academy Standard</span>
                <strong>Every class should look serious, feel focused, and still remain welcoming.</strong>
                <p>
                  The structure, the coaching rhythm, and the atmosphere all work together so
                  students improve with confidence.
                </p>
              </div>
            </div>
          </div>

          <div className="why-train__chips">
            {reasons.map((reason) => (
              <div key={reason.title} className="why-train__chip">
                <strong>{reason.title}</strong>
                <span>{reason.text}</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

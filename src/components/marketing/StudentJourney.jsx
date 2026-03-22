import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import "./StudentJourney.css";

export default function StudentJourney() {
  return (
    <section id="journey" className="student-journey">
      <Container>
        <SectionHeading
          eyebrow="Journey"
          title="From first class to black belt mindset."
          description="Students begin with foundational movement, sharpen their technique, and build leadership through consistent practice."
        />
        <div className="student-journey__steps">
          <div className="student-journey__step">Start with fundamentals</div>
          <div className="student-journey__step">Advance through disciplined practice</div>
          <div className="student-journey__step">Lead with confidence and respect</div>
        </div>
      </Container>
    </section>
  );
}

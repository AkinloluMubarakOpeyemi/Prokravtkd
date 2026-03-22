import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import "./ProgressSystem.css";

export default function ProgressSystem() {
  return (
    <section className="progress-system">
      <Container>
        <SectionHeading
          eyebrow="Progress"
          title="A visible system that keeps students engaged."
          description="Attendance, skill mastery, and grading milestones can be surfaced in the future dashboard for students, instructors, and admins."
        />
        <div className="progress-system__panel">Dashboard-ready milestone tracking starts here.</div>
      </Container>
    </section>
  );
}

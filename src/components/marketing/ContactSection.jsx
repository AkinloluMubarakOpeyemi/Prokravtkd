import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Button from "../ui/Button";
import "./ContactSection.css";

export default function ContactSection() {
  return (
    <section id="contact" className="contact-section">
      <Container>
        <div className="contact-section__card">
          <SectionHeading
            eyebrow="Contact"
            title="Ready to start training?"
            description="Reach out for trial sessions, program details, or registration support."
          />
          <div className="contact-section__actions">
            <Button href="mailto:hello@prokravtaekwondo.com">Email Us</Button>
            <Button href={`https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER || "2348000000000"}`} variant="secondary">
              WhatsApp
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

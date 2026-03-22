import { motion } from "framer-motion";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Button from "../ui/Button";
import { PORTAL_CARDS } from "../../utils/constants";
import "./PortalAccess.css";

export default function PortalAccess() {
  return (
    <section id="portal" className="portal-access">
      <Container>
        <SectionHeading
          eyebrow="Portal Access"
          title="Dedicated access for students and instructors."
          description="Keep academy operations organized with clear entry points for learners and staff."
        />
        <div className="portal-access__grid">
          {PORTAL_CARDS.map((card, index) => (
            <motion.article
              key={card.role}
              className="portal-access__card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
            >
              <p className="portal-access__role">{card.role}</p>
              <h3 className="portal-access__title">{card.title}</h3>
              <p className="portal-access__description">{card.description}</p>
              <div className="portal-access__meta">
                <span>Secure academy access</span>
                <span>Role-based workspace</span>
              </div>
              <Button href="#contact" variant={index === 0 ? "primary" : "secondary"}>
                {card.action}
              </Button>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}

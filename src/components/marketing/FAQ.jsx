import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { FAQ_ITEMS } from "../../utils/constants";
import "./FAQ.css";

export default function FAQ() {
  return (
    <section id="faq" className="faq">
      <Container>
        <SectionHeading
          eyebrow="FAQ"
          title="Questions families and students often ask."
          description="A few helpful starting answers for new members considering the academy."
        />
        <div className="faq__list">
          {FAQ_ITEMS.map((item) => (
            <details key={item.question} className="faq__item">
              <summary className="faq__question">{item.question}</summary>
              <p className="faq__answer">{item.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

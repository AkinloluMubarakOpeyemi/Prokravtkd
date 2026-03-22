import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { TRAINING_CATEGORIES } from "../../utils/constants";
import "./TrainingCategories.css";

const programImages = {
  "Tiny Tigers": "/images/kids-tkd.jpg",
  "Teen Elite": "/images/tkd-2.jpg",
  "Adult Warriors": "/images/tkd-3.jpg",
};

export default function TrainingCategories() {
  return (
    <section id="programs" className="training-categories">
      <Container>
        <SectionHeading
          eyebrow="Programs"
          title="Classes for every stage of the journey."
          description="Each class category is designed around age, skill development, and consistent progression."
        />
        <div className="training-categories__grid">
          {TRAINING_CATEGORIES.map((item) => (
            <article key={item.title} className="training-categories__card">
              <div className="training-categories__image-wrap">
                <img
                  src={programImages[item.title]}
                  alt={item.title}
                  className="training-categories__image"
                />
              </div>
              <h3 className="training-categories__title">{item.title}</h3>
              <p className="training-categories__description">{item.description}</p>
              <div className="training-categories__tag">Martial arts pathway</div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

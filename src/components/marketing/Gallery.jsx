import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import "./Gallery.css";

const galleryItems = [
  {
    title: "Technical Drills",
    text: "Sharp repetition, balance work, and clean kicking mechanics.",
    image: "/images/technical-drills.jpg",
  },
  {
    title: "Belt Progression",
    text: "Milestones that students and families can see and celebrate.",
    image: "/images/belt-display.jpg",
  },
  {
    title: "Team Energy",
    text: "Shared rhythm, strong effort, and a culture that keeps everyone improving.",
    image: "/images/taekwondo-group.jpg",
  },
  {
    title: "Competition Focus",
    text: "Students grow through controlled sparring and confident performance.",
    image: "/images/competition-spirit.jpg",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="gallery">
      <Container>
        <SectionHeading
          eyebrow="Gallery"
          title="Training should look dynamic, disciplined, and alive."
          description="We turned the gallery into a proper visual section so the homepage already carries martial arts energy even before custom academy photos are added."
        />
        <div className="gallery__grid">
          {galleryItems.map((item) => (
            <article key={item.title} className="gallery__card">
              <img src={item.image} alt={item.title} className="gallery__image" />
              <div className="gallery__overlay">
                <span className="gallery__eyebrow">Academy Moment</span>
                <h3 className="gallery__title">{item.title}</h3>
                <p className="gallery__text">{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

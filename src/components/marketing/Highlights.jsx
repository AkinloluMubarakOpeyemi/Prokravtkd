import Container from "../ui/Container";
import "./Highlights.css";

const stats = [
  { label: "Active Students", value: "150+" },
  { label: "Weekly Sessions", value: "20" },
  { label: "Programs", value: "3" },
];

export default function Highlights() {
  return (
    <section className="highlights">
      <Container>
        <div className="highlights__grid">
          {stats.map((item) => (
            <div key={item.label} className="highlights__card">
              <p className="highlights__value">{item.value}</p>
              <p className="highlights__label">{item.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

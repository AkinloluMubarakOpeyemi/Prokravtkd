import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { collection, getDocs, limit, orderBy, query } from "firebase/firestore";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { db, hasFirebaseConfig } from "../../firebase/config";
import { STUDENT_SPOTLIGHT_FALLBACK } from "../../utils/constants";
import "./StudentSpotlight.css";

export default function StudentSpotlight() {
  const [students, setStudents] = useState(STUDENT_SPOTLIGHT_FALLBACK);
  const [status, setStatus] = useState(hasFirebaseConfig ? "loading" : "fallback");

  useEffect(() => {
    let cancelled = false;

    async function loadStudents() {
      if (!db) {
        setStatus("fallback");
        return;
      }

      try {
        const spotlightQuery = query(
          collection(db, "student_spotlights"),
          orderBy("createdAt", "desc"),
          limit(3),
        );
        const snapshot = await getDocs(spotlightQuery);

        if (!snapshot.empty && !cancelled) {
          const records = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }));
          setStudents(records);
          setStatus("live");
          return;
        }

        if (!cancelled) {
          setStatus("fallback");
        }
      } catch {
        if (!cancelled) {
          setStatus("fallback");
        }
      }
    }

    loadStudents();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="student-spotlight" className="student-spotlight">
      <Container>
        <SectionHeading
          eyebrow="Recognition"
          title="Students of the month deserve a proper spotlight."
          description="This section can pull directly from Firebase so your homepage always celebrates real academy progress."
        />
        <div className="student-spotlight__header">
          <p className="student-spotlight__status">
            {status === "live"
              ? "Live from Firebase"
              : "Showing sample spotlight cards until Firebase data is connected"}
          </p>
        </div>
        <div className="student-spotlight__grid">
          {students.map((student, index) => (
            <motion.article
              key={student.id || student.name}
              className="student-spotlight__card"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: index * 0.1 }}
            >
              <div className="student-spotlight__image-wrap">
                <img
                  src={student.image}
                  alt={student.name}
                  className="student-spotlight__image"
                />
              </div>
              <div className="student-spotlight__content">
                <p className="student-spotlight__month">{student.month || "Featured Student"}</p>
                <h3 className="student-spotlight__name">{student.name}</h3>
                <p className="student-spotlight__title">{student.title || "Student of the Month"}</p>
                <p className="student-spotlight__achievement">{student.achievement}</p>
                <div className="student-spotlight__rank">{student.rank || "Academy Member"}</div>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}

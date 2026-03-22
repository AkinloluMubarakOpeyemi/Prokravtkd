import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import Container from "../../components/ui/Container";
import "./LoginPage.css";

const roles = [
  {
    key: "student",
    title: "Student Login",
    description: "Access attendance, announcements, grading progress, and class updates.",
    path: "/dashboard/student",
  },
  {
    key: "instructor",
    title: "Instructor Login",
    description: "Manage academy classes, student notes, grading records, and teaching flow.",
    path: "/dashboard/instructor",
  },
];

export default function LoginPage() {
  const navigate = useNavigate();
  const auth = useContext(AuthContext);

  const handleRoleLogin = (role) => {
    auth?.login?.({ role });
    navigate(role.path);
  };

  return (
    <section className="login-page">
      <Container>
        <div className="login-page__shell">
          <p className="login-page__eyebrow">Portal Access</p>
          <h1 className="login-page__title">Choose your academy login</h1>
          <p className="login-page__description">
            Authentication can decide the final redirect later. For now, choose the role-based
            workspace you want to enter.
          </p>

          <div className="login-page__grid">
            {roles.map((role) => (
              <article key={role.key} className="login-page__card">
                <h2>{role.title}</h2>
                <p>{role.description}</p>
                <button type="button" onClick={() => handleRoleLogin(role)} className="login-page__button">
                  Continue
                </button>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

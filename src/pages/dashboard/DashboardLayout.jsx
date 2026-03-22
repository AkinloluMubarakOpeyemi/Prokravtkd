export default function DashboardLayout({ title, children }) {
  return (
    <section
      style={{
        padding: "3rem",
        maxWidth: "960px",
        margin: "0 auto",
      }}
    >
      <h1 style={{ marginTop: 0 }}>{title}</h1>
      <div style={{ color: "var(--text-light)" }}>{children}</div>
    </section>
  );
}

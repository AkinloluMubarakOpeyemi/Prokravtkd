import Navbar from "./Navbar";
import Footer from "./Footer";
import FloatingWhatsApp from "../ui/FloatingWhatsApp";
import "./Layout.css";

export default function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main className="layout-main">{children}</main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

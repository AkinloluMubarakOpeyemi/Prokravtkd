import HeroSlider from "../../components/marketing/HeroSlider";
import AboutSection from "../../components/marketing/AboutSection";
import TrainingCategories from "../../components/marketing/TrainingCategories";
import WhyTrainWithUs from "../../components/marketing/WhyTrainWithUs";
import StudentJourney from "../../components/marketing/StudentJourney";
import ProgressSystem from "../../components/marketing/ProgressSystem";
import Highlights from "../../components/marketing/Highlights";
import StudentSpotlight from "../../components/marketing/StudentSpotlight";
import Gallery from "../../components/marketing/Gallery";
import FAQ from "../../components/marketing/FAQ";
import ContactSection from "../../components/marketing/ContactSection";
import "./HomePage.css";

export default function HomePage() {
  return (
    <div className="home-page">
      <HeroSlider />
      <AboutSection />
      <TrainingCategories />
      <WhyTrainWithUs />
      <StudentJourney />
      <ProgressSystem />
      <Highlights />
      <StudentSpotlight />
      <Gallery />
      <FAQ />
      <ContactSection />
    </div>
  );
}

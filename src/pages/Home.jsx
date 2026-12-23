import CursorGlow from "../Components/CursorGlow";
import ContactSection from "../Components/home/ContactSection";
import ExpertiseSection from "../Components/home/ExpertiseSection";
import HeroSection from "../Components/home/HeroSection";
import SelectedWork from "../Components/home/SelectedWork";
import TestimonialsSection from "../Components/home/TestimonialsSection";


const Home = () => {
  return (
    <main>
      <HeroSection/>
      <TestimonialsSection/>
      <CursorGlow/>
      <SelectedWork/>
      <ExpertiseSection/>
      <ContactSection/>
    </main>
  );
};

export default Home;

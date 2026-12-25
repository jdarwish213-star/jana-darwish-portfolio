import CursorGlow from "../Components/CursorGlow";
import ContactSection from "../Components/home/ContactSection";
import ExpertiseSection from "../Components/home/ExpertiseSection";
import HeroSection from "../Components/home/HeroSection";
import ProcessSection from "../Components/home/ProcessSection";
import SelectedWork from "../Components/home/SelectedWork";
import ServicesSection from "../Components/home/ServicesSection";
import TestimonialsSection from "../Components/home/TestimonialsSection";



const Home = () => {
  return (
    <main>
      <HeroSection/>
      <TestimonialsSection/>
      <CursorGlow/>
      <SelectedWork/>
      <ExpertiseSection/>
      <ServicesSection/>
      <ProcessSection/>
      <ContactSection/>
      
    </main>
  );
};

export default Home;

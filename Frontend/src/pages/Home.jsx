
import { useRef } from "react";
import { Hero } from "../components/homecomponents/Hero";
import { CallbackForm } from "../components/homecomponents/CallbackForm";
import LLCFormationSteps from "../components/homecomponents/LLCFormationSteps";
import Testimonials from "../components/homecomponents/Testimonials";
import ServicesSection from "../components/homecomponents/ServicesSection";
import ContactForm from "../components/homecomponents/Contactform";
import PhotoDump from "../components/homecomponents/PhotoDump";
// import FloatingIcons from "../components/homecomponents/FloatingIcon";
import FoundersNote from "../components/homecomponents/FoundersNote";
import FAQ from "../components/homecomponents/FAQ";
import SocialMediaLinks from "../components/homecomponents/SocialMediaLinks";
import MissedOutSection from "../components/homecomponents/MissedOutSection";
import EventGallery from "../components/homecomponents/EventGallery";
import WorldMapSection from "../components/homecomponents/WorldMapSection";
import BusinessVideoSection from "../components/homecomponents/BusinessVideoSection";
import ToolsSoftwareSection from "../components/homecomponents/ToolsSoftwareSection";
import ImportStepsSection from "../components/homecomponents/ImportStepsSection";
import VideoLayout from "../components/homecomponents/VideoLayout";
import DelegationBanner from "../components/homecomponents/DeletgationBanner";

export const Home = () => {
  const servicesRef = useRef(null);

  const scrollToServices = () => {
    servicesRef.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Hero ko prop bhej diya */}
      <Hero onScrollToServices={scrollToServices} />

      <DelegationBanner />
      <CallbackForm />

      {/* Yehi pe scroll hoga */}
      <div ref={servicesRef}>
        <ServicesSection />
      </div>

      <VideoLayout />
      <LLCFormationSteps />
      <ImportStepsSection />
      <ToolsSoftwareSection />
      <BusinessVideoSection />
      <WorldMapSection />
      <EventGallery />
      <MissedOutSection />
      <FAQ />
      <FoundersNote />
      <SocialMediaLinks />
      {/* // <FloatingIcons/> */}
      <Testimonials />
      <PhotoDump />
      <ContactForm />
    </>
  );
};

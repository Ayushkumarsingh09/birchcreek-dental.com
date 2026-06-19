import { Hero } from "@/components/sections/Hero";
import { TrustCards } from "@/components/sections/TrustCards";
import { DoctorSpotlight } from "@/components/sections/DoctorSpotlight";
import { BirchCreekDifference } from "@/components/sections/BirchCreekDifference";
import { LifeStages } from "@/components/sections/LifeStages";
import { Membership } from "@/components/sections/Membership";
import { ComfortFirst } from "@/components/sections/ComfortFirst";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { Community } from "@/components/sections/Community";
import { OfficeGallery } from "@/components/sections/OfficeGallery";
import { PatientJourney } from "@/components/sections/PatientJourney";
import { InsuranceSection } from "@/components/sections/InsuranceSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustCards />
      <DoctorSpotlight />
      <BirchCreekDifference />
      <LifeStages />
      <Membership />
      <ComfortFirst />
      <Services />
      <Testimonials />
      <Community />
      <OfficeGallery />
      <PatientJourney />
      <InsuranceSection />
      <ContactSection />
      <FinalCTA />
    </>
  );
}

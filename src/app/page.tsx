import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import FloatingNav from "@/components/navigation/FloatingNav";
import CinematicHero from "@/components/hero/CinematicHero";
import HospitalGalleryCarousel from "@/components/gallery/HospitalGalleryCarousel";
import AboutSection from "@/components/marketing/AboutSection";
import WhyChooseUs from "@/components/marketing/WhyChooseUs";
import DoctorsSection from "@/components/marketing/DoctorsSection";
import TreatmentsSection from "@/components/marketing/TreatmentsSection";
import EmergencySection from "@/components/marketing/EmergencySection";
import PatientTimeline from "@/components/timeline/PatientTimeline";
import AIAssistant from "@/components/ai/AIAssistant";
import DepartmentsSection from "@/components/departments/DepartmentsSection";
import TestimonialsSection from "@/components/marketing/TestimonialsSection";
import HealthPackages from "@/components/marketing/HealthPackages";
import AppointmentBooking from "@/components/marketing/AppointmentBooking";
import NewsGalleryContact from "@/components/marketing/NewsGalleryContact";
import Footer from "@/components/footer/Footer";

export default function Home() {
  return (
    <SmoothScrollProvider>
      <FloatingNav />
      <main className="overflow-x-hidden">
        <CinematicHero />
        <HospitalGalleryCarousel />
        <AboutSection />
        <WhyChooseUs />
        <DoctorsSection />
        <TreatmentsSection />
        <EmergencySection />
        <PatientTimeline />
        <AIAssistant />
        <DepartmentsSection />
        <TestimonialsSection />
        <HealthPackages />
        <AppointmentBooking />
        <NewsGalleryContact />
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}

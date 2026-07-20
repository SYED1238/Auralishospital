import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import FloatingNav from "@/components/navigation/FloatingNav";
import CinematicHero from "@/components/hero/CinematicHero";
import HospitalGalleryCarousel from "@/components/gallery/HospitalGalleryCarousel";
import HomePortalHub from "@/components/home/HomePortalHub";
import WhyChooseUs from "@/components/marketing/WhyChooseUs";
import AIAssistant from "@/components/ai/AIAssistant";
import TestimonialsSection from "@/components/marketing/TestimonialsSection";
import AppointmentBooking from "@/components/marketing/AppointmentBooking";
import Footer from "@/components/footer/Footer";

export default function Home() {
  return (
    <SmoothScrollProvider>
      <FloatingNav />
      <main className="overflow-x-hidden">
        <CinematicHero />
        <HospitalGalleryCarousel />
        <HomePortalHub />
        <WhyChooseUs />
        <AIAssistant />
        <TestimonialsSection />
        <AppointmentBooking />
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}

import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import FloatingNav from "@/components/navigation/FloatingNav";
import TreatmentsSection from "@/components/marketing/TreatmentsSection";
import AppointmentBooking from "@/components/marketing/AppointmentBooking";
import Footer from "@/components/footer/Footer";

export default function TreatmentsPage() {
  return (
    <SmoothScrollProvider>
      <FloatingNav />
      <main className="overflow-x-hidden pt-12">
        {/* Page Banner Header */}
        <div className="pt-20 pb-8 px-4 sm:px-6 lg:px-8 text-center relative">
          <div className="max-w-[1400px] mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 bg-[#7AE582]/20 border border-[#7AE582]/40 text-[#181818] text-xs font-bold tracking-wider uppercase">
              <span>✦ Specialized Procedures Portal</span>
            </div>
          </div>
        </div>

        <TreatmentsSection />
        <div className="pt-12">
          <AppointmentBooking />
        </div>
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}

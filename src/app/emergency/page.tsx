import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import FloatingNav from "@/components/navigation/FloatingNav";
import EmergencySection from "@/components/marketing/EmergencySection";
import AppointmentBooking from "@/components/marketing/AppointmentBooking";
import Footer from "@/components/footer/Footer";

export default function EmergencyPage() {
  return (
    <SmoothScrollProvider>
      <FloatingNav />
      <main className="overflow-x-hidden pt-12">
        {/* Page Banner Header */}
        <div className="pt-20 pb-8 px-4 sm:px-6 lg:px-8 text-center relative">
          <div className="max-w-[1400px] mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 bg-[#FF8E8E]/20 border border-[#FF8E8E]/40 text-[#181818] text-xs font-bold tracking-wider uppercase">
              <span>✦ Level-1 Trauma & Rapid Response Portal</span>
            </div>
          </div>
        </div>

        <EmergencySection />
        <div className="pt-12">
          <AppointmentBooking />
        </div>
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}

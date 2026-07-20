import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import FloatingNav from "@/components/navigation/FloatingNav";
import NewsGalleryContact from "@/components/marketing/NewsGalleryContact";
import AppointmentBooking from "@/components/marketing/AppointmentBooking";
import Footer from "@/components/footer/Footer";

export default function ContactPage() {
  return (
    <SmoothScrollProvider>
      <FloatingNav />
      <main className="overflow-x-hidden pt-12">
        {/* Page Banner Header */}
        <div className="pt-20 pb-8 px-4 sm:px-6 lg:px-8 text-center relative">
          <div className="max-w-[1400px] mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 bg-[#A7D8FF]/20 border border-[#A7D8FF]/40 text-[#181818] text-xs font-bold tracking-wider uppercase">
              <span>✦ Patient Concierge & Contact Portal</span>
            </div>
          </div>
        </div>

        <NewsGalleryContact />
        <div className="pt-12">
          <AppointmentBooking />
        </div>
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}

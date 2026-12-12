import { MessageCircle } from "lucide-react";
import { VENUE_CONTACT_INFO } from "@/data/mockVenueData";

export function FloatingWhatsAppButton() {
  const prefilled = encodeURIComponent(
    "Hello Chida Event Centre Utako Desk, I would like to inquire about hall availability and rates."
  );

  return (
    <a
      href={`https://wa.me/${VENUE_CONTACT_INFO.whatsappNumber}?text=${prefilled}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Chida Event Centre on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#0F172A] border border-[#D4AF37]/70 px-4 py-3 text-xs sm:text-sm font-semibold text-white shadow-xl hover:bg-[#D4AF37] hover:text-[#0F172A] transition-all"
    >
      <MessageCircle className="h-4 w-4 text-[#D4AF37] group-hover:text-[#0F172A]" />
      <span>WhatsApp Event Desk</span>
    </a>
  );
}

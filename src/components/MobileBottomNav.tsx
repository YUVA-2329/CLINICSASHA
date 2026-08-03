import React from 'react';
import { CLINIC_CONFIG } from '../config/clinic';
import { Phone, MapPin, Calendar, Bot } from 'lucide-react';

interface MobileBottomNavProps {
  onOpenAppointmentModal: () => void;
  onOpenAIAssistant: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  onOpenAppointmentModal,
  onOpenAIAssistant,
}) => {
  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-3 md:hidden bg-white/90 backdrop-blur-xl border-t border-black/5 shadow-[0px_-10px_40px_rgba(10,25,47,0.06)]">
      {/* Call Button */}
      <a
        href={`tel:${CLINIC_CONFIG.phone}`}
        className="flex flex-col items-center justify-center text-[#44474d] hover:text-[#0d1c32] rounded-xl px-3 py-1 transition-colors w-20"
      >
        <Phone className="w-5 h-5 mb-1 text-[#055db6]" />
        <span className="text-[11px] font-semibold">Call</span>
      </a>

      {/* Directions */}
      <a
        href="https://maps.google.com/?q=Bagalur+Hosur"
        target="_blank"
        rel="noreferrer"
        className="flex flex-col items-center justify-center text-[#44474d] hover:text-[#0d1c32] rounded-xl px-3 py-1 transition-colors w-20"
      >
        <MapPin className="w-5 h-5 mb-1 text-[#055db6]" />
        <span className="text-[11px] font-semibold">Directions</span>
      </a>

      {/* AI Assistant */}
      <button
        onClick={onOpenAIAssistant}
        className="flex flex-col items-center justify-center text-[#44474d] hover:text-[#0d1c32] rounded-xl px-3 py-1 transition-colors w-20"
      >
        <Bot className="w-5 h-5 mb-1 text-[#055db6]" />
        <span className="text-[11px] font-semibold">AI Triage</span>
      </button>

      {/* Appointment CTA */}
      <button
        onClick={onOpenAppointmentModal}
        className="flex flex-col items-center justify-center text-[#055db6] bg-blue-50/90 rounded-2xl px-4 py-1.5 border border-blue-200 -translate-y-1 transition-transform w-24 cursor-pointer"
      >
        <Calendar className="w-5 h-5 mb-0.5 text-[#055db6]" />
        <span className="text-[11px] font-bold">Book Slot</span>
      </button>
    </nav>
  );
};

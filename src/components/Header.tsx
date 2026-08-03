import React from 'react';
import { CLINIC_CONFIG } from '../config/clinic';
import { Phone, Calendar, Play, Sparkles, Bot, Stethoscope, TestTube, FileText } from 'lucide-react';

interface HeaderProps {
  onOpenAppointmentModal: (doctorId?: string) => void;
  onOpenPatientPortal: () => void;
  onReplayIntro: () => void;
  activeSection: string;
  setActiveSection: (sec: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenAppointmentModal,
  onOpenPatientPortal,
  onReplayIntro,
  activeSection,
  setActiveSection,
}) => {
  return (
    <header className="hidden md:flex justify-between items-center w-full px-8 h-20 max-w-[1440px] mx-auto fixed top-0 left-0 right-0 z-50 glass-nav border-b border-black/5 shadow-xs transition-all duration-300">
      {/* Brand Identity */}
      <div 
        onClick={() => {
          setActiveSection('hero');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className="flex items-center gap-3 cursor-pointer group"
      >
        <img
          src={CLINIC_CONFIG.logo}
          alt={CLINIC_CONFIG.name}
          className="h-11 w-11 object-contain rounded-xl shadow-xs group-hover:scale-105 transition-transform"
        />
        <div>
          <span className="font-display text-2xl font-bold tracking-tight text-[#0d1c32] group-hover:text-[#055db6] transition-colors block leading-none">
            {CLINIC_CONFIG.name}
          </span>
          <span className="text-[10px] uppercase font-semibold text-[#75777e] tracking-widest block mt-0.5">
            Bagalur • Clinic & Lab
          </span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex items-center gap-7">
        <a
          href="#services"
          onClick={() => setActiveSection('services')}
          className={`font-semibold text-xs tracking-wide transition-colors ${
            activeSection === 'services' ? 'text-[#055db6]' : 'text-[#44474d] hover:text-[#0d1c32]'
          }`}
        >
          Services
        </a>

        <a
          href="#doctors"
          onClick={() => setActiveSection('doctors')}
          className={`font-semibold text-xs tracking-wide transition-colors ${
            activeSection === 'doctors' ? 'text-[#055db6]' : 'text-[#44474d] hover:text-[#0d1c32]'
          }`}
        >
          Specialists
        </a>

        <a
          href="#ai-assistant"
          onClick={() => setActiveSection('ai-assistant')}
          className="font-semibold text-xs tracking-wide transition-colors text-[#055db6] bg-[#65a1fe]/15 px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-[#65a1fe]/30 hover:bg-[#65a1fe]/25"
        >
          <Bot className="w-3.5 h-3.5" />
          <span>AI Symptom Triage</span>
        </a>

        <a
          href="#lab-pharmacy"
          onClick={() => setActiveSection('lab-pharmacy')}
          className={`font-semibold text-xs tracking-wide transition-colors ${
            activeSection === 'lab-pharmacy' ? 'text-[#055db6]' : 'text-[#44474d] hover:text-[#0d1c32]'
          }`}
        >
          Lab & Pharmacy
        </a>

        <button
          onClick={onOpenPatientPortal}
          className="font-semibold text-xs text-[#44474d] hover:text-[#0d1c32] transition-colors flex items-center gap-1 cursor-pointer"
        >
          <FileText className="w-3.5 h-3.5 text-[#055db6]" />
          <span>Patient Portal</span>
        </button>

        <a
          href="#contact"
          onClick={() => setActiveSection('contact')}
          className={`font-semibold text-xs tracking-wide transition-colors ${
            activeSection === 'contact' ? 'text-[#055db6]' : 'text-[#44474d] hover:text-[#0d1c32]'
          }`}
        >
          Contact
        </a>
      </nav>

      {/* Action Controls */}
      <div className="flex items-center gap-3">
        {/* Replay 3s Intro */}
        <button
          onClick={onReplayIntro}
          className="p-2.5 rounded-full bg-white/80 border border-black/10 text-[#44474d] hover:text-[#0d1c32] hover:bg-white shadow-2xs transition-all flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
          title="Replay 3-Second Medical Intro Shader"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#055db6]" />
          <span className="hidden xl:inline">3s Intro</span>
        </button>

        {/* Emergency Call Button */}
        <a
          href={`tel:${CLINIC_CONFIG.emergencyPhone}`}
          className="hidden lg:flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-red-50 text-red-700 text-xs font-semibold border border-red-200 hover:bg-red-100 transition-colors"
        >
          <Phone className="w-3.5 h-3.5" />
          <span>Emergency 24/7</span>
        </a>

        {/* Book Appointment CTA */}
        <button
          onClick={() => onOpenAppointmentModal()}
          className="bg-[#0d1c32] text-white hover:bg-[#055db6] transition-all duration-200 font-semibold text-xs px-5 py-2.5 rounded-full flex items-center gap-2 shadow-sm hover:shadow-md cursor-pointer"
        >
          <Calendar className="w-4 h-4" />
          <span>Book Appointment</span>
        </button>
      </div>
    </header>
  );
};

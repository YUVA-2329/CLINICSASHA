import React from 'react';
import { CLINIC_CONFIG } from '../config/clinic';
import { Calendar, Phone, ArrowRight, ShieldCheck, MapPin, Clock, Star, Activity } from 'lucide-react';

interface HeroSectionProps {
  onOpenAppointmentModal: () => void;
  onOpenAIAssistant: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenAppointmentModal,
  onOpenAIAssistant,
}) => {
  return (
    <section className="relative min-h-[90vh] md:min-h-[85vh] flex items-center justify-center overflow-hidden bg-[#f8f9fa] pt-20 md:pt-24 pb-12">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <div
          className="bg-cover bg-center bg-no-repeat w-full h-full opacity-40 scale-105 transition-transform duration-10000"
          style={{ backgroundImage: `url('${CLINIC_CONFIG.heroBg}')` }}
        />
        {/* Ivory & Soft Navy Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#f8f9fa]/85 via-[#f8f9fa]/50 to-[#f8f9fa]" />
      </div>

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Left Hero Text Column */}
        <div className="w-full md:w-3/5 text-center md:text-left">
          {/* Location & Status Pill */}
          <div className="inline-flex flex-wrap items-center justify-center md:justify-start gap-2.5 px-4 py-1.5 mb-6 rounded-full bg-white/80 backdrop-blur-md border border-black/5 shadow-xs">
            <span className="flex items-center gap-1.5 text-xs font-semibold text-[#00468c]">
              <MapPin className="w-3.5 h-3.5 text-[#055db6]" />
              {CLINIC_CONFIG.location}
            </span>
            <span className="hidden sm:inline text-gray-300">•</span>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              Open Today ({CLINIC_CONFIG.hoursWeekdays})
            </span>
          </div>

          {/* Main Display Headline */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[68px] text-[#0d1c32] font-bold leading-[1.1] mb-6 tracking-tight">
            Healthcare built <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0d1c32] via-[#055db6] to-[#0090af]">
              around you.
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-[#44474d] mb-8 max-w-xl mx-auto md:mx-0 leading-relaxed">
            {CLINIC_CONFIG.tagline} Experience high-precision diagnostics, general physician consultations, and specialized maternal & pediatric care right here in Bagalur.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 mb-10">
            <button
              onClick={onOpenAppointmentModal}
              className="w-full sm:w-auto bg-[#0d1c32] text-white hover:bg-[#055db6] transition-all duration-300 font-semibold text-sm px-8 py-4 rounded-full flex items-center justify-center gap-2.5 shadow-lg hover:shadow-xl hover:-translate-y-0.5 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={`tel:${CLINIC_CONFIG.phone}`}
              className="w-full sm:w-auto glass-panel text-[#0d1c32] hover:bg-white transition-all font-semibold text-sm px-7 py-4 rounded-full flex items-center justify-center gap-2.5 border border-black/10 cursor-pointer"
            >
              <Phone className="w-4 h-4 text-[#055db6]" />
              <span>Call Clinic ({CLINIC_CONFIG.phone})</span>
            </a>
          </div>

          {/* Trust Highlights */}
          <div className="pt-4 border-t border-black/5 flex flex-wrap items-center justify-center md:justify-start gap-6 text-xs text-[#75777e] font-medium">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>NABL Standard Diagnostic Lab</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#055db6]" />
              <span>Zero Waiting Tele-Consultations</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-[#055db6]" />
              <span>24/7 First Aid & Ambulance</span>
            </div>
          </div>
        </div>

        {/* Right Feature Card Visual */}
        <div className="w-full md:w-2/5 flex flex-col items-center">
          <div className="glass-panel p-6 rounded-3xl w-full max-w-md shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-100 rounded-full blur-3xl opacity-60 pointer-events-none"></div>

            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#0d1c32] text-white flex items-center justify-center font-bold text-xl shadow-md">
                  A
                </div>
                <div>
                  <h3 className="font-bold text-base text-[#0d1c32]">{CLINIC_CONFIG.name}</h3>
                  <p className="text-xs text-[#75777e]">Bagalur Health Hub</p>
                </div>
              </div>

              <div className="flex items-center gap-1 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                <span className="text-xs font-bold text-amber-900">4.9 / 5.0</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white/80 border border-black/5 mb-4">
              <div className="flex justify-between items-center text-xs text-[#44474d] mb-2 font-medium">
                <span>Today's Doctor Availability</span>
                <span className="text-emerald-600 font-bold">5 Specialists On Duty</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs py-1.5 border-b border-gray-100">
                  <span className="font-semibold text-[#0d1c32]">Dr. Ananya Sharma (General Medicine)</span>
                  <span className="text-[11px] bg-blue-50 text-blue-700 font-semibold px-2 py-0.5 rounded-full">Slots Open</span>
                </div>
                <div className="flex justify-between items-center text-xs py-1.5 border-b border-gray-100">
                  <span className="font-semibold text-[#0d1c32]">Dr. Rajesh Venkat (Pediatrics)</span>
                  <span className="text-[11px] bg-blue-50 text-blue-700 font-semibold px-2 py-0.5 rounded-full">Slots Open</span>
                </div>
                <div className="flex justify-between items-center text-xs py-1.5">
                  <span className="font-semibold text-[#0d1c32]">Dr. Meera Nambiar (Gynecology)</span>
                  <span className="text-[11px] bg-emerald-50 text-emerald-700 font-semibold px-2 py-0.5 rounded-full">Evening OPD</span>
                </div>
              </div>
            </div>

            {/* Smart Assistant Card */}
            <div
              onClick={onOpenAIAssistant}
              className="p-4 rounded-2xl bg-gradient-to-r from-[#0d1c32] to-[#055db6] text-white cursor-pointer hover:shadow-lg transition-all group"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-300 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                  AI Health Assistant
                </span>
                <ArrowRight className="w-4 h-4 text-cyan-300 group-hover:translate-x-1 transition-transform" />
              </div>
              <p className="text-xs text-white/90">
                Not sure which specialist you need? Describe your symptoms for instant AI triage & advice.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

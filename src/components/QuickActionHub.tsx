import React from 'react';
import { Stethoscope, Pill, TestTube, Bot, ArrowRight, ShieldCheck, HeartPulse } from 'lucide-react';

interface QuickActionHubProps {
  onOpenAppointmentModal: () => void;
  onOpenAIAssistant: () => void;
  onSelectTab: (tab: string) => void;
}

export const QuickActionHub: React.FC<QuickActionHubProps> = ({
  onOpenAppointmentModal,
  onOpenAIAssistant,
  onSelectTab,
}) => {
  return (
    <div id="services" className="w-full bg-[#f3f4f5] border-y border-black/5 py-8 sticky top-0 md:top-20 z-40 backdrop-blur-md bg-opacity-95">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-wrap justify-center md:justify-between items-center gap-6">
        {/* Title Badge */}
        <div className="hidden lg:flex flex-col">
          <span className="text-xs font-bold uppercase tracking-wider text-[#055db6]">Quick Services</span>
          <span className="font-display text-lg font-bold text-[#0d1c32]">Asha Clinic Hub</span>
        </div>

        {/* Action Tiles */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
          {/* Doctor Consultation */}
          <div
            onClick={() => onOpenAppointmentModal()}
            className="flex items-center gap-3 bg-white px-5 py-3 rounded-2xl shadow-xs hover:shadow-md transition-all cursor-pointer border border-black/5 group hover:-translate-y-0.5"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#055db6] flex items-center justify-center group-hover:bg-[#055db6] group-hover:text-white transition-colors">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-xs text-[#0d1c32]">Consultation</p>
              <p className="text-[11px] text-[#75777e]">In-Clinic & Video</p>
            </div>
          </div>

          {/* Pharmacy & Prescriptions */}
          <div
            onClick={() => {
              onSelectTab('pharmacy');
              const el = document.getElementById('lab-pharmacy');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex items-center gap-3 bg-white px-5 py-3 rounded-2xl shadow-xs hover:shadow-md transition-all cursor-pointer border border-black/5 group hover:-translate-y-0.5"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <Pill className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-xs text-[#0d1c32]">Pharmacy</p>
              <p className="text-[11px] text-[#75777e]">Medicines & Delivery</p>
            </div>
          </div>

          {/* Lab Tests */}
          <div
            onClick={() => {
              onSelectTab('lab');
              const el = document.getElementById('lab-pharmacy');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex items-center gap-3 bg-white px-5 py-3 rounded-2xl shadow-xs hover:shadow-md transition-all cursor-pointer border border-black/5 group hover:-translate-y-0.5"
          >
            <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-800 flex items-center justify-center group-hover:bg-cyan-700 group-hover:text-white transition-colors">
              <TestTube className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-xs text-[#0d1c32]">Lab Diagnostics</p>
              <p className="text-[11px] text-[#75777e]">Sample Collection</p>
            </div>
          </div>

          {/* AI Symptom Triage */}
          <div
            onClick={onOpenAIAssistant}
            className="flex items-center gap-3 bg-gradient-to-r from-[#0d1c32] to-[#055db6] text-white px-5 py-3 rounded-2xl shadow-sm hover:shadow-md transition-all cursor-pointer group hover:-translate-y-0.5"
          >
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-cyan-300">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-xs">AI Symptom Triage</p>
              <p className="text-[11px] text-white/80">Instant Assessment</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

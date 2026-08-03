import React from 'react';
import { CLINIC_CONFIG } from '../config/clinic';
import { Star, CheckCircle, ShieldCheck, Heart, Award, Sparkles } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 px-6 md:px-12 max-w-[1440px] mx-auto">
      <div className="flex flex-col md:flex-row items-center gap-16">
        {/* Left Column: Hotlinked Doctor Image & Floating Rating Badge */}
        <div className="w-full md:w-1/2 relative">
          <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative border border-black/5">
            <img
              src={CLINIC_CONFIG.doctorConsult}
              alt="Doctor Consultation at Asha Clinic"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d1c32]/50 via-transparent to-transparent"></div>
          </div>

          {/* Floating Glass Rating Card */}
          <div className="absolute -bottom-6 -right-6 glass-panel p-6 rounded-2xl w-64 hidden sm:block shadow-xl border border-white/60">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-500 shadow-xs border border-amber-200">
                <Star className="w-6 h-6 fill-amber-400" />
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#0d1c32] leading-none">4.9 / 5.0</p>
                <p className="text-xs font-semibold text-[#75777e] mt-1">1,200+ Verified Reviews</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Values & Narrative */}
        <div className="w-full md:w-1/2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#055db6] bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200 inline-block mb-3">
            Clinical Excellence in Bagalur
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-[#0d1c32] tracking-tight mb-6">
            Healthcare with a human touch.
          </h2>
          <p className="text-base text-[#44474d] mb-6 leading-relaxed">
            At Asha Clinic, we bridge the gap between advanced medical science and compassionate care. Our modern facility in Bagalur is designed to provide a calming, efficient clinical experience from the moment you walk through our doors.
          </p>
          <p className="text-base text-[#44474d] mb-8 leading-relaxed">
            We believe in treating the individual, not just managing symptoms. Our dedicated team of specialists ensures you receive prompt attention in a clean, state-of-the-art environment built on clinical clarity.
          </p>

          <ul className="space-y-4 mb-8">
            <li className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-[#055db6] shrink-0" />
              <span className="font-semibold text-sm text-[#0d1c32]">Experienced Medical Board & Specialists</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-[#055db6] shrink-0" />
              <span className="font-semibold text-sm text-[#0d1c32]">Modern NABL Diagnostic & Blood Testing Lab</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-[#055db6] shrink-0" />
              <span className="font-semibold text-sm text-[#0d1c32]">Patient-First Approach & Transparent Consultations</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

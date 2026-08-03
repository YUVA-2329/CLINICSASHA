import React, { useState } from 'react';
import { DOCTORS } from '../data/clinicData';
import { Doctor } from '../types';
import { Star, Calendar, Clock, Video, Award, CheckCircle, ArrowRight } from 'lucide-react';

interface DoctorSectionProps {
  onSelectDoctor: (doctor: Doctor) => void;
  onOpenAppointmentModal: (doctorId?: string) => void;
}

export const DoctorSection: React.FC<DoctorSectionProps> = ({
  onSelectDoctor,
  onOpenAppointmentModal,
}) => {
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('All');

  const specialties = ['All', 'General Physician', 'Pediatrician', 'Gynecologist', 'Orthopedic', 'Dermatologist'];

  const filteredDoctors = DOCTORS.filter((doc) => {
    if (selectedSpecialty === 'All') return true;
    return doc.specialty.toLowerCase().includes(selectedSpecialty.toLowerCase());
  });

  return (
    <section id="doctors" className="py-20 px-6 md:px-12 max-w-[1440px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#055db6] bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200 inline-block mb-3">
            Experienced Medical Team
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-[#0d1c32] tracking-tight">
            Consult Our Specialists
          </h2>
          <p className="text-sm md:text-base text-[#44474d] mt-2 max-w-2xl">
            Trusted doctors delivering personalized, patient-centric healthcare with modern diagnostic precision in Bagalur.
          </p>
        </div>

        {/* Specialty Filters */}
        <div className="flex flex-wrap gap-2 mt-6 md:mt-0">
          {specialties.map((spec) => (
            <button
              key={spec}
              onClick={() => setSelectedSpecialty(spec)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                selectedSpecialty === spec
                  ? 'bg-[#0d1c32] text-white shadow-sm'
                  : 'bg-white text-[#44474d] hover:bg-gray-100 border border-black/5'
              }`}
            >
              {spec}
            </button>
          ))}
        </div>
      </div>

      {/* Doctor Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredDoctors.map((doc) => (
          <div
            key={doc.id}
            className="glass-panel rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300 border border-black/5 flex flex-col justify-between group"
          >
            <div>
              {/* Doctor Header & Image */}
              <div className="relative aspect-[4/3] bg-gradient-to-t from-[#0d1c32]/80 via-transparent to-transparent overflow-hidden">
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-[#0d1c32] shadow-xs flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                  <span>{doc.rating}</span>
                  <span className="text-[#75777e] text-[10px]">({doc.reviewCount})</span>
                </div>

                <div className="absolute top-4 right-4 bg-emerald-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>
                  In Clinic Today
                </div>

                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <p className="text-xs font-semibold text-cyan-300">{doc.qualification}</p>
                  <h3 className="font-display text-xl font-bold text-white leading-tight">{doc.name}</h3>
                </div>
              </div>

              {/* Body Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[#055db6] bg-blue-50 px-2.5 py-1 rounded-lg">
                    {doc.specialty}
                  </span>
                  <span className="text-xs font-semibold text-[#75777e] flex items-center gap-1">
                    <Award className="w-3.5 h-3.5 text-[#055db6]" />
                    {doc.experience}
                  </span>
                </div>

                <p className="text-xs text-[#44474d] line-clamp-2 mb-4 leading-relaxed">
                  {doc.about}
                </p>

                {/* Available Slots Preview */}
                <div className="mb-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#75777e] mb-2 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#055db6]" /> Next Available Slots
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {doc.slots.slice(0, 3).map((slot) => (
                      <span
                        key={slot}
                        className="text-[11px] font-medium bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md text-[#0d1c32]"
                      >
                        {slot}
                      </span>
                    ))}
                    {doc.slots.length > 3 && (
                      <span className="text-[11px] font-medium text-[#055db6] px-1 py-1">
                        +{doc.slots.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Fee & Action */}
            <div className="px-6 pb-6 pt-2 border-t border-black/5 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-[#75777e] font-semibold uppercase block">Consultation Fee</span>
                <span className="font-bold text-lg text-[#0d1c32]">₹{doc.fee}</span>
              </div>

              <button
                onClick={() => {
                  onSelectDoctor(doc);
                  onOpenAppointmentModal(doc.id);
                }}
                className="bg-[#0d1c32] text-white hover:bg-[#055db6] transition-colors font-semibold text-xs px-5 py-2.5 rounded-full flex items-center gap-1.5 shadow-xs cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Slot</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

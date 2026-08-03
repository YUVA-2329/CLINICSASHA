import React, { useState } from 'react';
import { IntroShader } from '../components/IntroShader';
import { Header } from '../components/Header';
import { HeroSection } from '../components/HeroSection';
import { QuickActionHub } from '../components/QuickActionHub';
import { DoctorSection } from '../components/DoctorSection';
import { AIHealthAssistant } from '../components/AIHealthAssistant';
import { LabAndPharmacySection } from '../components/LabAndPharmacySection';
import { AboutSection } from '../components/AboutSection';
import { ContactAndLocationSection } from '../components/ContactAndLocationSection';
import { AppointmentModal } from '../components/AppointmentModal';
import { MobileBottomNav } from '../components/MobileBottomNav';
import { CLINIC_CONFIG } from '../config/clinic';
import { Doctor, Appointment } from '../types';
import { Sparkles, Phone, MapPin, Heart } from 'lucide-react';

export default function Home() {
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [activeLabSubTab, setActiveLabSubTab] = useState<string>('lab');

  // Modal States
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState<boolean>(false);
  const [preSelectedDoctorId, setPreSelectedDoctorId] = useState<string | undefined>(undefined);
  // removed isPatientPortalOpen state

  const [appointmentsList, setAppointmentsList] = useState<Appointment[]>([]);

  const handleBookingSuccess = (newApp: Appointment) => {
    setAppointmentsList((prev) => [newApp, ...prev]);
  };

  const handleOpenAppointmentModal = (docId?: string) => {
    setPreSelectedDoctorId(docId);
    setIsAppointmentModalOpen(true);
  };

  const handleOpenAIAssistant = () => {
    setActiveSection('ai-assistant');
    const el = document.getElementById('ai-assistant');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#191c1d] relative font-sans flex flex-col selection:bg-[#65a1fe]/30 selection:text-[#003670]">
      {/* 3-Second Medical Intro Shader */}
      {showIntro && (
        <IntroShader
          onComplete={() => setShowIntro(false)}
        />
      )}

      {/* Main App Layout */}
      {!showIntro && (
        <>
          {/* Header */}
          <Header
            onOpenAppointmentModal={handleOpenAppointmentModal}
            onOpenPatientPortal={() => {}}
            onReplayIntro={() => setShowIntro(true)}
            activeSection={activeSection}
            setActiveSection={setActiveSection}
          />

          {/* Main Body */}
          <main className="flex-grow pb-24 md:pb-12">
            <HeroSection
              onOpenAppointmentModal={() => handleOpenAppointmentModal()}
              onOpenAIAssistant={handleOpenAIAssistant}
            />

            <QuickActionHub
              onOpenAppointmentModal={() => handleOpenAppointmentModal()}
              onOpenAIAssistant={handleOpenAIAssistant}
              onSelectTab={(tab) => setActiveLabSubTab(tab)}
            />

            <DoctorSection
              onSelectDoctor={(doc: Doctor) => setPreSelectedDoctorId(doc.id)}
              onOpenAppointmentModal={handleOpenAppointmentModal}
            />

            <AIHealthAssistant
              onOpenAppointmentModal={handleOpenAppointmentModal}
            />

            <LabAndPharmacySection
              activeSubTab={activeLabSubTab}
              setActiveSubTab={setActiveLabSubTab}
            />

            <AboutSection />

            <ContactAndLocationSection />
          </main>

          {/* Footer */}
          <footer className="bg-[#0d1c32] text-white py-12 px-6 md:px-12 border-t border-white/10">
            <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 pb-8 border-b border-white/10 text-xs">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <img src={CLINIC_CONFIG.logo} alt="Asha Clinic Logo" className="w-9 h-9 object-contain" />
                  <span className="font-display text-xl font-bold">{CLINIC_CONFIG.name}</span>
                </div>
                <p className="text-white/70 leading-relaxed mb-3">
                  {CLINIC_CONFIG.tagline} Trusted clinical diagnostic center and multi-specialty care in Bagalur.
                </p>
                <div className="flex items-center gap-1.5 text-cyan-300 font-semibold">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{CLINIC_CONFIG.location}</span>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-sm text-cyan-300 uppercase tracking-wider mb-3">Specialties</h4>
                <ul className="space-y-2 text-white/80">
                  <li>General Medicine & Diabetology</li>
                  <li>Pediatrics & Child Care</li>
                  <li>Obstetrics & Gynecology</li>
                  <li>Orthopedics & Joint Care</li>
                  <li>Dermatology & Cosmetology</li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-sm text-cyan-300 uppercase tracking-wider mb-3">Patient Services</h4>
                <ul className="space-y-2 text-white/80">
                  <li className="cursor-pointer hover:text-white" onClick={() => handleOpenAppointmentModal()}>Doctor Slot Booking</li>
                  <li className="cursor-pointer hover:text-white" onClick={() => handleOpenAIAssistant()}>AI Symptom Triage</li>
                  <li className="cursor-pointer hover:text-white" onClick={() => {}}>Digital Lab Reports</li>
                  <li className="cursor-pointer hover:text-white" onClick={() => setActiveLabSubTab('pharmacy')}>Pharmacy Home Delivery</li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-sm text-cyan-300 uppercase tracking-wider mb-3">Emergency Contact</h4>
                <p className="text-white/80 mb-2">24/7 Casualty & First Aid Assistance</p>
                <a href={`tel:${CLINIC_CONFIG.emergencyPhone}`} className="text-base font-bold text-red-400 block mb-2">
                  {CLINIC_CONFIG.emergencyPhone}
                </a>
                <span className="text-[11px] text-white/60 block">Bagalur Main Road, Near Bus Stand</span>
              </div>
            </div>

            <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between text-xs text-white/60 gap-4">
              <p>© {new Date().getFullYear()} ASHA CLINIC Bagalur. All rights reserved.</p>
              <div className="flex items-center gap-2">
                <span>Care you can trust. Close to home.</span>
                <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400 inline" />
              </div>
            </div>
          </footer>

          {/* Modals & Mobile Nav */}
          <AppointmentModal
            isOpen={isAppointmentModalOpen}
            onClose={() => setIsAppointmentModalOpen(false)}
            preSelectedDoctorId={preSelectedDoctorId}
            onBookingSuccess={handleBookingSuccess}
          />

          <MobileBottomNav
            onOpenAppointmentModal={() => handleOpenAppointmentModal()}
            onOpenAIAssistant={handleOpenAIAssistant}
          />
        </>
      )}
    </div>
  );
}

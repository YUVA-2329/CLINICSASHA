import React, { useState, useEffect } from 'react';
import { DOCTORS } from '../data/clinicData';
import { Doctor, Appointment } from '../types';
import { X, Calendar, Clock, CheckCircle2, User, Phone, Mail, FileText, QrCode, Download, ShieldCheck, Video, MapPin } from 'lucide-react';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedDoctorId?: string;
  onBookingSuccess: (appointment: Appointment) => void;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  onClose,
  preSelectedDoctorId,
  onBookingSuccess,
}) => {
  const [step, setStep] = useState<number>(1);
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>(preSelectedDoctorId || DOCTORS[0].id);
  const [visitType, setVisitType] = useState<'In-Clinic' | 'Video Teleconsult'>('In-Clinic');
  const [bookingDate, setBookingDate] = useState<string>('2026-08-03');
  const [selectedSlot, setSelectedSlot] = useState<string>('10:30 AM');
  
  // Patient details state
  const [patientName, setPatientName] = useState<string>('');
  const [patientPhone, setPatientPhone] = useState<string>('');
  const [patientEmail, setPatientEmail] = useState<string>('');
  const [patientAge, setPatientAge] = useState<number>(30);
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [symptoms, setSymptoms] = useState<string>('');

  const [confirmedBooking, setConfirmedBooking] = useState<Appointment | null>(null);

  useEffect(() => {
    if (step === 3 && confirmedBooking) {
      const timer = setTimeout(() => {
        const message = `*New Appointment Request*\n\n*Name:* ${confirmedBooking.patientName}\n*Phone:* ${confirmedBooking.patientPhone}\n*Date:* ${confirmedBooking.date}\n*Time:* ${confirmedBooking.timeSlot}\n*Doctor:* ${confirmedBooking.doctorName}\n*Booking ID:* ${confirmedBooking.bookingCode}`;
        const url = `https://wa.me/919741893958?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
      }, 6000);
      return () => clearTimeout(timer);
    }
  }, [step, confirmedBooking]);

  if (!isOpen) return null;

  const currentDoctor = DOCTORS.find((d) => d.id === selectedDoctorId) || DOCTORS[0];

  const handleCompleteBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName || !patientPhone) {
      alert('Please enter Patient Name and Phone Number');
      return;
    }

    const bookingCode = `ASHA-${Math.floor(100000 + Math.random() * 900000)}`;
    const newAppointment: Appointment = {
      id: `app-${Date.now()}`,
      patientName,
      patientPhone,
      patientEmail,
      patientAge,
      gender,
      doctorId: currentDoctor.id,
      doctorName: currentDoctor.name,
      specialty: currentDoctor.specialty,
      date: bookingDate,
      timeSlot: selectedSlot,
      type: visitType,
      symptoms: symptoms || 'General Checkup',
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
      bookingCode,
    };

    setConfirmedBooking(newAppointment);
    onBookingSuccess(newAppointment);
    setStep(3); // Confirmation Step
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-black/10 flex flex-col relative animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="p-6 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white/95 backdrop-blur-md z-10">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#055db6] bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
              {step === 3 ? 'Booking Confirmed' : `Step ${step} of 2`}
            </span>
            <h3 className="font-display text-xl font-bold text-[#0d1c32] mt-1">
              {step === 3 ? 'Your Appointment Pass' : 'Book Medical Appointment'}
            </h3>
          </div>

          <button
            onClick={() => {
              setStep(1);
              setConfirmedBooking(null);
              onClose();
            }}
            className="p-2 rounded-full hover:bg-gray-100 text-[#75777e] hover:text-[#0d1c32] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {step === 1 && (
            <div className="space-y-6">
              {/* Doctor Choice */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#75777e] mb-2">
                  Select Specialist Doctor
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {DOCTORS.map((doc) => (
                    <div
                      key={doc.id}
                      onClick={() => setSelectedDoctorId(doc.id)}
                      className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center gap-3 ${
                        selectedDoctorId === doc.id
                          ? 'border-[#055db6] bg-blue-50/60 shadow-xs'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <img src={doc.image} alt={doc.name} className="w-12 h-12 rounded-xl object-cover" />
                      <div>
                        <p className="font-bold text-xs text-[#0d1c32]">{doc.name}</p>
                        <p className="text-[11px] text-[#055db6]">{doc.specialty}</p>
                        <p className="text-[10px] text-[#75777e]">Fee: ₹{doc.fee}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Consultation Type */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#75777e] mb-2">
                  Consultation Mode
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setVisitType('In-Clinic')}
                    className={`p-3 rounded-2xl border font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all ${
                      visitType === 'In-Clinic'
                        ? 'bg-[#0d1c32] text-white border-[#0d1c32] shadow-xs'
                        : 'bg-white text-[#44474d] border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <MapPin className="w-4 h-4" />
                    <span>In-Clinic Visit (Bagalur)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setVisitType('Video Teleconsult')}
                    className={`p-3 rounded-2xl border font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all ${
                      visitType === 'Video Teleconsult'
                        ? 'bg-[#0d1c32] text-white border-[#0d1c32] shadow-xs'
                        : 'bg-white text-[#44474d] border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <Video className="w-4 h-4" />
                    <span>Video Teleconsultation</span>
                  </button>
                </div>
              </div>

              {/* Date & Slot Picker */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#75777e] mb-2">
                    Select Date
                  </label>
                  <input
                    type="date"
                    value={bookingDate}
                    min="2026-08-02"
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full p-3 rounded-2xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-[#055db6]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#75777e] mb-2">
                    Available Time Slot
                  </label>
                  <select
                    value={selectedSlot}
                    onChange={(e) => setSelectedSlot(e.target.value)}
                    className="w-full p-3 rounded-2xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-[#055db6]"
                  >
                    {currentDoctor.slots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Next Step CTA */}
              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-full bg-[#0d1c32] text-white hover:bg-[#055db6] transition-colors py-3.5 rounded-2xl font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <span>Continue to Patient Details</span>
              </button>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handleCompleteBooking} className="space-y-4">
              {/* Summary Header */}
              <div className="p-3.5 rounded-2xl bg-blue-50/70 border border-blue-100 flex items-center justify-between text-xs">
                <div>
                  <p className="font-bold text-[#0d1c32]">{currentDoctor.name}</p>
                  <p className="text-[#055db6]">{visitType} • {bookingDate} at {selectedSlot}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-[11px] font-bold text-[#055db6] underline"
                >
                  Change
                </button>
              </div>

              {/* Patient Fields */}
              <div>
                <label className="block text-xs font-semibold text-[#0d1c32] mb-1">Full Patient Name *</label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 top-3.5 text-gray-400" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:border-[#055db6]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#0d1c32] mb-1">Mobile Phone Number *</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 absolute left-3 top-3.5 text-gray-400" />
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={patientPhone}
                      onChange={(e) => setPatientPhone(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:border-[#055db6]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0d1c32] mb-1">Email (Optional for pass)</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3 top-3.5 text-gray-400" />
                    <input
                      type="email"
                      placeholder="patient@example.com"
                      value={patientEmail}
                      onChange={(e) => setPatientEmail(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:border-[#055db6]"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#0d1c32] mb-1">Age</label>
                  <input
                    type="number"
                    value={patientAge}
                    onChange={(e) => setPatientAge(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:border-[#055db6]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0d1c32] mb-1">Gender</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:border-[#055db6]"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0d1c32] mb-1">Symptoms or Reason for Visit</label>
                <textarea
                  rows={2}
                  placeholder="e.g. Mild fever for 2 days, persistent cough, blood pressure checkup..."
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  className="w-full p-3 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:border-[#055db6]"
                />
              </div>

              <div className="p-3 border rounded border-gray-200 bg-gray-50 flex items-center gap-2 mb-3">
                <input type="checkbox" required className="w-4 h-4 cursor-pointer" />
                <span className="text-xs text-gray-600">I am human (Mock Turnstile)</span>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="w-1/3 py-3 rounded-xl border border-gray-300 text-xs font-semibold text-[#44474d] hover:bg-gray-50"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="w-2/3 bg-[#0d1c32] hover:bg-[#055db6] text-white py-3 rounded-xl font-semibold text-xs shadow-md transition-colors cursor-pointer"
                >
                  Request Appointment
                </button>
              </div>
            </form>
          )}

          {step === 3 && confirmedBooking && (
            <div className="space-y-6 text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <h4 className="font-display text-2xl font-bold text-[#0d1c32]">Appointment Confirmed!</h4>
                <p className="text-xs text-[#75777e] mt-1">SMS confirmation sent to {confirmedBooking.patientPhone}</p>
              </div>

              {/* Digital Pass Receipt */}
              <div className="p-6 rounded-3xl bg-gradient-to-br from-[#0d1c32] to-[#003670] text-white shadow-xl text-left relative overflow-hidden">
                <div className="flex justify-between items-start mb-4 border-b border-white/10 pb-4">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-cyan-300 font-bold block">
                      Asha Clinic Bagalur • Digital Pass
                    </span>
                    <h5 className="font-display text-lg font-bold text-white">{confirmedBooking.doctorName}</h5>
                    <p className="text-xs text-white/80">{confirmedBooking.specialty}</p>
                  </div>

                  {/* QR Code Placeholder */}
                  <div className="w-16 h-16 bg-white p-1 rounded-xl flex items-center justify-center">
                    <QrCode className="w-14 h-14 text-[#0d1c32]" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-white/60 text-[10px] uppercase block">Booking ID</span>
                    <span className="font-mono font-bold text-cyan-300">{confirmedBooking.bookingCode}</span>
                  </div>
                  <div>
                    <span className="text-white/60 text-[10px] uppercase block">Mode</span>
                    <span className="font-semibold text-white">{confirmedBooking.type}</span>
                  </div>
                  <div>
                    <span className="text-white/60 text-[10px] uppercase block">Date & Time</span>
                    <span className="font-semibold text-white">{confirmedBooking.date} at {confirmedBooking.timeSlot}</span>
                  </div>
                  <div>
                    <span className="text-white/60 text-[10px] uppercase block">Patient</span>
                    <span className="font-semibold text-white">{confirmedBooking.patientName} ({confirmedBooking.gender})</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => alert(`Downloaded Appointment Receipt PDF for ${confirmedBooking.bookingCode}`)}
                  className="flex-1 glass-panel py-3 rounded-2xl font-semibold text-xs text-[#0d1c32] hover:bg-gray-50 flex items-center justify-center gap-2 border border-black/10 cursor-pointer"
                >
                  <Download className="w-4 h-4 text-[#055db6]" />
                  <span>Download Pass PDF</span>
                </button>

                <button
                  onClick={() => {
                    setStep(1);
                    setConfirmedBooking(null);
                    onClose();
                  }}
                  className="flex-1 bg-[#0d1c32] text-white py-3 rounded-2xl font-semibold text-xs hover:bg-[#055db6] cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

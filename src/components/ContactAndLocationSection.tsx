import React, { useState } from 'react';
import { CLINIC_CONFIG } from '../config/clinic';
import { MapPin, Phone, Mail, Clock, Send, ShieldCheck, ExternalLink } from 'lucide-react';

export const ContactAndLocationSection: React.FC = () => {
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [message, setMessage] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;
    setFormSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 px-6 md:px-12 max-w-[1440px] mx-auto">
      <div className="glass-panel p-8 md:p-12 rounded-3xl border border-black/5 shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Contact Info & Hours */}
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#055db6] bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200 inline-block mb-3">
                Visit Asha Clinic
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0d1c32] tracking-tight">
                Location & Clinic Timings
              </h2>
              <p className="text-sm text-[#44474d] mt-2">
                Conveniently located on Main Road in Bagalur with ample parking and wheelchair accessibility.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-blue-50 text-[#055db6] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#0d1c32]">Address</h4>
                  <p className="text-xs text-[#44474d] leading-relaxed">{CLINIC_CONFIG.location}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-blue-50 text-[#055db6] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#0d1c32]">Appointments & Helpline</h4>
                  <p className="text-xs text-[#44474d]">{CLINIC_CONFIG.phone}</p>
                  <p className="text-xs font-bold text-red-600">24/7 Emergency: {CLINIC_CONFIG.emergencyPhone}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-blue-50 text-[#055db6] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#0d1c32]">OPD Consultation Hours</h4>
                  <p className="text-xs text-[#44474d]">Monday - Saturday: {CLINIC_CONFIG.hoursWeekdays}</p>
                  <p className="text-xs text-[#44474d]">Sunday OPD: {CLINIC_CONFIG.hoursSunday}</p>
                </div>
              </div>
            </div>

            {/* Google Maps Link Frame */}
            <div className="p-4 rounded-2xl bg-white border border-gray-200 flex items-center justify-between">
              <div>
                <span className="font-bold text-xs text-[#0d1c32] block">Open Google Maps Directions</span>
                <span className="text-[11px] text-[#75777e]">Bagalur Clinic Entrance & Parking</span>
              </div>
              <a
                href="https://maps.google.com/?q=Bagalur+Hosur"
                target="_blank"
                rel="noreferrer"
                className="bg-[#0d1c32] text-white hover:bg-[#055db6] px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <span>Navigate</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right: Direct Message / Callback Request Form */}
          <div className="bg-white p-6 md:p-8 rounded-3xl border border-black/5 shadow-xs">
            <h3 className="font-display text-xl font-bold text-[#0d1c32] mb-1">Send a Message / Request Callback</h3>
            <p className="text-xs text-[#75777e] mb-6">Our clinic reception will reach out to you within 30 minutes.</p>

            {formSubmitted ? (
              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                <ShieldCheck className="w-10 h-10 text-emerald-600 mx-auto" />
                <h4 className="font-bold text-sm text-emerald-950">Callback Request Received!</h4>
                <p className="text-xs text-emerald-800">
                  Thank you {name}. Our Bagalur desk team will contact you shortly at {phone}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0d1c32] mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Anitha Kumar"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-3 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:border-[#055db6]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0d1c32] mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full p-3 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:border-[#055db6]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0d1c32] mb-1">Message or Health Query</label>
                  <textarea
                    rows={3}
                    placeholder="Inquire about specialist availability, lab packages, or general information..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full p-3 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:border-[#055db6]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#0d1c32] hover:bg-[#055db6] text-white py-3.5 rounded-2xl font-semibold text-xs shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { ChatMessage } from '../types';
import { Bot, Send, User, Sparkles, AlertTriangle, CheckCircle, ShieldAlert, Calendar, RefreshCw } from 'lucide-react';

interface AIHealthAssistantProps {
  onOpenAppointmentModal: (doctorId?: string) => void;
}

export const AIHealthAssistant: React.FC<AIHealthAssistantProps> = ({ onOpenAppointmentModal }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'assistant',
      text: "Hello! I am Asha AI Health Assistant. Describe your symptoms or health concerns, and I will analyze them to provide preliminary triage guidance, home care tips, and recommend the right doctor at Asha Clinic Bagalur.",
      timestamp: 'Just now',
      urgency: 'Green',
    },
  ]);

  const [input, setInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const samplePrompts = [
    'Mild fever and body ache for 2 days',
    'My 5 year old child has a dry cough and fatigue',
    'Skin rash with mild itching on arm',
    'Chest pressure or breathing shortness',
  ];

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: query }),
      });

      const data = await res.json();

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        text: data.text || 'Thank you for contacting Asha AI. Please schedule a physical examination with our specialists.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        urgency: data.urgency || 'Green',
        recommendedSpecialty: data.recommendedSpecialty,
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (e) {
      console.error('AI assistant fetch error:', e);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-err-${Date.now()}`,
          sender: 'assistant',
          text: 'Thank you. Based on your description, we recommend a general health checkup at Asha Clinic Bagalur.',
          timestamp: 'Just now',
          urgency: 'Amber',
          recommendedSpecialty: 'Dr. Ananya Sharma (General Physician)',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="ai-assistant" className="py-20 px-6 md:px-12 max-w-[1440px] mx-auto">
      <div className="glass-panel p-6 md:p-10 rounded-3xl border border-black/5 shadow-xl relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-cyan-200/40 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col lg:flex-row items-start justify-between gap-8 mb-8 pb-8 border-b border-black/5">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#055db6] bg-cyan-50 px-3.5 py-1 rounded-full border border-cyan-200 inline-flex items-center gap-1.5 mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#055db6]" />
              Gemini AI Powered Medical Triage
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0d1c32] tracking-tight">
              Asha Smart Health Assistant
            </h2>
            <p className="text-sm text-[#44474d] mt-2 leading-relaxed">
              Describe how you are feeling in plain words. Our intelligent triage engine helps evaluate symptom severity and matches you with the right medical specialist.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-amber-900 text-xs max-w-sm">
            <div className="flex items-center gap-2 font-bold mb-1">
              <ShieldAlert className="w-4 h-4 text-amber-700" />
              <span>Medical Disclaimer</span>
            </div>
            <p className="text-[11px] leading-relaxed text-amber-800">
              AI Triage provides general guidance and cannot replace clinical diagnosis. In case of emergency or severe chest pain, call <strong>+91 98765 00911</strong> immediately.
            </p>
          </div>
        </div>

        {/* Chat Thread */}
        <div className="bg-white/80 rounded-2xl p-4 md:p-6 border border-black/5 mb-6 max-h-[420px] overflow-y-auto space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-white font-bold text-xs ${
                  msg.sender === 'user' ? 'bg-[#0d1c32]' : 'bg-[#055db6]'
                }`}
              >
                {msg.sender === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
              </div>

              <div className={`max-w-[80%] rounded-2xl p-4 text-xs md:text-sm leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-[#0d1c32] text-white rounded-tr-none'
                  : 'bg-gray-50 text-[#0d1c32] border border-gray-200/80 rounded-tl-none shadow-2xs'
              }`}>
                {/* Urgency Badge if assistant */}
                {msg.sender === 'assistant' && msg.urgency && (
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    {msg.urgency === 'Green' && (
                      <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                        <CheckCircle className="w-3 h-3 text-emerald-600" /> Routine / Mild Severity
                      </span>
                    )}
                    {msg.urgency === 'Amber' && (
                      <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3 text-amber-600" /> Doctor Consultation Recommended
                      </span>
                    )}
                    {msg.urgency === 'Red' && (
                      <span className="bg-red-100 text-red-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 animate-pulse">
                        <ShieldAlert className="w-3 h-3 text-red-600" /> High Urgency / Emergency
                      </span>
                    )}
                  </div>
                )}

                <p className="whitespace-pre-line">{msg.text}</p>

                {/* Recommended Specialty Box */}
                {msg.recommendedSpecialty && (
                  <div className="mt-3 p-3 rounded-xl bg-blue-50/80 border border-blue-200 text-xs text-[#0d1c32] flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase text-[#055db6] block">Recommended Specialist</span>
                      <span className="font-semibold">{msg.recommendedSpecialty}</span>
                    </div>

                    <button
                      onClick={() => onOpenAppointmentModal()}
                      className="bg-[#0d1c32] text-white hover:bg-[#055db6] px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <Calendar className="w-3.5 h-3.5" /> Book
                    </button>
                  </div>
                )}

                <span className="block text-[10px] opacity-60 text-right mt-1.5">{msg.timestamp}</span>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#055db6] text-white flex items-center justify-center">
                <Bot className="w-5 h-5 animate-pulse" />
              </div>
              <div className="p-3 bg-gray-50 border border-gray-200 rounded-2xl text-xs text-[#75777e] flex items-center gap-2">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#055db6]" />
                <span>Asha AI is analyzing your symptoms...</span>
              </div>
            </div>
          )}
        </div>

        {/* Quick Suggestion Chips */}
        <div className="mb-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#75777e] mb-2">Try quick symptom prompts:</p>
          <div className="flex flex-wrap gap-2">
            {samplePrompts.map((p) => (
              <button
                key={p}
                onClick={() => handleSendMessage(p)}
                className="text-xs bg-white/90 hover:bg-white text-[#0d1c32] px-3 py-1.5 rounded-full border border-black/10 hover:border-[#055db6] transition-colors cursor-pointer"
              >
                "{p}"
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <div className="flex items-center gap-2 bg-white p-2 rounded-2xl border border-black/10 shadow-xs">
          <input
            type="text"
            placeholder="Type your symptoms (e.g. 'fever with sore throat since yesterday')..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            className="flex-1 px-4 py-2 text-xs md:text-sm text-[#0d1c32] focus:outline-none"
          />
          <button
            onClick={() => handleSendMessage()}
            disabled={isLoading || !input.trim()}
            className="bg-[#0d1c32] hover:bg-[#055db6] text-white p-3 rounded-xl transition-colors disabled:opacity-40 cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

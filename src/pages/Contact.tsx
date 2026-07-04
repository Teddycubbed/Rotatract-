import React, { useState } from 'react';
import { useClub } from '../context/ClubContext';
import { MapPin, Mail, Phone, Clock, Send, CheckCircle, AlertTriangle, ShieldCheck } from 'lucide-react';

export const Contact: React.FC = () => {
  const { submitContactMessage } = useClub();
  
  // Form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [messageText, setMessageText] = useState('');
  
  // Status states
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Interactive Map State
  const [selectedMapPin, setSelectedMapPin] = useState<string>('centre');

  const landmarkPins = [
    {
      id: 'centre',
      title: 'Nanganallur Community Centre',
      role: 'Core Meeting Point & Assembly Hall',
      coordinates: 'Nanganallur, Chennai 600061',
      details: 'Most of our large-scale community assemblies, executive meetings, and blood camps are hosted here.',
      x: '50%',
      y: '50%'
    },
    {
      id: 'school',
      title: 'Nanganallur Municipal School',
      role: 'Project Vidya Restoration Site',
      coordinates: 'Nanganallur, Chennai 600061',
      details: 'Our ongoing child education mentoring sessions and infrastructural support updates are based here.',
      x: '25%',
      y: '35%'
    },
    {
      id: 'park',
      title: 'Nanganallur Central Park',
      role: 'Green Canopy Tree Plantation Centre',
      coordinates: 'Nanganallur, Chennai 600061',
      details: 'Over 200 neem and gulmohar saplings were planted and maintained along the perimeter of this park.',
      x: '75%',
      y: '65%'
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !subject || !messageText) {
      setErrorMsg('Please populate all contact form fields before submitting.');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');
    try {
      await submitContactMessage(name, email, subject, messageText);
      setSuccess(true);
      setName('');
      setEmail('');
      setSubject('');
      setMessageText('');
    } catch (err) {
      console.error(err);
      setErrorMsg('Submission failed. Your network may be offline or auth rights are restricted.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 min-h-screen">
      
      {/* Page Title */}
      <div className="text-center space-y-2">
        <span className="text-xs font-semibold text-[#D4AF37] font-mono tracking-widest uppercase">
          Elite Contact
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
          Connect With <span className="text-[#D4AF37]">Nanganallur Elite</span>
        </h1>
        <p className="text-gray-400 text-sm max-w-xl mx-auto">
          Want to volunteer, sponsor an initiative, or apply for membership? Write to us and we will respond.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* LEFT PANEL: CONTACT INFO & FORM (col-span-7) */}
        <div className="lg:col-span-7 bg-[#002855] p-6 md:p-8 rounded-3xl border border-[#D4AF37]/10 space-y-8 flex flex-col justify-between">
          
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-white tracking-tight">
              Submit an Inquiry
            </h2>

            {/* Success state */}
            {success ? (
              <div className="p-6 rounded-2xl bg-green-500/10 border border-green-500/20 text-green-400 space-y-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-6 w-6 shrink-0" />
                  <strong className="text-base">Inquiry Logged Successfully!</strong>
                </div>
                <p className="text-xs leading-relaxed text-gray-300">
                  Thank you for reaching out to the Rotaract Club of Nanganallur Elite. Your message has been safely saved in our database. The Club Secretary will review and email you back soon.
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  className="px-4 py-1.5 rounded-lg bg-green-500 text-[#001B3A] text-xs font-bold transition-all hover:brightness-110"
                >
                  Submit Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                
                {errorMsg && (
                  <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 flex items-center gap-2">
                    <AlertTriangle className="h-4.5 w-4.5 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-gray-400 font-mono uppercase tracking-wider font-semibold">Your Full Name:</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Shrikant Iyer"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 bg-black/20 border border-gray-700 text-white rounded-xl focus:outline-none focus:border-[#D4AF37] text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-gray-400 font-mono uppercase tracking-wider font-semibold">Your Email Address:</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. shrikant@gmail.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 bg-black/20 border border-gray-700 text-white rounded-xl focus:outline-none focus:border-[#D4AF37] text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-gray-400 font-mono uppercase tracking-wider font-semibold">Inquiry Subject:</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Membership registration / Sponsorship proposal"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-3 bg-black/20 border border-gray-700 text-white rounded-xl focus:outline-none focus:border-[#D4AF37] text-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-gray-400 font-mono uppercase tracking-wider font-semibold">Your Message Text:</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Describe how you would like to support or join our Rotaract community..."
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    className="w-full px-4 py-3 bg-black/20 border border-gray-700 text-white rounded-xl focus:outline-none focus:border-[#D4AF37] text-sm leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-[#001B3A] font-bold shadow-lg flex items-center justify-center gap-1.5 hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer text-sm"
                >
                  {submitting ? (
                    <div className="animate-spin rounded-full h-4.5 w-4.5 border-b-2 border-[#001B3A]" />
                  ) : (
                    <>
                      <Send className="h-4.5 w-4.5" />
                      Send Secure Message
                    </>
                  )}
                </button>

              </form>
            )}
          </div>

          {/* Quick Contacts details list */}
          <div className="pt-6 border-t border-white/5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono text-gray-400">
            <div className="flex items-center space-x-2.5">
              <Phone className="h-5 w-5 text-[#D4AF37] shrink-0" />
              <div>
                <p className="text-white font-semibold">Call Registry</p>
                <p>+91 94450 03846 / +91 90252 83942</p>
              </div>
            </div>
            <div className="flex items-center space-x-2.5">
              <Mail className="h-5 w-5 text-[#D4AF37] shrink-0" />
              <div>
                <p className="text-white font-semibold">Email Desk</p>
                <p>racnanganallurelite@gmail.com</p>
              </div>
            </div>
            <div className="flex items-center space-x-2.5">
              <Clock className="h-5 w-5 text-[#D4AF37] shrink-0" />
              <div>
                <p className="text-white font-semibold">Response Window</p>
                <p>Within 24 Hours</p>
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT PANEL: INTERACTIVE CUSTOM MAP (col-span-5) */}
        <div className="lg:col-span-5 bg-[#002855] p-6 rounded-3xl border border-[#D4AF37]/10 flex flex-col justify-between space-y-6">
          
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-white tracking-tight">
              Elite Nanganallur Map
            </h2>
            <p className="text-gray-400 text-xs">
              Interactive local site map. Click golden landmarks to view meeting details.
            </p>
          </div>

          {/* Interactive SVG/CSS Vector Map */}
          <div className="relative h-64 bg-black/40 rounded-2xl border border-gray-800 overflow-hidden select-none">
            
            {/* Grid background lines */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#111e35_1px,transparent_1px),linear-gradient(to_bottom,#111e35_1px,transparent_1px)] bg-[size:20px_20px]" />
            
            {/* Abstract Subway / Highway Line in Gold */}
            <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <path d="M 0,50 Q 150,150 250,50 T 500,200" fill="none" stroke="#D4AF37" strokeWidth="2" strokeDasharray="5,5" className="opacity-30" />
              <path d="M 50,250 C 150,100 350,300 450,100" fill="none" stroke="#D4AF37" strokeWidth="1" className="opacity-20" />
            </svg>

            {/* Landmark pins */}
            {landmarkPins.map((pin) => (
              <button
                key={pin.id}
                onClick={() => setSelectedMapPin(pin.id)}
                style={{ left: pin.x, top: pin.y }}
                className="absolute -translate-x-1/2 -translate-y-1/2 group z-20 flex flex-col items-center"
              >
                {/* Pin element */}
                <div className={`p-2.5 rounded-full shadow-lg border transition-all ${
                  selectedMapPin === pin.id
                    ? 'bg-[#D4AF37] text-[#001B3A] scale-110 border-white'
                    : 'bg-[#001B3A] text-[#D4AF37] border-[#D4AF37]/40 hover:scale-105'
                }`}>
                  <MapPin className="h-4.5 w-4.5 fill-current" />
                </div>
                
                {/* Micro tooltip label */}
                <span className="mt-1 px-1.5 py-0.5 rounded bg-black/80 text-[8px] font-bold text-white font-mono border border-white/5 whitespace-nowrap">
                  {pin.title.split(' ')[1] || 'Site'}
                </span>
              </button>
            ))}

          </div>

          {/* Pin narrative box */}
          {selectedMapPin && (
            <div className="p-4 rounded-2xl bg-black/20 border border-[#D4AF37]/20 space-y-2 animate-fade-in text-xs">
              {(() => {
                const pin = landmarkPins.find(p => p.id === selectedMapPin);
                if (!pin) return null;
                return (
                  <>
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-white text-sm tracking-tight">{pin.title}</h4>
                      <span className="px-2 py-0.5 rounded bg-[#D4AF37]/10 text-[#D4AF37] text-[9px] font-mono border border-[#D4AF37]/20 uppercase">
                        Active Landmark
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-[#D4AF37]">{pin.role}</p>
                    <p className="text-gray-400 text-xs leading-relaxed">{pin.details}</p>
                    <p className="text-[10px] text-gray-500 font-mono">Address: {pin.coordinates}</p>
                  </>
                );
              })()}
            </div>
          )}

          {/* Parent banner */}
          <div className="pt-2 border-t border-white/5 text-center text-[10px] font-mono text-gray-500 flex items-center justify-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-[#D4AF37]" />
            <span>Nanganallur Elite Center is backed by RI District 3234 permissions.</span>
          </div>

        </div>

      </div>

    </div>
  );
};

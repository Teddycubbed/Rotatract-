import React from 'react';
import { Mail, Phone, MapPin, Heart, ShieldCheck, Globe } from 'lucide-react';
import { Logo } from './Logo';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="bg-[#00142B] border-t border-[#D4AF37]/10 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: About */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Logo className="h-10 w-10 drop-shadow-[0_2px_8px_rgba(212,175,55,0.2)]" />
              <h3 className="text-white text-sm font-bold tracking-tight leading-tight">
                ROTARACT CLUB OF <br />
                <span className="text-[#D4AF37]">NANGANALLUR ELITE</span>
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              A premier youth organization dedicated to Service and Development. We empower young professionals to drive grass-roots community impact and build future leadership across Chennai.
            </p>
            <p className="text-xs font-mono text-[#D4AF37]">
              RI District 3234 • Club ID: 8827554
            </p>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h4 className="text-white text-sm font-semibold tracking-wide uppercase mb-4">
              Explore Portal
            </h4>
            <ul className="space-y-2 text-sm">
              {['Home', 'Members', 'Projects', 'Events', 'Gallery', 'Achievements', 'Contact'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => setActiveTab(item.toLowerCase())}
                    className="hover:text-[#D4AF37] transition-colors cursor-pointer text-left"
                  >
                    {item} Initiatives
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact Info */}
          <div>
            <h4 className="text-white text-sm font-semibold tracking-wide uppercase mb-4">
              Club Contacts
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <MapPin className="h-5 w-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>No. 53 macmillan colony, 1st street, 6th main road nanganallur chennai - 600 061</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-[#D4AF37]" />
                <span>+91 94450 03846 / +91 90252 83942</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-[#D4AF37]" />
                <span>racnanganallurelite@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Rotary Affiliation */}
          <div className="space-y-4">
            <h4 className="text-white text-sm font-semibold tracking-wide uppercase">
              Parent Affiliation
            </h4>
            <p className="text-sm">
              Sponsored by the **Rotary Club of Nanganallur Elite**. Part of the global Rotaract network, bringing service, integrity, and fellowship together.
            </p>
            <div className="pt-2 space-y-2">
              <a 
                href="https://rcnanganallurelite.rotaryindia.org/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 hover:bg-[#D4AF37]/20 transition-all cursor-pointer"
              >
                <ShieldCheck className="h-3 w-3 mr-1" /> Verified Rotary Organization
              </a>
              <div className="text-xs">
                <a 
                  href="https://rcnanganallurelite.rotaryindia.org/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center gap-1 text-gray-400 hover:text-[#D4AF37] transition-colors"
                >
                  <Globe className="h-3.5 w-3.5 text-[#D4AF37]" />
                  <span className="underline decoration-[#D4AF37]/40 hover:decoration-[#D4AF37] break-all">rcnanganallurelite.rotaryindia.org</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Footer bottom */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono">
          <p>© 2026 Rotaract Club of Nanganallur Elite. All Rights Reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="h-3.5 w-3.5 text-red-500 fill-red-500" /> for Nanganallur Community & Service.
          </p>
        </div>
      </div>
    </footer>
  );
};

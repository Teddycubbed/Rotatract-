import React from 'react';
import { useClub } from '../context/ClubContext';
import { Trophy, Award, Star, Shield, ShieldCheck, Heart } from 'lucide-react';

export const Achievements: React.FC = () => {
  const { achievements, loading } = useClub();

  // Helper to map icon name string to Lucide component
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Trophy':
        return <Trophy className="h-7 w-7 text-[#D4AF37]" />;
      case 'Award':
        return <Award className="h-7 w-7 text-[#D4AF37]" />;
      case 'Star':
        return <Star className="h-7 w-7 text-[#D4AF37]" />;
      case 'Shield':
        return <Shield className="h-7 w-7 text-[#D4AF37]" />;
      default:
        return <Award className="h-7 w-7 text-[#D4AF37]" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 min-h-screen">
      
      {/* Page Title */}
      <div className="text-center space-y-2">
        <span className="text-xs font-semibold text-[#D4AF37] font-mono tracking-widest uppercase">
          Elite Milestones
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
          Awards & <span className="text-[#D4AF37]">Achievements</span>
        </h1>
        <p className="text-gray-400 text-sm max-w-xl mx-auto">
          Honors and formal district-level appreciations won by the Rotaract Club of Nanganallur Elite.
        </p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#D4AF37]" />
        </div>
      ) : achievements.length === 0 ? (
        <div className="text-center py-20 bg-[#002855] rounded-2xl border border-[#D4AF37]/10 space-y-2">
          <Trophy className="h-8 w-8 text-gray-500 mx-auto animate-pulse" />
          <p className="text-gray-300 font-medium">No recorded achievements found.</p>
          <p className="text-xs text-gray-500">Milestones are managed by club administrators.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((ach) => (
            <div
              key={ach.id}
              className="relative p-6 rounded-2xl bg-[#002855]/40 border border-[#D4AF37]/10 hover:border-[#D4AF37]/30 transition-all duration-300 shadow-lg space-y-4 group overflow-hidden"
            >
              {/* Corner Gold Hue */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#D4AF37]/5 rounded-bl-full pointer-events-none" />

              {/* Icon Container */}
              <div className="p-3 w-14 h-14 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center border border-[#D4AF37]/20 group-hover:scale-110 transition-transform duration-300">
                {getIcon(ach.badgeIcon)}
              </div>

              {/* Text content */}
              <div className="space-y-2">
                <span className="inline-flex px-2 py-0.5 rounded text-[9px] font-bold font-mono tracking-wider uppercase bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20">
                  {ach.category || 'District Award'}
                </span>
                
                <h3 className="text-lg font-bold text-white leading-tight tracking-tight group-hover:text-[#D4AF37] transition-colors">
                  {ach.title}
                </h3>
                
                <p className="text-xs text-gray-500 font-mono">
                  Recognized: {ach.date}
                </p>

                <p className="text-sm text-gray-400 leading-relaxed pt-2">
                  {ach.description}
                </p>
              </div>

              {/* Rank / Order display */}
              {ach.rank && (
                <div className="absolute bottom-4 right-4 text-xs font-mono text-gray-600">
                  Order Index: #{ach.rank}
                </div>
              )}

            </div>
          ))}
        </div>
      )}

      {/* District Pride Section */}
      <section className="p-8 rounded-3xl bg-gradient-to-r from-[#002855] to-[#001B3A] border border-[#D4AF37]/20 text-center space-y-4">
        <h3 className="text-xl font-bold text-white flex items-center justify-center gap-2">
          <ShieldCheck className="h-6 w-6 text-[#D4AF37]" /> RI District 3234 Excellence Status
        </h3>
        <p className="text-sm text-gray-300 max-w-2xl mx-auto leading-relaxed">
          Through collaborative service across Nanganallur, our club maintains an exemplary rating. We continuously focus on building scalable development programs alongside the global Rotary framework.
        </p>
      </section>

    </div>
  );
};

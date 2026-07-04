import React, { useState } from 'react';
import { useClub } from '../context/ClubContext';
import { ArrowRight, Trophy, Heart, Shield, Users, TreePine, Sparkles, BookOpen, Calendar, MapPin, Briefcase, Clock, Globe } from 'lucide-react';
import { Logo } from '../components/Logo';
import { motion } from 'motion/react';

interface HomeProps {
  setActiveTab: (tab: string) => void;
}

export const Home: React.FC<HomeProps> = ({ setActiveTab }) => {
  const { projects, events, members, achievements, loading } = useClub();
  const [activeFilter, setActiveFilter] = useState<'all' | 'projects' | 'events'>('all');

  // Format items into standard Update format
  const projectUpdates = projects.map((p) => ({
    id: p.id,
    title: p.title,
    description: p.description,
    date: p.date,
    type: 'project' as const,
    category: p.category,
    coverImage: p.coverImage,
    badgeText: 'Project',
    extraLabel: 'Impact',
    extraValue: p.impact,
  }));

  const eventUpdates = events.map((e) => ({
    id: e.id,
    title: e.title,
    description: e.description,
    date: e.date,
    type: 'event' as const,
    category: e.category,
    coverImage: e.coverImage,
    badgeText: 'Event',
    extraLabel: 'Location',
    extraValue: e.location,
  }));

  // Combine and sort chronologically (date descending)
  const combinedUpdates = [...projectUpdates, ...eventUpdates].sort(
    (a, b) => b.date.localeCompare(a.date)
  );

  // Filter based on activeFilter selection
  const filteredUpdates = combinedUpdates.filter((item) => {
    if (activeFilter === 'projects') return item.type === 'project';
    if (activeFilter === 'events') return item.type === 'event';
    return true;
  });

  // Take the most recent 3
  const latestUpdates = filteredUpdates.slice(0, 3);

  // Compute live stats or fallback
  const totalProjectsCount = projects.length || 12;
  const activeMembersCount = members.length || 24;
  const eventsCount = events.length || 8;
  const achievementsCount = achievements.length || 4;

  const corePillars = [
    {
      icon: <Heart className="h-6 w-6 text-[#D4AF37]" />,
      title: 'Community Service',
      desc: 'Addressing local social, medical, educational, and environmental needs with hand-on grassroots action.'
    },
    {
      icon: <Users className="h-6 w-6 text-[#D4AF37]" />,
      title: 'Professional Growth',
      desc: 'Developing young leaders through specialized public speaking, career networking, and strategic management seminars.'
    },
    {
      icon: <Sparkles className="h-6 w-6 text-[#D4AF37]" />,
      title: 'Club Fellowship',
      desc: 'Fostering deep-rooted lifelong friendships, strong bonds of camaraderie, and professional ethics among members.'
    },
    {
      icon: <Globe className="h-6 w-6 text-[#D4AF37]" />,
      title: 'International Services',
      desc: 'Collaborating with global communities and clubs to foster international peace, goodwill, and understanding.'
    }
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: 'easeOut' } 
    }
  };

  return (
    <div className="space-y-20 pb-20 overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <motion.section 
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative overflow-hidden bg-gradient-to-r from-[#002855] via-[#001B3A] to-transparent py-16 md:py-24 border border-[#D4AF37]/20 rounded-2xl"
      >
        {/* Abstract Gold Background Mesh */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-[250px] h-[250px] bg-[#D4AF37]/5 rounded-full blur-[80px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Left Column (text) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-7 text-left space-y-8"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 tracking-wider uppercase font-mono">
              Rotary International District 3234
            </span>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
              Rotaract Club of <br />
              <span className="bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#AA7C11] bg-clip-text text-transparent">
                Nanganallur Elite
              </span>
            </h1>

            <p className="text-gray-300 text-lg leading-relaxed max-w-xl">
              Empowering the youth of Chennai to initiate high-impact community service, professional innovation, and lifelong ethical leadership.
            </p>

            {/* Motto Badge */}
            <div className="flex flex-wrap gap-4 py-2">
              <span className="px-4 py-1.5 rounded-lg bg-[#002855] border border-[#D4AF37]/20 text-sm text-gray-200">
                Our Moto: <strong className="text-[#D4AF37]">Service & Development</strong>
              </span>
              <span className="px-4 py-1.5 rounded-lg bg-[#002855] border border-[#D4AF37]/20 text-sm text-gray-200">
                Sponsored by: <strong className="text-[#D4AF37]">Rotary Club of Nanganallur Elite</strong>
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={() => setActiveTab('projects')}
                className="px-8 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-[#001B3A] font-bold shadow-lg shadow-[#D4AF37]/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-sm cursor-pointer"
              >
                Explore Our Service Projects
                <ArrowRight className="h-5 w-5" />
              </button>
              <button
                onClick={() => setActiveTab('events')}
                className="px-8 py-3 rounded-xl bg-[#002855] border border-[#D4AF37]/30 text-white font-semibold hover:bg-white/5 active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-sm cursor-pointer"
              >
                Upcoming Meetings & Events
              </button>
            </div>
          </motion.div>

          {/* Hero Right Column (Logo Showcase) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative group p-4">
              {/* Background Glow */}
              <div className="absolute inset-0 bg-[#D4AF37]/10 rounded-full blur-[60px] group-hover:bg-[#D4AF37]/15 transition-all duration-500" />
              <Logo className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 drop-shadow-[0_15px_35px_rgba(212,175,55,0.25)] hover:scale-[1.03] transition-transform duration-500" />
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* 2. STATS SECTION (BENTO STYLE) */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          
          <motion.div 
            variants={itemVariants}
            className="p-6 rounded-2xl bg-[#002855] border-t-4 border-[#D4AF37] flex flex-col justify-between shadow-lg"
          >
            <span className="p-2 w-10 h-10 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center mb-4">
              <TreePine className="h-5 w-5 text-[#D4AF37]" />
            </span>
            <div>
              <p className="text-3xl md:text-4xl font-extrabold text-[#D4AF37] tracking-tight">500+</p>
              <p className="text-sm font-medium text-gray-300 mt-1">Native Trees Planted</p>
              <p className="text-xs text-gray-500 mt-1">Green Canopy Initiative</p>
            </div>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className="p-6 rounded-2xl bg-[#002855] border-t-4 border-[#D4AF37] flex flex-col justify-between shadow-lg"
          >
            <span className="p-2 w-10 h-10 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center mb-4">
              <Users className="h-5 w-5 text-[#D4AF37]" />
            </span>
            <div>
              <p className="text-3xl md:text-4xl font-extrabold text-[#D4AF37] tracking-tight">{activeMembersCount}</p>
              <p className="text-sm font-medium text-gray-300 mt-1">Active Elite Members</p>
              <p className="text-xs text-gray-500 mt-1">Dedicated volunteers</p>
            </div>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className="p-6 rounded-2xl bg-[#002855] border-t-4 border-[#D4AF37] flex flex-col justify-between shadow-lg"
          >
            <span className="p-2 w-10 h-10 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center mb-4">
              <Heart className="h-5 w-5 text-[#D4AF37]" />
            </span>
            <div>
              <p className="text-3xl md:text-4xl font-extrabold text-[#D4AF37] tracking-tight">{totalProjectsCount}</p>
              <p className="text-sm font-medium text-gray-300 mt-1">Service Projects</p>
              <p className="text-xs text-gray-500 mt-1">Completed & Ongoing</p>
            </div>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className="p-6 rounded-2xl bg-[#002855] border-t-4 border-[#D4AF37] flex flex-col justify-between shadow-lg"
          >
            <span className="p-2 w-10 h-10 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center mb-4">
              <Trophy className="h-5 w-5 text-[#D4AF37]" />
            </span>
            <div>
              <p className="text-3xl md:text-4xl font-extrabold text-[#D4AF37] tracking-tight">{achievementsCount}</p>
              <p className="text-sm font-medium text-gray-300 mt-1">Major Accolades</p>
              <p className="text-xs text-gray-500 mt-1">District level awards</p>
            </div>
          </motion.div>

        </div>
      </motion.section>

      {/* 3. CORE PILLARS OF ROTARACT ELITE */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12"
      >
        <motion.div variants={itemVariants} className="text-center space-y-2">
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
            The Pillars of <span className="text-[#D4AF37]">Our Mission</span>
          </h2>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            We operate through strategically designed pathways of fellowship and global service.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {corePillars.map((pillar, i) => (
            <motion.div
              variants={itemVariants}
              key={i}
              className="p-6 rounded-2xl bg-[#002855]/40 border border-[#D4AF37]/10 hover:border-[#D4AF37]/30 transition-all duration-300 group"
            >
              <div className="p-3 w-12 h-12 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {pillar.icon}
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                {pillar.title}
              </h3>
              <p className="text-sm text-gray-400 mt-3 leading-relaxed">
                {pillar.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 4. DYNAMIC LATEST UPDATES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6"
        >
          <div className="space-y-2">
            <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
              Latest <span className="text-[#D4AF37]">Updates & Highlights</span>
            </h2>
            <p className="text-gray-400 text-sm max-w-lg">
              Stay updated with our most recent community projects, development initiatives, and upcoming club events.
            </p>
          </div>
          
          {/* Dynamic Filter Buttons */}
          <div className="flex items-center gap-2 bg-[#002855]/60 border border-[#D4AF37]/10 p-1.5 rounded-xl self-start md:self-auto">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-300 ${
                activeFilter === 'all'
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-[#001B3A] shadow-md shadow-[#D4AF37]/10'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              All Recent
            </button>
            <button
              onClick={() => setActiveFilter('projects')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-300 ${
                activeFilter === 'projects'
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-[#001B3A] shadow-md shadow-[#D4AF37]/10'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Projects
            </button>
            <button
              onClick={() => setActiveFilter('events')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-300 ${
                activeFilter === 'events'
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-[#001B3A] shadow-md shadow-[#D4AF37]/10'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Events
            </button>
          </div>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[...Array(3)].map((_, idx) => (
              <div
                key={idx}
                className="animate-pulse flex flex-col rounded-2xl bg-[#002855]/20 border border-[#D4AF37]/10 overflow-hidden h-[420px] shadow-md"
              >
                <div className="relative h-48 bg-[#001B3A]/40" />
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="w-1/4 h-3 bg-gray-700/50 rounded" />
                    <div className="w-3/4 h-6 bg-gray-600/50 rounded" />
                    <div className="space-y-2">
                      <div className="w-full h-4 bg-gray-700/30 rounded" />
                      <div className="w-5/6 h-4 bg-gray-700/30 rounded" />
                      <div className="w-2/3 h-4 bg-gray-700/30 rounded" />
                    </div>
                  </div>
                  <div className="pt-4 border-t border-white/5 flex justify-between items-center">
                    <div className="w-1/2 h-3 bg-gray-700/50 rounded" />
                    <div className="w-1/4 h-4 bg-gray-600/50 rounded" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : latestUpdates.length === 0 ? (
          <div className="text-center py-20 bg-[#002855]/40 rounded-2xl border border-dashed border-[#D4AF37]/20 space-y-3">
            <p className="text-gray-400 text-sm">No updates found for this filter.</p>
          </div>
        ) : (
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {latestUpdates.map((update) => (
              <motion.div
                variants={itemVariants}
                key={`${update.type}-${update.id}`}
                className="flex flex-col rounded-2xl bg-[#002855]/40 border border-[#D4AF37]/10 overflow-hidden hover:border-[#D4AF37]/30 transition-all duration-300 hover:shadow-xl hover:shadow-[#D4AF37]/5 group"
              >
                {/* Image & Type Badge */}
                <div className="relative h-48 overflow-hidden bg-gray-900">
                  <img
                    src={update.coverImage}
                    alt={update.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Category & Type badges */}
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold font-mono tracking-wide uppercase ${
                      update.type === 'project' 
                        ? 'bg-[#D4AF37] text-[#001B3A]' 
                        : 'bg-cyan-500 text-[#001B3A]'
                    }`}>
                      {update.badgeText}
                    </span>
                    <span className="inline-flex px-2.5 py-1 rounded-full text-[10px] font-semibold bg-black/60 text-gray-200 uppercase tracking-wider backdrop-blur-sm border border-white/10">
                      {update.category}
                    </span>
                  </div>
                </div>

                {/* Card Info */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 font-mono">
                      <Clock className="h-3.5 w-3.5 text-[#D4AF37]/60" />
                      <span>{update.date}</span>
                    </div>
                    
                    <h3 className="text-lg font-bold text-white tracking-tight line-clamp-1 group-hover:text-[#D4AF37] transition-colors">
                      {update.title}
                    </h3>
                    
                    <p className="text-sm text-gray-400 line-clamp-3 leading-relaxed">
                      {update.description}
                    </p>
                  </div>
                  
                  {/* Dynamic Metadata Section */}
                  <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5 text-gray-300 min-w-0">
                      {update.type === 'project' ? (
                        <Briefcase className="h-3.5 w-3.5 text-[#D4AF37]/80 shrink-0" />
                      ) : (
                        <MapPin className="h-3.5 w-3.5 text-cyan-500 shrink-0" />
                      )}
                      <span className="truncate text-gray-300">
                        <strong>{update.extraLabel}:</strong> {update.extraValue}
                      </span>
                    </div>

                    <button
                      onClick={() => setActiveTab(update.type === 'project' ? 'projects' : 'events')}
                      className="text-xs font-semibold text-[#D4AF37] group-hover:text-white transition-colors shrink-0 flex items-center gap-0.5 ml-2 cursor-pointer bg-transparent border-none p-0"
                    >
                      View
                      <ArrowRight className="h-3 w-3 translate-y-[0.5px] group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </section>

      {/* 5. JOIN US CALL TO ACTION */}
      <motion.section 
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
      >
        <div className="relative rounded-3xl bg-gradient-to-br from-[#002855] to-[#001B3A] border border-[#D4AF37]/20 p-8 md:p-16 text-center space-y-8 overflow-hidden">
          <div className="absolute inset-0 bg-[#D4AF37]/5 mix-blend-overlay pointer-events-none" />
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Ready to Make an <span className="text-[#D4AF37]">Impact?</span>
          </h2>
          <p className="text-gray-300 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Rotaract is not just a club, it is a global movement. Join the Rotaract Club of Nanganallur Elite today and play your part in social empowerment and personal leadership development.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setActiveTab('contact')}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-[#001B3A] font-bold shadow-lg cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              Get in Touch / Register Membership
            </button>
            <button
              onClick={() => setActiveTab('members')}
              className="px-8 py-3 rounded-xl bg-white/5 border border-[#D4AF37]/20 text-white hover:bg-white/10 cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              Meet Our Members
            </button>
          </div>
        </div>
      </motion.section>

  </div>
  );
};

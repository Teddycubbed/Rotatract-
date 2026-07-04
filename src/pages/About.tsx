import React from 'react';
import { motion } from 'motion/react';
import { Trophy, ShieldCheck, Heart, Users, MapPin, Phone, Mail, Calendar, Award, Building } from 'lucide-react';
import { Logo } from '../components/Logo';

export const About: React.FC = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: 'easeOut' } 
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 min-h-screen overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <motion.section 
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative overflow-hidden bg-gradient-to-r from-[#002855] via-[#001B3A] to-transparent py-16 md:py-20 border border-[#D4AF37]/20 rounded-3xl"
      >
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-5xl mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          <div className="md:col-span-8 text-left space-y-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 tracking-wider uppercase font-mono">
              RI District 3234 • Club ID 8827554
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
              About <span className="text-[#D4AF37]">Our Club</span>
            </h1>
            <p className="text-gray-300 text-sm md:text-base leading-relaxed">
              Welcome to the **Rotaract Club of Nanganallur Elite**, a dynamic fellowship of passionate young leaders. We are committed to fostering social development, professional excellence, and lifelong friendships through grassroots community service and global citizenship.
            </p>
          </div>

          <div className="md:col-span-4 flex justify-center md:justify-end">
            <div className="relative group p-4">
              <div className="absolute inset-0 bg-[#D4AF37]/10 rounded-full blur-[60px]" />
              <Logo className="h-32 w-32 md:h-40 md:w-40 relative z-10 drop-shadow-[0_4px_20px_rgba(212,175,55,0.25)]" />
            </div>
          </div>

        </div>
      </motion.section>

      {/* 2. QUICK CLUB PROFILE (BENTO ACCENT) */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={containerVariants}
        className="space-y-8"
      >
        <div className="text-center space-y-2">
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            Official <span className="text-[#D4AF37]">Club Profile</span>
          </h2>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            Governing credentials and legal registration metadata associated with our Rotaract charter.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <motion.div 
            variants={itemVariants}
            className="p-6 rounded-2xl bg-[#002855] border-t-4 border-[#D4AF37] flex flex-col justify-between shadow-lg"
          >
            <span className="p-2 w-10 h-10 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center mb-4">
              <Building className="h-5 w-5 text-[#D4AF37]" />
            </span>
            <div>
              <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Rotary Club ID</p>
              <h3 className="text-xl font-bold text-white mt-1">8827554</h3>
              <p className="text-xs text-gray-400 mt-1">Officially Registered</p>
            </div>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className="p-6 rounded-2xl bg-[#002855] border-t-4 border-[#D4AF37] flex flex-col justify-between shadow-lg"
          >
            <span className="p-2 w-10 h-10 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center mb-4">
              <Calendar className="h-5 w-5 text-[#D4AF37]" />
            </span>
            <div>
              <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Charter Date</p>
              <h3 className="text-xl font-bold text-white mt-1">13-08-2025</h3>
              <p className="text-xs text-gray-400 mt-1">Official Registry Date</p>
            </div>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className="p-6 rounded-2xl bg-[#002855] border-t-4 border-[#D4AF37] flex flex-col justify-between shadow-lg"
          >
            <span className="p-2 w-10 h-10 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center mb-4">
              <Award className="h-5 w-5 text-[#D4AF37]" />
            </span>
            <div>
              <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">District Jurisdiction</p>
              <h3 className="text-xl font-bold text-white mt-1">District 3234</h3>
              <p className="text-xs text-gray-400 mt-1">RI District Network</p>
            </div>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className="p-6 rounded-2xl bg-[#002855] border-t-4 border-[#D4AF37] flex flex-col justify-between shadow-lg"
          >
            <span className="p-2 w-10 h-10 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center mb-4">
              <ShieldCheck className="h-5 w-5 text-[#D4AF37]" />
            </span>
            <div>
              <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Parent Sponsor</p>
              <h4 className="text-sm font-bold text-white mt-1 uppercase tracking-tight leading-tight">RC Nanganallur Elite</h4>
              <p className="text-xs text-gray-400 mt-1">Sponsoring Rotary Club</p>
            </div>
          </motion.div>

        </div>
      </motion.section>

      {/* 3. STRATEGIC MISSION & GOALS */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={containerVariants}
        className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch"
      >
        <motion.div 
          variants={itemVariants}
          className="p-8 rounded-3xl bg-[#002855]/40 border border-[#D4AF37]/10 hover:border-[#D4AF37]/30 transition-all duration-300 space-y-4"
        >
          <div className="flex items-center gap-3">
            <span className="p-2.5 rounded-xl bg-[#D4AF37]/10 text-[#D4AF37]">
              <Trophy className="h-6 w-6" />
            </span>
            <h3 className="text-xl font-bold text-white">Our Core Mission</h3>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            To provide young adults with structural opportunities to enhance knowledge and skills that will assist them in personal development, address physical and social needs of their communities, and promote better relations among all people worldwide through a framework of friendship and service.
          </p>
        </motion.div>

        <motion.div 
          variants={itemVariants}
          className="p-8 rounded-3xl bg-[#002855]/40 border border-[#D4AF37]/10 hover:border-[#D4AF37]/30 transition-all duration-300 space-y-4"
        >
          <div className="flex items-center gap-3">
            <span className="p-2.5 rounded-xl bg-[#D4AF37]/10 text-[#D4AF37]">
              <Users className="h-6 w-6" />
            </span>
            <h3 className="text-xl font-bold text-white">Our Vision & Leadership</h3>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            We envision a highly inclusive local ecosystem of youth-led community upliftment. By training our board members and general members in strategic planning, public speech, financial accounting, and community ethics, we nurture highly responsible future citizens for India.
          </p>
        </motion.div>
      </motion.section>

      {/* 4. CLUB CONTACT DETAILS & CORPORATE HEADQUARTERS */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={containerVariants}
        className="bg-gradient-to-b from-[#002855]/60 to-[#001B3A]/80 border border-[#D4AF37]/20 rounded-3xl p-8 md:p-12 space-y-8"
      >
        <motion.div variants={itemVariants} className="text-center space-y-2">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">
            Official <span className="text-[#D4AF37]">Contact Registry</span>
          </h2>
          <p className="text-gray-400 text-sm">
            Reach out directly for membership registrations, donations, or local service collaboration proposals.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <motion.div variants={itemVariants} className="flex items-start space-x-4">
            <div className="p-3.5 rounded-2xl bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 shrink-0">
              <MapPin className="h-6 w-6" />
            </div>
            <div className="space-y-1.5">
              <h4 className="text-white font-bold text-sm uppercase tracking-wide font-mono text-[#D4AF37]">Official Address</h4>
              <p className="text-gray-300 text-xs leading-relaxed font-mono">
                No. 53 macmillan colony,<br />
                1st street, 6th main road<br />
                nanganallur chennai - 600 061
              </p>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="flex items-start space-x-4">
            <div className="p-3.5 rounded-2xl bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 shrink-0">
              <Phone className="h-6 w-6" />
            </div>
            <div className="space-y-1.5">
              <h4 className="text-white font-bold text-sm uppercase tracking-wide font-mono text-[#D4AF37]">Hotlines</h4>
              <p className="text-gray-300 text-xs leading-normal font-mono">
                +91 94450 03846 <br />
                +91 90252 83942
              </p>
              <p className="text-[10px] text-gray-500 font-mono">Working Hours: 9 AM - 8 PM IST</p>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="flex items-start space-x-4">
            <div className="p-3.5 rounded-2xl bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 shrink-0">
              <Mail className="h-6 w-6" />
            </div>
            <div className="space-y-1.5">
              <h4 className="text-white font-bold text-sm uppercase tracking-wide font-mono text-[#D4AF37]">E-Mail Portal</h4>
              <p className="text-gray-300 text-xs font-mono">
                racnanganallurelite@gmail.com
              </p>
              <p className="text-[10px] text-gray-500 font-mono">Direct inbox to the Secretary Desk</p>
            </div>
          </motion.div>

        </div>
      </motion.section>

    </div>
  );
};

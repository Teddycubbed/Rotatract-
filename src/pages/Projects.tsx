import React, { useState } from 'react';
import { useClub } from '../context/ClubContext';
import { Project } from '../types';
import { Sparkles, Calendar, Users, IndianRupee, Heart, ArrowLeft, HeartHandshake } from 'lucide-react';

export const Projects: React.FC = () => {
  const { projects, loading } = useClub();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = [
    'All',
    'Community Service',
    'Club Service',
    'Professional Development',
    'International Service',
    'Vocational Service'
  ];

  const statuses = ['All', 'Upcoming', 'Ongoing', 'Completed'];

  // Filtering Logic
  const filteredProjects = projects.filter((p) => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesStatus = selectedStatus === 'All' || p.status === selectedStatus;
    return matchesCategory && matchesStatus;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 min-h-screen">
      
      {/* Page Title */}
      <div className="text-center space-y-2">
        <span className="text-xs font-semibold text-[#D4AF37] font-mono tracking-widest uppercase">
          Elite Initiatives
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
          Our Service <span className="text-[#D4AF37]">Projects</span>
        </h1>
        <p className="text-gray-400 text-sm max-w-xl mx-auto">
          We turn intentions into actions. Explore our completed and upcoming initiatives across Chennai.
        </p>
      </div>

      {/* Filter and Category selectors */}
      <div className="bg-[#002855] p-6 rounded-2xl border border-[#D4AF37]/10 space-y-4">
        
        {/* Category filters */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-gray-400 font-mono uppercase tracking-wider">
            Select Avenue of Service:
          </label>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#D4AF37] text-[#001B3A]'
                    : 'bg-black/20 border border-gray-700 text-gray-300 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Status filters */}
        <div className="space-y-2 pt-2 border-t border-white/5">
          <label className="text-xs font-semibold text-gray-400 font-mono uppercase tracking-wider">
            Filter by Status:
          </label>
          <div className="flex flex-wrap gap-2">
            {statuses.map((stat) => (
              <button
                key={stat}
                onClick={() => setSelectedStatus(stat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  selectedStatus === stat
                    ? 'bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]'
                    : 'bg-black/20 border border-gray-700 text-gray-400 hover:text-white'
                }`}
              >
                {stat}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Projects Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...Array(6)].map((_, idx) => (
            <div key={idx} className="animate-pulse flex flex-col rounded-2xl bg-[#002855]/20 border border-[#D4AF37]/10 overflow-hidden h-[420px] shadow-md">
              {/* Cover Image Placeholder */}
              <div className="relative h-48 bg-[#001B3A]/40 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-gray-700/50" />
              </div>
              {/* Card Body Placeholder */}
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
      ) : filteredProjects.length === 0 ? (
        <div className="text-center py-20 bg-[#002855] rounded-2xl border border-[#D4AF37]/10 space-y-2">
          <HeartHandshake className="h-8 w-8 text-gray-500 mx-auto" />
          <p className="text-gray-300 font-medium">No projects found matching these filters.</p>
          <p className="text-xs text-gray-500">Admins can create new projects inside the Admin dashboard.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              onClick={() => setSelectedProject(proj)}
              className="group cursor-pointer flex flex-col rounded-2xl bg-[#002855]/40 border border-[#D4AF37]/10 overflow-hidden hover:border-[#D4AF37]/40 transition-all duration-300"
            >
              {/* Cover Image */}
              <div className="relative h-48 overflow-hidden bg-gray-900">
                <img
                  src={proj.coverImage || 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800'}
                  alt={proj.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Status indicator tag */}
                <span className={`absolute top-4 right-4 inline-flex px-2.5 py-1 rounded-full text-[10px] font-bold uppercase font-mono tracking-wider shadow-md ${
                  proj.status === 'Completed'
                    ? 'bg-green-500 text-white'
                    : proj.status === 'Ongoing'
                    ? 'bg-blue-500 text-white animate-pulse'
                    : 'bg-yellow-500 text-[#001B3A]'
                }`}>
                  {proj.status}
                </span>

                {/* Category tag */}
                <span className="absolute bottom-4 left-4 inline-flex px-3 py-1 rounded-lg text-xs font-semibold bg-[#001B3A]/80 backdrop-blur-sm text-[#D4AF37] border border-[#D4AF37]/30">
                  {proj.category}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-xs text-gray-500 font-mono flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-[#D4AF37]" /> {proj.date}
                  </span>
                  <h3 className="text-lg font-bold text-white group-hover:text-[#D4AF37] transition-colors tracking-tight line-clamp-1">
                    {proj.title}
                  </h3>
                  <p className="text-sm text-gray-400 line-clamp-3 leading-relaxed">
                    {proj.description}
                  </p>
                </div>

                {/* Card Footer */}
                <div className="pt-4 border-t border-white/5 flex flex-col gap-2">
                  <div className="text-xs font-mono text-gray-400">
                    Impact Focus: <strong className="text-[#D4AF37]">{proj.impact || 'Underprivileged support'}</strong>
                  </div>
                  <span className="text-xs font-semibold text-[#D4AF37] group-hover:underline self-end pt-2 flex items-center gap-1">
                    Read Initiative Details →
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* FULL PROJECT DETAIL VIEW MODAL */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="relative w-full max-w-3xl rounded-3xl bg-[#002855] border border-[#D4AF37]/20 shadow-2xl overflow-hidden my-8">
            
            {/* Top Back Action */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-10 p-2.5 bg-[#001B3A]/85 backdrop-blur-sm text-gray-300 hover:text-white rounded-full border border-white/10"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>

            {/* Banner/Header */}
            <div className="relative h-64 md:h-80 bg-gray-900">
              <img
                src={selectedProject.coverImage || 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800'}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#002855] via-[#002855]/40 to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 space-y-2">
                <span className="inline-flex px-3 py-1 rounded-lg text-xs font-semibold bg-[#D4AF37] text-[#001B3A]">
                  {selectedProject.category}
                </span>
                <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-tight">
                  {selectedProject.title}
                </h2>
              </div>
            </div>

            {/* Body Content */}
            <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              
              {/* Left Column: Full narrative content */}
              <div className="md:col-span-2 space-y-4">
                <h3 className="text-sm font-semibold text-[#D4AF37] uppercase tracking-wide font-mono">
                  Initiative Overview
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed">
                  {selectedProject.description}
                </p>
                
                {selectedProject.content && (
                  <div className="pt-4 border-t border-white/5 space-y-3">
                    <h4 className="text-sm font-semibold text-[#D4AF37] uppercase tracking-wide font-mono">
                      Execution & Outcomes
                    </h4>
                    <p className="text-sm text-gray-400 leading-relaxed whitespace-pre-line">
                      {selectedProject.content}
                    </p>
                  </div>
                )}
              </div>

              {/* Right Column: Fast metrics summary */}
              <div className="space-y-6">
                
                {/* Impact Highlight Card */}
                <div className="p-4 rounded-2xl bg-gradient-to-br from-[#D4AF37]/10 to-[#AA7C11]/5 border border-[#D4AF37]/20 text-center space-y-2">
                  <Sparkles className="h-6 w-6 text-[#D4AF37] mx-auto animate-pulse" />
                  <p className="text-xs font-semibold text-[#D4AF37] uppercase tracking-wide font-mono">Measurable Impact</p>
                  <p className="text-sm text-white font-bold leading-tight">{selectedProject.impact || 'Significant local empowerment'}</p>
                </div>

                {/* Structured details list */}
                <div className="p-4 rounded-2xl bg-black/20 border border-white/5 space-y-4 text-xs font-mono">
                  
                  <div className="flex items-center justify-between text-gray-400">
                    <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4 text-[#D4AF37]" /> Date Launched:</span>
                    <strong className="text-white">{selectedProject.date}</strong>
                  </div>

                  <div className="flex items-center justify-between text-gray-400">
                    <span className="flex items-center gap-1.5"><Users className="h-4 w-4 text-[#D4AF37]" /> Elite Volunteers:</span>
                    <strong className="text-white">{selectedProject.volunteerCount || '20+'} Members</strong>
                  </div>

                  {selectedProject.budget > 0 && (
                    <div className="flex items-center justify-between text-gray-400">
                      <span className="flex items-center gap-1.5"><IndianRupee className="h-4 w-4 text-[#D4AF37]" /> Funds Utilized:</span>
                      <strong className="text-white">₹{selectedProject.budget.toLocaleString('en-IN')}</strong>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-gray-400">
                    <span className="flex items-center gap-1.5"><Heart className="h-4 w-4 text-[#D4AF37]" /> Status:</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      selectedProject.status === 'Completed' ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'
                    }`}>
                      {selectedProject.status}
                    </span>
                  </div>

                </div>

                {/* Primary Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-gray-700 text-white font-bold text-xs"
                >
                  Close Details
                </button>

              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};

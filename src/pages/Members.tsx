import React, { useState } from 'react';
import { useClub } from '../context/ClubContext';
import { Member } from '../types';
import { Search, User, Mail, Phone, Calendar, ArrowLeft, Shield } from 'lucide-react';

export const Members: React.FC = () => {
  const { members, loading } = useClub();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);

  // Filter logic
  const filteredMembers = members.filter((m) => {
    const matchesSearch = 
      m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.department.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (selectedStatus === 'All') return matchesSearch;
    if (selectedStatus === 'Executive') return matchesSearch && m.department.toLowerCase().includes('exec');
    return matchesSearch && m.status === selectedStatus;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 min-h-screen">
      
      {/* Page Title */}
      <div className="text-center space-y-2">
        <span className="text-xs font-semibold text-[#D4AF37] font-mono tracking-widest uppercase">
          Elite Fellowship
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
          Club <span className="text-[#D4AF37]">Members Registry</span>
        </h1>
        <p className="text-gray-400 text-sm max-w-xl mx-auto">
          Meet the dedicated team of young leaders driving change and service initiatives across Nanganallur.
        </p>
      </div>

      {/* Filter and Search controls */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-[#002855] p-4 rounded-2xl border border-[#D4AF37]/10">
        
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name, role..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-black/20 border border-gray-700 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#D4AF37]"
          />
        </div>

        {/* Filter categories */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {['All', 'Executive', 'Active', 'Alumni'].map((status) => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                selectedStatus === status
                  ? 'bg-[#D4AF37] text-[#001B3A]'
                  : 'bg-black/20 border border-gray-700 text-gray-300 hover:text-white'
              }`}
            >
              {status === 'Executive' ? 'Exec Committee' : status}
            </button>
          ))}
        </div>

      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#D4AF37]" />
        </div>
      ) : filteredMembers.length === 0 ? (
        <div className="text-center py-20 bg-[#002855] rounded-2xl border border-[#D4AF37]/10 space-y-2">
          <User className="h-8 w-8 text-gray-500 mx-auto" />
          <p className="text-gray-300 font-medium">No members found matching filters.</p>
          <p className="text-xs text-gray-500">Try adjusting your search parameters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredMembers.map((member) => (
            <div
              key={member.id}
              onClick={() => setSelectedMember(member)}
              className="group cursor-pointer rounded-2xl bg-[#002855]/40 border border-[#D4AF37]/10 p-5 hover:border-[#D4AF37]/40 transition-all duration-300 shadow-md flex flex-col items-center text-center space-y-4"
            >
              {/* Profile Image with Gold Ring */}
              <div className="relative">
                <img
                  src={member.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150'}
                  alt={member.name}
                  className="h-24 w-24 rounded-full object-cover border-2 border-transparent group-hover:border-[#D4AF37] transition-all duration-300 shadow-inner"
                />
                <span className={`absolute bottom-0 right-1 px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-wider ${
                  member.status === 'Active' 
                    ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                    : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                }`}>
                  {member.status}
                </span>
              </div>

              {/* Text metadata */}
              <div>
                <h3 className="text-base font-bold text-white group-hover:text-[#D4AF37] transition-colors leading-snug">
                  {member.name}
                </h3>
                <p className="text-xs font-semibold text-[#D4AF37] mt-1">{member.role}</p>
                <p className="text-[10px] text-gray-500 font-mono mt-1 uppercase tracking-wider">
                  {member.department}
                </p>
              </div>

              {/* Bio snippet */}
              {member.bio && (
                <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                  {member.bio}
                </p>
              )}

              {/* Card Footer action indicator */}
              <span className="text-[10px] font-semibold text-gray-500 group-hover:text-[#D4AF37] transition-colors flex items-center gap-1 mt-auto pt-2">
                View Profile Details →
              </span>
            </div>
          ))}
        </div>
      )}

      {/* DETAIL MODAL / DRAWER */}
      {selectedMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-lg rounded-3xl bg-[#002855] border border-[#D4AF37]/20 shadow-2xl p-6 md:p-8 space-y-6">
            
            {/* Close button */}
            <button
              onClick={() => setSelectedMember(null)}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-full"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>

            {/* Header profile info */}
            <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start text-center sm:text-left">
              <img
                src={selectedMember.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150'}
                alt={selectedMember.name}
                className="h-28 w-28 rounded-2xl object-cover border-2 border-[#D4AF37] shadow-lg"
              />
              <div className="space-y-2">
                <span className="inline-flex px-2 py-0.5 rounded bg-[#D4AF37]/10 text-[#D4AF37] text-[10px] font-mono uppercase tracking-wider border border-[#D4AF37]/20">
                  {selectedMember.status} Member
                </span>
                <h2 className="text-2xl font-bold text-white">{selectedMember.name}</h2>
                <p className="text-sm font-semibold text-[#D4AF37]">{selectedMember.role}</p>
                <p className="text-xs text-gray-400 font-mono tracking-wide">{selectedMember.department}</p>
              </div>
            </div>

            {/* Bio */}
            {selectedMember.bio && (
              <div className="p-4 rounded-xl bg-black/20 border border-white/5 space-y-1">
                <p className="text-xs font-semibold text-[#D4AF37] uppercase tracking-wide">About Member</p>
                <p className="text-sm text-gray-300 leading-relaxed">{selectedMember.bio}</p>
              </div>
            )}

            {/* Structured Contact Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-medium text-gray-300">
              
              <div className="flex items-center space-x-2.5">
                <Mail className="h-4.5 w-4.5 text-[#D4AF37] shrink-0" />
                <span className="truncate" title={selectedMember.email}>{selectedMember.email}</span>
              </div>

              <div className="flex items-center space-x-2.5">
                <Phone className="h-4.5 w-4.5 text-[#D4AF37] shrink-0" />
                <span>{selectedMember.phone || 'N/A'}</span>
              </div>

              <div className="flex items-center space-x-2.5">
                <Calendar className="h-4.5 w-4.5 text-[#D4AF37] shrink-0" />
                <span>Joined Nanganallur Elite: {selectedMember.joiningYear || '2023'}</span>
              </div>

              <div className="flex items-center space-x-2.5">
                <Shield className="h-4.5 w-4.5 text-[#D4AF37] shrink-0" />
                <span>Rank / Priority: {selectedMember.rank || 'N/A'}</span>
              </div>

            </div>

            {/* Footer buttons */}
            <div className="flex gap-3 pt-2">
              <a
                href={`mailto:${selectedMember.email}`}
                className="flex-1 py-2.5 rounded-xl bg-[#D4AF37] text-[#001B3A] font-bold text-center text-xs shadow-md shadow-[#D4AF37]/10 hover:brightness-110 active:scale-95 transition-all"
              >
                Send Email
              </a>
              <button
                onClick={() => setSelectedMember(null)}
                className="flex-1 py-2.5 rounded-xl bg-white/5 border border-gray-700 text-white font-medium text-xs hover:bg-white/10"
              >
                Go Back
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

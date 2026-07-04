import React, { useState } from 'react';
import { useClub } from '../context/ClubContext';
import { Member, Project, Event, GalleryItem, Achievement, Message } from '../types';
import { Logo } from '../components/Logo';
import { 
  Plus, Edit, Trash2, Mail, ShieldCheck, LogIn, Key, RefreshCw, Eye, Check, Inbox, Users, HeartHandshake, Calendar, Image as ImageIcon, Trophy 
} from 'lucide-react';

export const Admin: React.FC = () => {
  const { 
    currentUser, isAdmin, loginWithGoogle, seedInitialData, loading,
    members, addMember, updateMember, deleteMember,
    projects, addProject, updateProject, deleteProject,
    events, addEvent, updateEvent, deleteEvent,
    gallery, addGalleryItem, updateGalleryItem, deleteGalleryItem,
    achievements, addAchievement, updateAchievement, deleteAchievement,
    messages, updateMessageStatus, deleteMessage
  } = useClub();

  const [activeSubTab, setActiveSubTab] = useState<'members' | 'projects' | 'events' | 'gallery' | 'achievements' | 'messages'>('members');
  
  // Managing modal state for CRUD
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form states matching types strictly
  const [memberForm, setMemberForm] = useState<Omit<Member, 'id'>>({
    name: '', role: '', email: '', phone: '', avatarUrl: '', department: 'Executive Committee', joiningYear: 2026, status: 'Active', bio: '', rank: 10
  });

  const [projectForm, setProjectForm] = useState<Omit<Project, 'id'>>({
    title: '', description: '', category: 'Community Service', status: 'Upcoming', date: '2026-06-29', coverImage: '', content: '', budget: 0, volunteerCount: 15, impact: ''
  });

  const [eventForm, setEventForm] = useState<Omit<Event, 'id'>>({
    title: '', description: '', date: '2026-07-01', startTime: '10:00', endTime: '12:00', location: '', category: 'Meeting', coverImage: '', registeredCount: 0
  });

  const [galleryForm, setGalleryForm] = useState<Omit<GalleryItem, 'id'>>({
    title: '', albumName: 'Project Vidya', imageUrl: '', caption: '', createdAt: new Date().toISOString()
  });

  const [achievementForm, setAchievementForm] = useState<Omit<Achievement, 'id'>>({
    title: '', description: '', date: '2026-06-29', category: 'District Award', badgeIcon: 'Award', rank: 5
  });

  // Verification Screen
  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto my-20 px-6 py-12 rounded-3xl bg-[#002855] border border-[#D4AF37]/20 shadow-2xl text-center space-y-6">
        <div className="flex justify-center">
          <Logo className="w-32 h-32 drop-shadow-[0_4px_16px_rgba(212,175,55,0.25)] hover:scale-105 transition-transform duration-300" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-extrabold text-white tracking-tight">Admin Gate</h2>
          <p className="text-gray-400 text-xs leading-relaxed">
            The database CRUD console is strictly restricted to club managers. The bootstrapped administrator account is registered as: <strong className="text-[#D4AF37]">ssivanesh544@gmail.com</strong>.
          </p>
        </div>

        {currentUser ? (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
            Signed in as <strong className="text-white">{currentUser.email}</strong>, which does not have admin privileges. If this is a mistake, please contact the secretariat.
          </div>
        ) : (
          <p className="text-[10px] text-gray-500 font-mono">Sign in with the administrator Google account below.</p>
        )}

        <button
          onClick={loginWithGoogle}
          className="w-full py-3 bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-[#001B3A] font-bold rounded-xl shadow-lg hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-1.5 text-sm"
        >
          <LogIn className="h-5 w-5" />
          Verify Admin & Continue
        </button>
      </div>
    );
  }

  // --- CRUD HANDLERS ---

  const handleOpenCreate = () => {
    setEditingId(null);
    setShowModal(true);
    // Reset specific forms
    if (activeSubTab === 'members') setMemberForm({ name: '', role: '', email: '', phone: '', avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200', department: 'Executive Committee', joiningYear: 2026, status: 'Active', bio: '', rank: 10 });
    if (activeSubTab === 'projects') setProjectForm({ title: '', description: '', category: 'Community Service', status: 'Upcoming', date: '2026-06-29', coverImage: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800', content: '', budget: 0, volunteerCount: 15, impact: '' });
    if (activeSubTab === 'events') setEventForm({ title: '', description: '', date: '2026-07-01', startTime: '10:00', endTime: '12:00', location: '', category: 'Meeting', coverImage: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800', registeredCount: 0 });
    if (activeSubTab === 'gallery') setGalleryForm({ title: '', albumName: 'Project Vidya', imageUrl: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=800', caption: '', createdAt: new Date().toISOString() });
    if (activeSubTab === 'achievements') setAchievementForm({ title: '', description: '', date: '2026-06-29', category: 'District Award', badgeIcon: 'Award', rank: 5 });
  };

  const handleOpenEdit = (item: any) => {
    setEditingId(item.id);
    setShowModal(true);
    if (activeSubTab === 'members') setMemberForm({ ...item });
    if (activeSubTab === 'projects') setProjectForm({ ...item });
    if (activeSubTab === 'events') setEventForm({ ...item });
    if (activeSubTab === 'gallery') setGalleryForm({ ...item });
    if (activeSubTab === 'achievements') setAchievementForm({ ...item });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (activeSubTab === 'members') {
        if (editingId) await updateMember(editingId, memberForm);
        else await addMember(memberForm);
      } else if (activeSubTab === 'projects') {
        const payload = { ...projectForm, budget: Number(projectForm.budget), volunteerCount: Number(projectForm.volunteerCount) };
        if (editingId) await updateProject(editingId, payload);
        else await addProject(payload);
      } else if (activeSubTab === 'events') {
        const payload = { ...eventForm, registeredCount: Number(eventForm.registeredCount) };
        if (editingId) await updateEvent(editingId, payload);
        else await addEvent(payload);
      } else if (activeSubTab === 'gallery') {
        if (editingId) await updateGalleryItem(editingId, galleryForm);
        else await addGalleryItem(galleryForm);
      } else if (activeSubTab === 'achievements') {
        const payload = { ...achievementForm, rank: Number(achievementForm.rank) };
        if (editingId) await updateAchievement(editingId, payload);
        else await addAchievement(payload);
      }
      setShowModal(false);
    } catch (err) {
      alert(`Save failed. Please review values. Details: ${err}`);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you absolutely sure you want to delete this elite database document? This operation cannot be undone.')) return;
    try {
      if (activeSubTab === 'members') await deleteMember(id);
      if (activeSubTab === 'projects') await deleteProject(id);
      if (activeSubTab === 'events') await deleteEvent(id);
      if (activeSubTab === 'gallery') await deleteGalleryItem(id);
      if (activeSubTab === 'achievements') await deleteAchievement(id);
    } catch (err) {
      alert(`Delete operation rejected: ${err}`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 min-h-screen">
      
      {/* Header section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#002855] p-6 rounded-3xl border border-[#D4AF37]/10">
        <div className="space-y-1">
          <h1 className="text-2xl md:text-3xl font-extrabold text-white flex items-center gap-2">
            <ShieldCheck className="h-8 w-8 text-[#D4AF37]" />
            Elite Admin Control
          </h1>
          <p className="text-xs text-gray-400 font-mono">
            Welcome back, <strong className="text-white">{currentUser?.displayName}</strong> ({currentUser?.email})
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {/* Seeding helper button */}
          <button
            onClick={seedInitialData}
            className="px-4 py-2 bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 rounded-xl text-xs font-semibold flex items-center gap-1.5 hover:bg-[#D4AF37]/20 transition-all cursor-pointer"
            title="Populate live Firestore database with beautiful default Rotaract elite profiles and initiatives."
          >
            <RefreshCw className="h-4 w-4" />
            Seed Default Database Records
          </button>
          
          <button
            onClick={handleOpenCreate}
            className="px-4 py-2 bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-[#001B3A] font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-md shadow-[#D4AF37]/10 hover:brightness-110 transition-all cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Add New Document
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1 border-b border-gray-800 pb-2">
        {(['members', 'projects', 'events', 'gallery', 'achievements', 'messages'] as const).map((tab) => {
          const tabLabels = {
            members: 'Members List',
            projects: 'Service Projects',
            events: 'Club Events',
            gallery: 'Gallery Photos',
            achievements: 'Achievements',
            messages: 'Inbox Submissions'
          };
          const tabIcons = {
            members: <Users className="h-4 w-4" />,
            projects: <HeartHandshake className="h-4 w-4" />,
            events: <Calendar className="h-4 w-4" />,
            gallery: <ImageIcon className="h-4 w-4" />,
            achievements: <Trophy className="h-4 w-4" />,
            messages: <Inbox className="h-4 w-4" />
          };

          return (
            <button
              key={tab}
              onClick={() => setActiveSubTab(tab)}
              className={`px-4 py-2.5 rounded-t-xl text-xs font-semibold flex items-center gap-2 border-b-2 transition-all ${
                activeSubTab === tab
                  ? 'border-[#D4AF37] text-[#D4AF37] bg-[#D4AF37]/5'
                  : 'border-transparent text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {tabIcons[tab]}
              {tabLabels[tab]}
            </button>
          );
        })}
      </div>

      {/* Table Data list views depending on sub-tab */}
      <div className="bg-[#002855] rounded-3xl border border-[#D4AF37]/10 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#D4AF37]" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            
            {/* 1. MEMBERS CRUD TABLE */}
            {activeSubTab === 'members' && (
              <table className="min-w-full text-xs text-left text-gray-300">
                <thead className="bg-[#001B3A] text-gray-400 uppercase font-mono tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Name / Role</th>
                    <th className="px-6 py-4">Department</th>
                    <th className="px-6 py-4">Contact Detail</th>
                    <th className="px-6 py-4 text-center">Rank</th>
                    <th className="px-6 py-4 text-center">Status</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-medium">
                  {members.map((m) => (
                    <tr key={m.id} className="hover:bg-white/5">
                      <td className="px-6 py-4 flex items-center space-x-3">
                        <img src={m.avatarUrl} alt={m.name} className="h-9 w-9 rounded-full object-cover border border-gray-700" />
                        <div>
                          <p className="text-white font-bold text-sm">{m.name}</p>
                          <p className="text-[#D4AF37] text-[10px] font-mono">{m.role}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-mono">{m.department}</td>
                      <td className="px-6 py-4 space-y-0.5">
                        <p className="text-white">{m.email}</p>
                        <p className="text-gray-500 font-mono">{m.phone}</p>
                      </td>
                      <td className="px-6 py-4 text-center font-mono font-bold text-white">#{m.rank}</td>
                      <td className="px-6 py-4 text-center">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${m.status === 'Active' ? 'bg-green-500/10 text-green-400' : 'bg-yellow-500/10 text-yellow-400'}`}>
                          {m.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button onClick={() => handleOpenEdit(m)} className="p-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 rounded-lg" title="Edit Member"><Edit className="h-4 w-4" /></button>
                          <button onClick={() => handleDelete(m.id)} className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg" title="Delete Member"><Trash2 className="h-4 w-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {/* 2. PROJECTS CRUD TABLE */}
            {activeSubTab === 'projects' && (
              <table className="min-w-full text-xs text-left text-gray-300">
                <thead className="bg-[#001B3A] text-gray-400 uppercase font-mono tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Project Details</th>
                    <th className="px-6 py-4">Avenue / Category</th>
                    <th className="px-6 py-4">Impact Goal</th>
                    <th className="px-6 py-4">Launch Date</th>
                    <th className="px-6 py-4 text-center">Status</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-medium">
                  {projects.map((p) => (
                    <tr key={p.id} className="hover:bg-white/5">
                      <td className="px-6 py-4 flex items-center space-x-3">
                        <img src={p.coverImage} alt={p.title} className="h-10 w-16 object-cover rounded border border-gray-700" />
                        <div>
                          <p className="text-white font-bold text-sm line-clamp-1">{p.title}</p>
                          <p className="text-gray-500 text-[10px] line-clamp-1">{p.description}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-[#D4AF37] font-semibold">{p.category}</td>
                      <td className="px-6 py-4 text-white italic">"{p.impact}"</td>
                      <td className="px-6 py-4 font-mono">{p.date}</td>
                      <td className="px-6 py-4 text-center">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${p.status === 'Completed' ? 'bg-green-500/10 text-green-400' : 'bg-blue-500/10 text-blue-400'}`}>
                          {p.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button onClick={() => handleOpenEdit(p)} className="p-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 rounded-lg"><Edit className="h-4 w-4" /></button>
                          <button onClick={() => handleDelete(p.id)} className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg"><Trash2 className="h-4 w-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {/* 3. EVENTS CRUD TABLE */}
            {activeSubTab === 'events' && (
              <table className="min-w-full text-xs text-left text-gray-300">
                <thead className="bg-[#001B3A] text-gray-400 uppercase font-mono tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Event Details</th>
                    <th className="px-6 py-4">Location</th>
                    <th className="px-6 py-4 font-mono">Date / Time</th>
                    <th className="px-6 py-4 text-center">Registrants</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-medium">
                  {events.map((e) => (
                    <tr key={e.id} className="hover:bg-white/5">
                      <td className="px-6 py-4 flex items-center space-x-3">
                        <img src={e.coverImage} alt={e.title} className="h-10 w-16 object-cover rounded border border-gray-700" />
                        <div>
                          <p className="text-white font-bold text-sm">{e.title}</p>
                          <p className="text-gray-500 text-[10px] font-mono">{e.category || 'Meeting'}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-300 max-w-[150px] truncate">{e.location}</td>
                      <td className="px-6 py-4 font-mono space-y-0.5">
                        <p className="text-white">{e.date}</p>
                        <p className="text-[#D4AF37] text-[10px]">{e.startTime} - {e.endTime || 'End'}</p>
                      </td>
                      <td className="px-6 py-4 text-center font-bold text-[#D4AF37] font-mono">{e.registeredCount || 0}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button onClick={() => handleOpenEdit(e)} className="p-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 rounded-lg"><Edit className="h-4 w-4" /></button>
                          <button onClick={() => handleDelete(e.id)} className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg"><Trash2 className="h-4 w-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {/* 4. GALLERY CRUD TABLE */}
            {activeSubTab === 'gallery' && (
              <table className="min-w-full text-xs text-left text-gray-300">
                <thead className="bg-[#001B3A] text-gray-400 uppercase font-mono tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Photo Preview</th>
                    <th className="px-6 py-4">Title / Caption</th>
                    <th className="px-6 py-4">Album Name</th>
                    <th className="px-6 py-4">Upload Timestamp</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-medium">
                  {gallery.map((g) => (
                    <tr key={g.id} className="hover:bg-white/5">
                      <td className="px-6 py-4">
                        <img src={g.imageUrl} alt={g.title} className="h-10 w-16 object-cover rounded border border-gray-700" />
                      </td>
                      <td className="px-6 py-4 space-y-0.5">
                        <p className="text-white font-bold">{g.title}</p>
                        <p className="text-gray-500 line-clamp-1">{g.caption}</p>
                      </td>
                      <td className="px-6 py-4 font-semibold text-[#D4AF37]">{g.albumName}</td>
                      <td className="px-6 py-4 font-mono">{new Date(g.createdAt).toLocaleDateString()}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button onClick={() => handleOpenEdit(g)} className="p-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 rounded-lg"><Edit className="h-4 w-4" /></button>
                          <button onClick={() => handleDelete(g.id)} className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg"><Trash2 className="h-4 w-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {/* 5. ACHIEVEMENTS CRUD TABLE */}
            {activeSubTab === 'achievements' && (
              <table className="min-w-full text-xs text-left text-gray-300">
                <thead className="bg-[#001B3A] text-gray-400 uppercase font-mono tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Award Title</th>
                    <th className="px-6 py-4">Award Category</th>
                    <th className="px-6 py-4">Badge Icon</th>
                    <th className="px-6 py-4">Recognition Date</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-medium">
                  {achievements.map((a) => (
                    <tr key={a.id} className="hover:bg-white/5">
                      <td className="px-6 py-4 space-y-0.5">
                        <p className="text-white font-bold text-sm">{a.title}</p>
                        <p className="text-gray-500 line-clamp-1">{a.description}</p>
                      </td>
                      <td className="px-6 py-4 text-white font-semibold">{a.category}</td>
                      <td className="px-6 py-4 font-mono text-[#D4AF37]">{a.badgeIcon}</td>
                      <td className="px-6 py-4 font-mono">{a.date}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button onClick={() => handleOpenEdit(a)} className="p-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 rounded-lg"><Edit className="h-4 w-4" /></button>
                          <button onClick={() => handleDelete(a.id)} className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg"><Trash2 className="h-4 w-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {/* 6. MESSAGE INBOX READER (No custom Add modal, but action statuses are available) */}
            {activeSubTab === 'messages' && (
              <div className="p-6 space-y-6">
                {messages.length === 0 ? (
                  <div className="text-center py-12 space-y-2 text-gray-400">
                    <Mail className="h-8 w-8 text-gray-600 mx-auto" />
                    <p className="text-sm font-semibold">Inquiries inbox is completely empty!</p>
                    <p className="text-xs">Incoming messages submitted through the Contact tab will show up here in real-time.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {messages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`p-5 rounded-2xl border text-xs space-y-4 transition-all ${
                          msg.status === 'unread'
                            ? 'bg-[#001B3A] border-[#D4AF37]/40'
                            : 'bg-black/20 border-white/5 text-gray-400'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-[#D4AF37] font-mono uppercase tracking-wider text-[10px]">
                              Inquiry • {new Date(msg.createdAt).toLocaleDateString()}
                            </p>
                            <h3 className="text-base font-bold text-white tracking-tight mt-1">
                              {msg.subject}
                            </h3>
                          </div>
                          
                          <span className={`px-2 py-0.5 rounded font-mono font-bold uppercase text-[9px] ${
                            msg.status === 'unread' 
                              ? 'bg-red-500/20 text-red-400' 
                              : msg.status === 'read' 
                              ? 'bg-blue-500/20 text-blue-400' 
                              : 'bg-green-500/20 text-green-400'
                          }`}>
                            {msg.status}
                          </span>
                        </div>

                        <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
                          <p className="text-[10px] text-gray-500 font-mono">From: <strong className="text-white">{msg.name}</strong> ({msg.email})</p>
                          <p className="text-sm text-gray-200 whitespace-pre-wrap font-medium pt-1.5 leading-relaxed">
                            {msg.message}
                          </p>
                        </div>

                        {/* Interactive Message Actions */}
                        <div className="flex gap-2 justify-end">
                          {msg.status === 'unread' && (
                            <button
                              onClick={() => updateMessageStatus(msg.id, 'read')}
                              className="px-3 py-1.5 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 rounded-lg flex items-center gap-1 font-semibold"
                            >
                              <Eye className="h-4 w-4" /> Mark as Read
                            </button>
                          )}
                          {msg.status !== 'replied' && (
                            <button
                              onClick={() => updateMessageStatus(msg.id, 'replied')}
                              className="px-3 py-1.5 bg-green-500/10 hover:bg-green-500/20 text-green-400 rounded-lg flex items-center gap-1 font-semibold"
                            >
                              <Check className="h-4 w-4" /> Mark Replied
                            </button>
                          )}
                          <button
                            onClick={() => {
                              if (confirm('Delete this contact form entry?')) deleteMessage(msg.id);
                            }}
                            className="p-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg"
                            title="Delete Inquiry"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

          </div>
        )}
      </div>

      {/* REUSABLE FORM MODAL FOR CREATE/EDIT CRUD */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="relative w-full max-w-xl rounded-3xl bg-[#002855] border border-[#D4AF37]/20 shadow-2xl p-6 md:p-8 space-y-6 my-8 max-h-[90vh] overflow-y-auto">
            
            <div className="space-y-1.5">
              <h2 className="text-xl font-bold text-white tracking-tight">
                {editingId ? 'Edit Existing Document' : 'Add New Elite Record'}
              </h2>
              <p className="text-xs text-gray-400">
                Form inputs are synced with your firestore database schema rules.
              </p>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs font-semibold text-gray-300">
              
              {/* MEMBER FORM FIELDS */}
              {activeSubTab === 'members' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-mono uppercase tracking-wider text-gray-400">Full Name:</label>
                      <input type="text" required value={memberForm.name} onChange={(e) => setMemberForm({ ...memberForm, name: e.target.value })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-mono uppercase tracking-wider text-gray-400">Club Role:</label>
                      <input type="text" required value={memberForm.role} onChange={(e) => setMemberForm({ ...memberForm, role: e.target.value })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-mono uppercase tracking-wider text-gray-400">Official Email:</label>
                      <input type="email" required value={memberForm.email} onChange={(e) => setMemberForm({ ...memberForm, email: e.target.value })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-mono uppercase tracking-wider text-gray-400">Phone Contact:</label>
                      <input type="text" value={memberForm.phone} onChange={(e) => setMemberForm({ ...memberForm, phone: e.target.value })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-mono uppercase tracking-wider text-gray-400">Avatar Photo URL:</label>
                      <input type="text" value={memberForm.avatarUrl} onChange={(e) => setMemberForm({ ...memberForm, avatarUrl: e.target.value })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-mono uppercase tracking-wider text-gray-400">Department / Committee:</label>
                      <input type="text" value={memberForm.department} onChange={(e) => setMemberForm({ ...memberForm, department: e.target.value })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="font-mono uppercase tracking-wider text-gray-400">Joining Year:</label>
                      <input type="number" value={memberForm.joiningYear} onChange={(e) => setMemberForm({ ...memberForm, joiningYear: Number(e.target.value) })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-mono uppercase tracking-wider text-gray-400">Sort Priority / Rank:</label>
                      <input type="number" value={memberForm.rank} onChange={(e) => setMemberForm({ ...memberForm, rank: Number(e.target.value) })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-mono uppercase tracking-wider text-gray-400">Status:</label>
                      <select value={memberForm.status} onChange={(e) => setMemberForm({ ...memberForm, status: e.target.value as any })} className="w-full px-3 py-2.5 bg-black/40 border border-gray-700 rounded-lg text-white text-xs">
                        <option value="Active">Active</option>
                        <option value="Alumni">Alumni</option>
                        <option value="Honorary">Honorary</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="font-mono uppercase tracking-wider text-gray-400">Short Bio:</label>
                    <textarea rows={3} value={memberForm.bio} onChange={(e) => setMemberForm({ ...memberForm, bio: e.target.value })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm leading-relaxed" />
                  </div>
                </div>
              )}

              {/* PROJECT FORM FIELDS */}
              {activeSubTab === 'projects' && (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="font-mono uppercase tracking-wider text-gray-400">Project Title:</label>
                    <input type="text" required value={projectForm.title} onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-mono uppercase tracking-wider text-gray-400">Avenue / Category:</label>
                      <select value={projectForm.category} onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value as any })} className="w-full px-3 py-2.5 bg-black/40 border border-gray-700 rounded-lg text-white text-xs">
                        <option value="Community Service">Community Service</option>
                        <option value="Club Service">Club Service</option>
                        <option value="Professional Development">Professional Development</option>
                        <option value="International Service">International Service</option>
                        <option value="Vocational Service">Vocational Service</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="font-mono uppercase tracking-wider text-gray-400">Project Status:</label>
                      <select value={projectForm.status} onChange={(e) => setProjectForm({ ...projectForm, status: e.target.value as any })} className="w-full px-3 py-2.5 bg-black/40 border border-gray-700 rounded-lg text-white text-xs">
                        <option value="Upcoming">Upcoming</option>
                        <option value="Ongoing">Ongoing</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-mono uppercase tracking-wider text-gray-400">Launch Date:</label>
                      <input type="date" required value={projectForm.date} onChange={(e) => setProjectForm({ ...projectForm, date: e.target.value })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-mono uppercase tracking-wider text-gray-400">Cover Photo URL:</label>
                      <input type="text" value={projectForm.coverImage} onChange={(e) => setProjectForm({ ...projectForm, coverImage: e.target.value })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="font-mono uppercase tracking-wider text-gray-400">Project Budget (INR):</label>
                      <input type="number" value={projectForm.budget} onChange={(e) => setProjectForm({ ...projectForm, budget: Number(e.target.value) })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-mono uppercase tracking-wider text-gray-400">Volunteers Count:</label>
                      <input type="number" value={projectForm.volunteerCount} onChange={(e) => setProjectForm({ ...projectForm, volunteerCount: Number(e.target.value) })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-mono uppercase tracking-wider text-gray-400">Impact Statement:</label>
                      <input type="text" placeholder="e.g. 500+ lives benefited" value={projectForm.impact} onChange={(e) => setProjectForm({ ...projectForm, impact: e.target.value })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm" />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="font-mono uppercase tracking-wider text-gray-400">Short Description:</label>
                    <input type="text" required value={projectForm.description} onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm" />
                  </div>

                  <div className="space-y-1">
                    <label className="font-mono uppercase tracking-wider text-gray-400">Narrative content / Detailed findings:</label>
                    <textarea rows={4} value={projectForm.content} onChange={(e) => setProjectForm({ ...projectForm, content: e.target.value })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm leading-relaxed" />
                  </div>
                </div>
              )}

              {/* EVENT FORM FIELDS */}
              {activeSubTab === 'events' && (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="font-mono uppercase tracking-wider text-gray-400">Event Title:</label>
                    <input type="text" required value={eventForm.title} onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-mono uppercase tracking-wider text-gray-400">Event Date:</label>
                      <input type="date" required value={eventForm.date} onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-mono uppercase tracking-wider text-gray-400">Event Category:</label>
                      <input type="text" required placeholder="e.g. Club Service, General Assembly" value={eventForm.category} onChange={(e) => setEventForm({ ...eventForm, category: e.target.value })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="font-mono uppercase tracking-wider text-gray-400">Start Time:</label>
                      <input type="text" required placeholder="e.g. 10:00" value={eventForm.startTime} onChange={(e) => setEventForm({ ...eventForm, startTime: e.target.value })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-mono uppercase tracking-wider text-gray-400">End Time:</label>
                      <input type="text" placeholder="e.g. 13:00" value={eventForm.endTime} onChange={(e) => setEventForm({ ...eventForm, endTime: e.target.value })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-mono uppercase tracking-wider text-gray-400">Registrant Seats count:</label>
                      <input type="number" value={eventForm.registeredCount} onChange={(e) => setEventForm({ ...eventForm, registeredCount: Number(e.target.value) })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-mono uppercase tracking-wider text-gray-400">Venue / Location:</label>
                      <input type="text" required placeholder="Nanganallur Community Centre" value={eventForm.location} onChange={(e) => setEventForm({ ...eventForm, location: e.target.value })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-mono uppercase tracking-wider text-gray-400">Cover Photo URL:</label>
                      <input type="text" value={eventForm.coverImage} onChange={(e) => setEventForm({ ...eventForm, coverImage: e.target.value })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm" />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="font-mono uppercase tracking-wider text-gray-400">Event Description:</label>
                    <textarea rows={3} required value={eventForm.description} onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm leading-relaxed" />
                  </div>
                </div>
              )}

              {/* GALLERY FORM FIELDS */}
              {activeSubTab === 'gallery' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-mono uppercase tracking-wider text-gray-400">Photo Title:</label>
                      <input type="text" required value={galleryForm.title} onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-mono uppercase tracking-wider text-gray-400">Album Name:</label>
                      <input type="text" required placeholder="e.g. Project Vidya" value={galleryForm.albumName} onChange={(e) => setGalleryForm({ ...galleryForm, albumName: e.target.value })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm" />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="font-mono uppercase tracking-wider text-gray-400">Photo URL:</label>
                    <input type="text" required value={galleryForm.imageUrl} onChange={(e) => setGalleryForm({ ...galleryForm, imageUrl: e.target.value })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm" />
                  </div>

                  <div className="space-y-1">
                    <label className="font-mono uppercase tracking-wider text-gray-400">Photo Caption:</label>
                    <textarea rows={3} value={galleryForm.caption} onChange={(e) => setGalleryForm({ ...galleryForm, caption: e.target.value })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm leading-relaxed" />
                  </div>
                </div>
              )}

              {/* ACHIEVEMENTS FORM FIELDS */}
              {activeSubTab === 'achievements' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-mono uppercase tracking-wider text-gray-400">Award Title:</label>
                      <input type="text" required value={achievementForm.title} onChange={(e) => setAchievementForm({ ...achievementForm, title: e.target.value })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-mono uppercase tracking-wider text-gray-400">Recognition Date:</label>
                      <input type="date" required value={achievementForm.date} onChange={(e) => setAchievementForm({ ...achievementForm, date: e.target.value })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="font-mono uppercase tracking-wider text-gray-400">Award Category:</label>
                      <input type="text" required placeholder="District Award" value={achievementForm.category} onChange={(e) => setAchievementForm({ ...achievementForm, category: e.target.value })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-mono uppercase tracking-wider text-gray-400">Badge Icon Type:</label>
                      <select value={achievementForm.badgeIcon} onChange={(e) => setAchievementForm({ ...achievementForm, badgeIcon: e.target.value })} className="w-full px-3 py-2.5 bg-black/40 border border-gray-700 rounded-lg text-white text-xs">
                        <option value="Trophy">Trophy</option>
                        <option value="Award">Award Badge</option>
                        <option value="Star">Sparkle Star</option>
                        <option value="Shield">Protection Shield</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="font-mono uppercase tracking-wider text-gray-400">Rank Weight:</label>
                      <input type="number" value={achievementForm.rank} onChange={(e) => setAchievementForm({ ...achievementForm, rank: Number(e.target.value) })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm" />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="font-mono uppercase tracking-wider text-gray-400">Narrative Description:</label>
                    <textarea rows={3} required value={achievementForm.description} onChange={(e) => setAchievementForm({ ...achievementForm, description: e.target.value })} className="w-full px-3 py-2 bg-black/20 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#D4AF37] text-sm leading-relaxed" />
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t border-white/5">
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-[#001B3A] font-bold text-xs"
                >
                  Save to Database
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-2.5 rounded-xl bg-white/5 border border-gray-700 text-white font-medium text-xs hover:bg-white/10"
                >
                  Cancel
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};

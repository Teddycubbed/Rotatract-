import React, { useState } from 'react';
import { useClub } from '../context/ClubContext';
import { GalleryItem } from '../types';
import { ChevronLeft, ChevronRight, X, Image as ImageIcon, Calendar } from 'lucide-react';

export const Gallery: React.FC = () => {
  const { gallery, loading } = useClub();
  const [selectedAlbum, setSelectedAlbum] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Extract unique album names dynamically
  const albums = ['All', ...Array.from(new Set(gallery.map((g) => g.albumName)))];

  // Filtered list
  const filteredPhotos = selectedAlbum === 'All'
    ? gallery
    : gallery.filter((p) => p.albumName === selectedAlbum);

  // Lightbox handlers
  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const navigateLightbox = (direction: 'prev' | 'next') => {
    if (lightboxIndex === null) return;
    let nextIndex = direction === 'next' ? lightboxIndex + 1 : lightboxIndex - 1;
    
    if (nextIndex >= filteredPhotos.length) {
      nextIndex = 0; // Wrap around to first
    } else if (nextIndex < 0) {
      nextIndex = filteredPhotos.length - 1; // Wrap around to last
    }
    setLightboxIndex(nextIndex);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 min-h-screen">
      
      {/* Page Title */}
      <div className="text-center space-y-2">
        <span className="text-xs font-semibold text-[#D4AF37] font-mono tracking-widest uppercase">
          Elite Memoirs
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
          Service <span className="text-[#D4AF37]">Gallery</span>
        </h1>
        <p className="text-gray-400 text-sm max-w-xl mx-auto">
          Visual chronicles of our service on fields, meetings of fellowship, and recognition ceremonies.
        </p>
      </div>

      {/* Album Filters */}
      <div className="flex flex-wrap gap-2 justify-center bg-[#002855] p-4 rounded-2xl border border-[#D4AF37]/10">
        {albums.map((album) => (
          <button
            key={album}
            onClick={() => setSelectedAlbum(album)}
            className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              selectedAlbum === album
                ? 'bg-[#D4AF37] text-[#001B3A]'
                : 'bg-black/20 border border-gray-700 text-gray-300 hover:text-white'
            }`}
          >
            {album}
          </button>
        ))}
      </div>

      {/* Photos Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[...Array(6)].map((_, idx) => (
            <div key={idx} className="animate-pulse relative rounded-2xl overflow-hidden bg-[#002855]/20 border border-[#D4AF37]/10 h-64 shadow-md flex flex-col justify-end p-5 space-y-2">
              <div className="absolute inset-0 bg-[#001B3A]/40" />
              <div className="relative z-10 w-1/3 h-3 bg-gray-700/80 rounded" />
              <div className="relative z-10 w-2/3 h-5 bg-gray-600/80 rounded" />
            </div>
          ))}
        </div>
      ) : filteredPhotos.length === 0 ? (
        <div className="text-center py-20 bg-[#002855] rounded-2xl border border-[#D4AF37]/10 space-y-2">
          <ImageIcon className="h-8 w-8 text-gray-500 mx-auto" />
          <p className="text-gray-300 font-medium">No photos found in this album.</p>
          <p className="text-xs text-gray-500">Admins can upload photos via the dashboard.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredPhotos.map((photo, index) => (
            <div
              key={photo.id}
              onClick={() => openLightbox(index)}
              className="group cursor-pointer relative rounded-2xl overflow-hidden bg-[#002855]/40 border border-[#D4AF37]/10 h-64 shadow-md transition-all duration-300 hover:border-[#D4AF37]/40"
            >
              <img
                src={photo.imageUrl || 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=800'}
                alt={photo.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#002855] via-[#002855]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                <span className="text-[10px] font-bold text-[#D4AF37] tracking-wider uppercase font-mono">
                  {photo.albumName}
                </span>
                <h3 className="text-base font-bold text-white mt-1">
                  {photo.title}
                </h3>
                {photo.caption && (
                  <p className="text-xs text-gray-300 mt-1 line-clamp-2 leading-snug">
                    {photo.caption}
                  </p>
                )}
              </div>

              {/* Minimal persistent stamp */}
              <span className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded text-[9px] font-semibold text-[#D4AF37] uppercase font-mono border border-white/5 opacity-100 group-hover:opacity-0 transition-opacity">
                {photo.albumName}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* IMMERSIVE FULLSCREEN LIGHTBOX VIEWER */}
      {lightboxIndex !== null && filteredPhotos[lightboxIndex] && (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between p-4 md:p-6 select-none animate-fade-in">
          
          {/* Lightbox Topbar */}
          <div className="flex items-center justify-between text-white border-b border-white/5 pb-4">
            <div>
              <p className="text-xs font-mono text-[#D4AF37] tracking-wider uppercase">
                {filteredPhotos[lightboxIndex].albumName} • Photo {lightboxIndex + 1} of {filteredPhotos.length}
              </p>
              <h2 className="text-lg font-bold tracking-tight">
                {filteredPhotos[lightboxIndex].title}
              </h2>
            </div>
            
            <button
              onClick={closeLightbox}
              className="p-2.5 hover:bg-white/10 text-gray-300 hover:text-white rounded-full transition-colors border border-white/10"
              title="Close Viewer"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Lightbox Mid: Main Content Area + Navigation */}
          <div className="flex-1 flex items-center justify-between gap-4 py-4 relative">
            
            {/* Left navigation */}
            <button
              onClick={() => navigateLightbox('prev')}
              className="absolute left-2 md:left-6 z-10 p-3 bg-black/60 backdrop-blur-sm hover:bg-black/80 rounded-full text-[#D4AF37] border border-white/10 hover:scale-105 active:scale-95 transition-all"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Img Container */}
            <div className="mx-auto max-w-5xl max-h-[70vh] flex items-center justify-center p-2">
              <img
                src={filteredPhotos[lightboxIndex].imageUrl}
                alt={filteredPhotos[lightboxIndex].title}
                className="max-w-full max-h-[70vh] object-contain rounded-xl shadow-2xl border border-white/10 select-none"
              />
            </div>

            {/* Right navigation */}
            <button
              onClick={() => navigateLightbox('next')}
              className="absolute right-2 md:right-6 z-10 p-3 bg-black/60 backdrop-blur-sm hover:bg-black/80 rounded-full text-[#D4AF37] border border-white/10 hover:scale-105 active:scale-95 transition-all"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

          </div>

          {/* Lightbox Bottombar: Caption and timestamps */}
          <div className="text-center text-gray-400 space-y-2 border-t border-white/5 pt-4 max-w-2xl mx-auto">
            {filteredPhotos[lightboxIndex].caption && (
              <p className="text-sm leading-relaxed text-gray-300">
                {filteredPhotos[lightboxIndex].caption}
              </p>
            )}
            
            {filteredPhotos[lightboxIndex].createdAt && (
              <p className="text-[10px] font-mono text-gray-500 flex items-center justify-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-[#D4AF37]" /> Logged: {new Date(filteredPhotos[lightboxIndex].createdAt).toLocaleDateString()}
              </p>
            )}
          </div>

        </div>
      )}

    </div>
  );
};

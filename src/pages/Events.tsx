import React, { useState } from 'react';
import { useClub } from '../context/ClubContext';
import { Event } from '../types';
import { Calendar as CalendarIcon, MapPin, Clock, CheckCircle, Award, Users, AlertCircle } from 'lucide-react';

export const Events: React.FC = () => {
  const { events, updateEvent, currentUser, loginWithGoogle, loading } = useClub();
  
  // Manage current calendar view (default: July 2026)
  const [currentYear, setCurrentYear] = useState(2026);
  const [currentMonth, setCurrentMonth] = useState(6); // 0-indexed (6 = July)
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [registeredEventIds, setRegisteredEventIds] = useState<string[]>([]);

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Helper: Get days in month
  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  // Helper: Get starting weekday of month (0 = Sunday, 1 = Monday...)
  const getStartDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };

  const totalDays = getDaysInMonth(currentYear, currentMonth);
  const startDayOfWeek = getStartDayOfMonth(currentYear, currentMonth);

  // Generate date matching string format (YYYY-MM-DD)
  const getDateString = (day: number) => {
    const mm = String(currentMonth + 1).padStart(2, '0');
    const dd = String(day).padStart(2, '0');
    return `${currentYear}-${mm}-${dd}`;
  };

  // Check if a day has events
  const getEventsForDay = (day: number): Event[] => {
    const formattedDate = getDateString(day);
    return events.filter((e) => e.date === formattedDate);
  };

  // Register for Event Handler
  const handleRegister = async (event: Event) => {
    if (!currentUser) {
      if (confirm('You must be logged in with Google to register for this elite event. Log in now?')) {
        try {
          await loginWithGoogle();
        } catch (e) {
          console.error(e);
        }
      }
      return;
    }

    if (registeredEventIds.includes(event.id)) {
      alert('You have already registered for this event!');
      return;
    }

    try {
      const currentCount = event.registeredCount || 0;
      await updateEvent(event.id, { registeredCount: currentCount + 1 });
      setRegisteredEventIds((prev) => [...prev, event.id]);
      alert(`Successfully registered for: "${event.title}"! We look forward to seeing you.`);
    } catch (error) {
      console.error('Registration failed:', error);
      alert('Could not sync registration with server due to permission limits.');
    }
  };

  // Selected Day filtering
  const activeEventsList = selectedDay 
    ? getEventsForDay(selectedDay) 
    : events.filter(e => {
        const eventMonth = new Date(e.date).getMonth();
        const eventYear = new Date(e.date).getFullYear();
        return eventMonth === currentMonth && eventYear === currentYear;
      });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 min-h-screen">
      
      {/* Page Title */}
      <div className="text-center space-y-2">
        <span className="text-xs font-semibold text-[#D4AF37] font-mono tracking-widest uppercase">
          Elite Schedule
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
          Club <span className="text-[#D4AF37]">Events & Calendar</span>
        </h1>
        <p className="text-gray-400 text-sm max-w-xl mx-auto">
          Participate in our general assembly meetings, elite district forums, and community development camps.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: INTERACTIVE MONTHLY CALENDAR (col-span-5) */}
        <div className="lg:col-span-5 bg-[#002855] p-6 rounded-3xl border border-[#D4AF37]/10 space-y-6">
          
          {/* Calendar Header with Month Toggle */}
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white font-mono">
              {monthNames[currentMonth]} <span className="text-[#D4AF37]">{currentYear}</span>
            </h2>
            <div className="flex gap-1.5">
              <button
                onClick={() => {
                  if (currentMonth === 0) {
                    setCurrentMonth(11);
                    setCurrentYear(prev => prev - 1);
                  } else {
                    setCurrentMonth(prev => prev - 1);
                  }
                  setSelectedDay(null);
                }}
                className="px-2.5 py-1 rounded-lg bg-black/20 hover:bg-black/40 text-[#D4AF37] text-xs font-bold border border-gray-800 cursor-pointer"
              >
                ← Prev
              </button>
              <button
                onClick={() => {
                  if (currentMonth === 11) {
                    setCurrentMonth(0);
                    setCurrentYear(prev => prev + 1);
                  } else {
                    setCurrentMonth(prev => prev + 1);
                  }
                  setSelectedDay(null);
                }}
                className="px-2.5 py-1 rounded-lg bg-black/20 hover:bg-black/40 text-[#D4AF37] text-xs font-bold border border-gray-800 cursor-pointer"
              >
                Next →
              </button>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1 text-center font-mono text-xs">
            
            {/* Weekday Titles */}
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((wd) => (
              <div key={wd} className="text-gray-500 font-bold py-2">
                {wd}
              </div>
            ))}

            {/* Empty days before start day */}
            {Array.from({ length: startDayOfWeek }).map((_, i) => (
              <div key={`empty-${i}`} className="py-3 text-transparent">
                -
              </div>
            ))}

            {/* Calendar Days */}
            {Array.from({ length: totalDays }).map((_, i) => {
              const day = i + 1;
              const hasEvents = getEventsForDay(day).length > 0;
              const isSelected = selectedDay === day;

              return (
                <button
                  key={`day-${day}`}
                  onClick={() => setSelectedDay(isSelected ? null : day)}
                  className={`relative py-3 rounded-xl transition-all font-semibold flex flex-col items-center justify-center ${
                    isSelected
                      ? 'bg-[#D4AF37] text-[#001B3A]'
                      : hasEvents
                      ? 'bg-[#D4AF37]/10 text-white border border-[#D4AF37]/30 hover:bg-[#D4AF37]/20'
                      : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span>{day}</span>
                  
                  {/* Event marker dot */}
                  {hasEvents && !isSelected && (
                    <span className="absolute bottom-1 w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                  )}
                </button>
              );
            })}

          </div>

          {/* Selected day indicator instructions */}
          <div className="text-xs text-gray-500 text-center flex items-center justify-center gap-1.5">
            <AlertCircle className="h-4.5 w-4.5 text-[#D4AF37]" />
            <span>Click highlighted dates to filter events below.</span>
          </div>

        </div>

        {/* RIGHT COLUMN: EVENTS LISTING (col-span-7) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-white tracking-tight">
              {selectedDay 
                ? `Events Scheduled for July ${selectedDay}, ${currentYear}`
                : `All Events in ${monthNames[currentMonth]} ${currentYear}`
              }
            </h2>
            {selectedDay && (
              <button
                onClick={() => setSelectedDay(null)}
                className="text-xs font-semibold text-[#D4AF37] hover:underline"
              >
                Show All Month
              </button>
            )}
          </div>

          {loading ? (
            <div className="space-y-6">
              {[...Array(3)].map((_, idx) => (
                <div key={idx} className="animate-pulse flex flex-col md:flex-row rounded-2xl bg-[#002855]/20 border border-[#D4AF37]/10 overflow-hidden h-auto md:h-44 shadow-md">
                  {/* Image Placeholder */}
                  <div className="md:w-48 h-40 md:h-auto bg-[#001B3A]/40" />
                  {/* Content Placeholder */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="w-1/2 h-5 bg-gray-600/50 rounded" />
                      <div className="w-full h-3.5 bg-gray-700/30 rounded" />
                    </div>
                    {/* Rows */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <div className="w-1/3 h-3 bg-gray-700/50 rounded" />
                      <div className="w-1/3 h-3 bg-gray-700/50 rounded" />
                    </div>
                    <div className="pt-4 border-t border-white/5 flex justify-between items-center">
                      <div className="w-1/4 h-3 bg-gray-700/50 rounded" />
                      <div className="w-24 h-8 bg-gray-600/40 rounded-xl" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : activeEventsList.length === 0 ? (
            <div className="p-12 text-center bg-[#002855] rounded-3xl border border-dashed border-gray-800 space-y-2">
              <CalendarIcon className="h-8 w-8 text-gray-600 mx-auto" />
              <p className="text-gray-400 text-sm">No specific events found for this selection.</p>
              <p className="text-xs text-gray-600">Please check adjacent dates or browse other months.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {activeEventsList.map((event) => {
                const isRegistered = registeredEventIds.includes(event.id);
                
                return (
                  <div
                    key={event.id}
                    className="flex flex-col md:flex-row rounded-2xl bg-[#002855]/40 border border-[#D4AF37]/10 overflow-hidden hover:border-[#D4AF37]/30 transition-all duration-300"
                  >
                    {/* Event Photo Cover */}
                    <div className="md:w-48 h-40 md:h-auto bg-gray-950 relative">
                      <img
                        src={event.coverImage || 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=400'}
                        alt={event.title}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-3 left-3 px-2 py-0.5 rounded text-[9px] font-bold uppercase font-mono tracking-wider bg-[#001B3A]/90 text-[#D4AF37] border border-[#D4AF37]/20">
                        {event.category || 'Meeting'}
                      </span>
                    </div>

                    {/* Content Detail */}
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      
                      <div className="space-y-2">
                        <h3 className="text-base font-bold text-white tracking-tight">
                          {event.title}
                        </h3>
                        <p className="text-xs text-gray-400 line-clamp-2">
                          {event.description}
                        </p>
                      </div>

                      {/* Structured Details Row */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono text-gray-400">
                        <div className="flex items-center space-x-1.5">
                          <CalendarIcon className="h-4 w-4 text-[#D4AF37] shrink-0" />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center space-x-1.5">
                          <Clock className="h-4 w-4 text-[#D4AF37] shrink-0" />
                          <span>{event.startTime} - {event.endTime || 'End'}</span>
                        </div>
                        <div className="flex items-center space-x-1.5 col-span-1 sm:col-span-3">
                          <MapPin className="h-4 w-4 text-[#D4AF37] shrink-0" />
                          <span className="truncate" title={event.location}>{event.location}</span>
                        </div>
                      </div>

                      {/* Registration and Live Counter */}
                      <div className="pt-4 border-t border-white/5 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-1 font-mono text-[11px] text-gray-500">
                          <Users className="h-4 w-4 text-[#D4AF37]" />
                          <span>Registrations: <strong className="text-[#D4AF37]">{event.registeredCount || 0}</strong></span>
                        </div>
                        
                        <button
                          onClick={() => handleRegister(event)}
                          disabled={isRegistered}
                          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
                            isRegistered
                              ? 'bg-green-500/10 border border-green-500/20 text-green-400'
                              : 'bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-[#001B3A] shadow-md hover:scale-[1.02] active:scale-[0.98]'
                          }`}
                        >
                          {isRegistered ? (
                            <>
                              <CheckCircle className="h-4.5 w-4.5" />
                              Registered
                            </>
                          ) : (
                            'Register Seat'
                          )}
                        </button>
                      </div>

                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </div>

      </div>

    </div>
  );
};

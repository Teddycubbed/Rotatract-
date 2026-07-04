export interface Member {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  avatarUrl: string;
  department: string;
  joiningYear: number;
  status: 'Active' | 'Alumni' | 'Honorary';
  bio: string;
  rank: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: 'Community Service' | 'Club Service' | 'Professional Development' | 'International Service' | 'Vocational Service';
  status: 'Upcoming' | 'Ongoing' | 'Completed';
  date: string; // YYYY-MM-DD
  coverImage: string;
  content: string; // Richer text markdown or details
  budget: number;
  volunteerCount: number;
  impact: string; // Impact details, e.g., "50+ families benefited"
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  endTime: string; // HH:MM
  location: string;
  category: string;
  coverImage: string;
  registeredCount: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  albumName: string;
  imageUrl: string;
  caption: string;
  createdAt: string; // date-time string
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  category: string;
  badgeIcon: string; // Lucide icon name, e.g., "Award", "Trophy", "Star"
  rank: number;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'unread' | 'read' | 'replied';
  createdAt: string; // ISO date-time
}

export interface Admin {
  email: string;
  name: string;
  createdAt: string;
}

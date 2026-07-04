import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { 
  collection, 
  onSnapshot, 
  setDoc, 
  doc, 
  deleteDoc, 
  addDoc, 
  query, 
  orderBy, 
  writeBatch 
} from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../firebase';
import { Member, Project, Event, GalleryItem, Achievement, Message } from '../types';
import { 
  INITIAL_MEMBERS, 
  INITIAL_PROJECTS, 
  INITIAL_EVENTS, 
  INITIAL_GALLERY, 
  INITIAL_ACHIEVEMENTS 
} from '../mockData';

interface ClubContextType {
  members: Member[];
  projects: Project[];
  events: Event[];
  gallery: GalleryItem[];
  achievements: Achievement[];
  messages: Message[];
  loading: boolean;
  currentUser: User | null;
  isAdmin: boolean;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  
  // CRUD Operations
  addMember: (member: Omit<Member, 'id'>) => Promise<void>;
  updateMember: (id: string, member: Partial<Member>) => Promise<void>;
  deleteMember: (id: string) => Promise<void>;
  
  addProject: (project: Omit<Project, 'id'>) => Promise<void>;
  updateProject: (id: string, project: Partial<Project>) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
  
  addEvent: (event: Omit<Event, 'id'>) => Promise<void>;
  updateEvent: (id: string, event: Partial<Event>) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
  
  addGalleryItem: (item: Omit<GalleryItem, 'id'>) => Promise<void>;
  updateGalleryItem: (id: string, item: Partial<GalleryItem>) => Promise<void>;
  deleteGalleryItem: (id: string) => Promise<void>;
  
  addAchievement: (achievement: Omit<Achievement, 'id'>) => Promise<void>;
  updateAchievement: (id: string, achievement: Partial<Achievement>) => Promise<void>;
  deleteAchievement: (id: string) => Promise<void>;
  
  submitContactMessage: (name: string, email: string, subject: string, message: string) => Promise<void>;
  updateMessageStatus: (id: string, status: Message['status']) => Promise<void>;
  deleteMessage: (id: string) => Promise<void>;

  seedInitialData: () => Promise<void>;
}

const ClubContext = createContext<ClubContextType | undefined>(undefined);

export const ClubProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [members, setMembers] = useState<Member[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Auth State Change
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      if (user) {
        // Bootstrapped admin is ssivanesh544@gmail.com
        const isUserAdmin = user.email === 'ssivanesh544@gmail.com' || user.email?.endsWith('@rotaract.org');
        setIsAdmin(isUserAdmin);
        
        // Save admin status into admins collection dynamically so rules check works
        if (isUserAdmin) {
          const adminRef = doc(db, 'admins', user.uid);
          setDoc(adminRef, {
            email: user.email,
            name: user.displayName || 'Club Admin',
            createdAt: new Date().toISOString()
          }).catch(err => {
            console.error('Error auto-registering admin role:', err);
          });
        }
      } else {
        setIsAdmin(false);
      }
    });

    return unsubscribe;
  }, []);

  // Sync collections in real-time with graceful fallback to mock data
  useEffect(() => {
    setLoading(true);

    const unsubMembers = onSnapshot(collection(db, 'members'), (snapshot) => {
      if (!snapshot.empty) {
        const list: Member[] = [];
        snapshot.forEach((doc) => {
          list.push({ id: doc.id, ...doc.data() } as Member);
        });
        setMembers(list.sort((a, b) => (a.rank || 99) - (b.rank || 99)));
      } else {
        setMembers(INITIAL_MEMBERS);
      }
    }, (error) => {
      console.warn('Using local members data due to rule permissions / network', error.message);
      setMembers(INITIAL_MEMBERS);
    });

    const unsubProjects = onSnapshot(collection(db, 'projects'), (snapshot) => {
      if (!snapshot.empty) {
        const list: Project[] = [];
        snapshot.forEach((doc) => {
          list.push({ id: doc.id, ...doc.data() } as Project);
        });
        setProjects(list.sort((a, b) => b.date.localeCompare(a.date)));
      } else {
        setProjects(INITIAL_PROJECTS);
      }
    }, (error) => {
      console.warn('Using local projects data', error.message);
      setProjects(INITIAL_PROJECTS);
    });

    const unsubEvents = onSnapshot(collection(db, 'events'), (snapshot) => {
      if (!snapshot.empty) {
        const list: Event[] = [];
        snapshot.forEach((doc) => {
          list.push({ id: doc.id, ...doc.data() } as Event);
        });
        setEvents(list.sort((a, b) => a.date.localeCompare(b.date)));
      } else {
        setEvents(INITIAL_EVENTS);
      }
    }, (error) => {
      console.warn('Using local events data', error.message);
      setEvents(INITIAL_EVENTS);
    });

    const unsubGallery = onSnapshot(collection(db, 'gallery'), (snapshot) => {
      if (!snapshot.empty) {
        const list: GalleryItem[] = [];
        snapshot.forEach((doc) => {
          list.push({ id: doc.id, ...doc.data() } as GalleryItem);
        });
        setGallery(list.sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
      } else {
        setGallery(INITIAL_GALLERY);
      }
    }, (error) => {
      console.warn('Using local gallery data', error.message);
      setGallery(INITIAL_GALLERY);
    });

    const unsubAchievements = onSnapshot(collection(db, 'achievements'), (snapshot) => {
      if (!snapshot.empty) {
        const list: Achievement[] = [];
        snapshot.forEach((doc) => {
          list.push({ id: doc.id, ...doc.data() } as Achievement);
        });
        setAchievements(list.sort((a, b) => (a.rank || 99) - (b.rank || 99)));
      } else {
        setAchievements(INITIAL_ACHIEVEMENTS);
      }
    }, (error) => {
      console.warn('Using local achievements data', error.message);
      setAchievements(INITIAL_ACHIEVEMENTS);
    });

    setLoading(false);

    return () => {
      unsubMembers();
      unsubProjects();
      unsubEvents();
      unsubGallery();
      unsubAchievements();
    };
  }, []);

  // Fetch contact messages ONLY for authenticated admins
  useEffect(() => {
    if (!isAdmin) {
      setMessages([]);
      return;
    }

    const unsubMessages = onSnapshot(collection(db, 'messages'), (snapshot) => {
      const list: Message[] = [];
      snapshot.forEach((doc) => {
        list.push({ id: doc.id, ...doc.data() } as Message);
      });
      setMessages(list.sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
    }, (error) => {
      console.error('Error fetching messages: ', error);
    });

    return unsubMessages;
  }, [isAdmin]);

  // Auth Functions
  const loginWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error('Google Sign-In failed', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Sign-Out failed', error);
      throw error;
    }
  };

  // Seeding helper to populate the live Firestore database with beautiful initial items
  const seedInitialData = async () => {
    if (!isAdmin) {
      alert('Only admins can seed initial database values.');
      return;
    }
    try {
      const batch = writeBatch(db);

      // Seed members
      INITIAL_MEMBERS.forEach((m) => {
        const ref = doc(db, 'members', m.id);
        batch.set(ref, {
          name: m.name,
          role: m.role,
          email: m.email,
          phone: m.phone,
          avatarUrl: m.avatarUrl,
          department: m.department,
          joiningYear: m.joiningYear,
          status: m.status,
          bio: m.bio,
          rank: m.rank
        });
      });

      // Seed projects
      INITIAL_PROJECTS.forEach((p) => {
        const ref = doc(db, 'projects', p.id);
        batch.set(ref, {
          title: p.title,
          description: p.description,
          category: p.category,
          status: p.status,
          date: p.date,
          coverImage: p.coverImage,
          content: p.content,
          budget: p.budget,
          volunteerCount: p.volunteerCount,
          impact: p.impact
        });
      });

      // Seed events
      INITIAL_EVENTS.forEach((e) => {
        const ref = doc(db, 'events', e.id);
        batch.set(ref, {
          title: e.title,
          description: e.description,
          date: e.date,
          startTime: e.startTime,
          endTime: e.endTime,
          location: e.location,
          category: e.category,
          coverImage: e.coverImage,
          registeredCount: e.registeredCount
        });
      });

      // Seed gallery
      INITIAL_GALLERY.forEach((g) => {
        const ref = doc(db, 'gallery', g.id);
        batch.set(ref, {
          title: g.title,
          albumName: g.albumName,
          imageUrl: g.imageUrl,
          caption: g.caption,
          createdAt: g.createdAt
        });
      });

      // Seed achievements
      INITIAL_ACHIEVEMENTS.forEach((a) => {
        const ref = doc(db, 'achievements', a.id);
        batch.set(ref, {
          title: a.title,
          description: a.description,
          date: a.date,
          category: a.category,
          badgeIcon: a.badgeIcon,
          rank: a.rank
        });
      });

      await batch.commit();
      alert('Database successfully seeded with elite records!');
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'batch-seed');
    }
  };

  // --- CRUD FUNCTIONS ---

  // Members
  const addMember = async (member: Omit<Member, 'id'>) => {
    try {
      const generatedId = 'm_' + Math.random().toString(36).substr(2, 9);
      await setDoc(doc(db, 'members', generatedId), member);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'members');
    }
  };

  const updateMember = async (id: string, member: Partial<Member>) => {
    try {
      await setDoc(doc(db, 'members', id), member, { merge: true });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `members/${id}`);
    }
  };

  const deleteMember = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'members', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `members/${id}`);
    }
  };

  // Projects
  const addProject = async (project: Omit<Project, 'id'>) => {
    try {
      const generatedId = 'p_' + Math.random().toString(36).substr(2, 9);
      await setDoc(doc(db, 'projects', generatedId), project);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'projects');
    }
  };

  const updateProject = async (id: string, project: Partial<Project>) => {
    try {
      await setDoc(doc(db, 'projects', id), project, { merge: true });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `projects/${id}`);
    }
  };

  const deleteProject = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'projects', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `projects/${id}`);
    }
  };

  // Events
  const addEvent = async (event: Omit<Event, 'id'>) => {
    try {
      const generatedId = 'e_' + Math.random().toString(36).substr(2, 9);
      await setDoc(doc(db, 'events', generatedId), event);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'events');
    }
  };

  const updateEvent = async (id: string, event: Partial<Event>) => {
    try {
      await setDoc(doc(db, 'events', id), event, { merge: true });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `events/${id}`);
    }
  };

  const deleteEvent = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'events', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `events/${id}`);
    }
  };

  // Gallery
  const addGalleryItem = async (item: Omit<GalleryItem, 'id'>) => {
    try {
      const generatedId = 'g_' + Math.random().toString(36).substr(2, 9);
      await setDoc(doc(db, 'gallery', generatedId), item);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'gallery');
    }
  };

  const updateGalleryItem = async (id: string, item: Partial<GalleryItem>) => {
    try {
      await setDoc(doc(db, 'gallery', id), item, { merge: true });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `gallery/${id}`);
    }
  };

  const deleteGalleryItem = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'gallery', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `gallery/${id}`);
    }
  };

  // Achievements
  const addAchievement = async (achievement: Omit<Achievement, 'id'>) => {
    try {
      const generatedId = 'a_' + Math.random().toString(36).substr(2, 9);
      await setDoc(doc(db, 'achievements', generatedId), achievement);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'achievements');
    }
  };

  const updateAchievement = async (id: string, achievement: Partial<Achievement>) => {
    try {
      await setDoc(doc(db, 'achievements', id), achievement, { merge: true });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `achievements/${id}`);
    }
  };

  const deleteAchievement = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'achievements', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `achievements/${id}`);
    }
  };

  // Contact Messages
  const submitContactMessage = async (name: string, email: string, subject: string, messageText: string) => {
    try {
      const generatedId = 'msg_' + Math.random().toString(36).substr(2, 9);
      const newMessage = {
        name,
        email,
        subject,
        message: messageText,
        status: 'unread' as const,
        createdAt: new Date().toISOString()
      };
      await setDoc(doc(db, 'messages', generatedId), newMessage);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'messages');
    }
  };

  const updateMessageStatus = async (id: string, status: Message['status']) => {
    try {
      await setDoc(doc(db, 'messages', id), { status }, { merge: true });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `messages/${id}`);
    }
  };

  const deleteMessage = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'messages', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `messages/${id}`);
    }
  };

  return (
    <ClubContext.Provider value={{
      members,
      projects,
      events,
      gallery,
      achievements,
      messages,
      loading,
      currentUser,
      isAdmin,
      loginWithGoogle,
      logout,
      addMember,
      updateMember,
      deleteMember,
      addProject,
      updateProject,
      deleteProject,
      addEvent,
      updateEvent,
      deleteEvent,
      addGalleryItem,
      updateGalleryItem,
      deleteGalleryItem,
      addAchievement,
      updateAchievement,
      deleteAchievement,
      submitContactMessage,
      updateMessageStatus,
      deleteMessage,
      seedInitialData
    }}>
      {children}
    </ClubContext.Provider>
  );
};

export const useClub = () => {
  const context = useContext(ClubContext);
  if (!context) {
    throw new Error('useClub must be used within a ClubProvider');
  }
  return context;
};

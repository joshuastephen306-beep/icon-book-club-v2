import React, { createContext, useContext, useState, useEffect } from 'react';
import { SpotlightEvent, SpotlightApplicant, NewsletterSubscriber, ContactMessage, Testimonial, FAQ, ClubStats } from '../types';
import { initialEvents, initialTestimonials, initialFAQs, initialStats } from '../data';

interface ClubStateContextType {
  events: SpotlightEvent[];
  applicants: SpotlightApplicant[];
  subscribers: NewsletterSubscriber[];
  messages: ContactMessage[];
  testimonials: Testimonial[];
  faqs: FAQ[];
  stats: ClubStats;
  
  // Event mutations
  addEvent: (event: Omit<SpotlightEvent, 'id' | 'slug'>) => void;
  updateEvent: (event: SpotlightEvent) => void;
  deleteEvent: (id: string) => void;
  completeEvent: (
    id: string, 
    actualAttendees: number, 
    recapSummary: string,
    discussionTopics: string[],
    keyTakeaways: string[],
    authorQuotes: string[],
    readerReactions: string[],
    hostNotes?: string,
    bookPurchaseUrl?: string
  ) => void;
  
  // Applicant mutations
  addApplicant: (applicant: Omit<SpotlightApplicant, 'id' | 'appliedAt' | 'status'>) => void;
  updateApplicantStatus: (id: string, status: 'pending' | 'approved' | 'rejected') => void;
  deleteApplicant: (id: string) => void;
  
  // Subscriber mutations
  addSubscriber: (email: string) => boolean; // returns true if newly added, false if already exists
  deleteSubscriber: (id: string) => void;

  // Message mutations
  addMessage: (msg: Omit<ContactMessage, 'id' | 'sentAt'>) => void;
  deleteMessage: (id: string) => void;

  // Testimonial mutations
  addTestimonial: (test: Omit<Testimonial, 'id'>) => void;
  deleteTestimonial: (id: string) => void;

  // FAQ mutations
  addFAQ: (faq: Omit<FAQ, 'id'>) => void;
  deleteFAQ: (id: string) => void;
}

const ClubStateContext = createContext<ClubStateContextType | undefined>(undefined);

export const ClubStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [events, setEvents] = useState<SpotlightEvent[]>([]);
  const [applicants, setApplicants] = useState<SpotlightApplicant[]>([]);
  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [stats, setStats] = useState<ClubStats>(initialStats);

  // Initialize state from LocalStorage or design default values
  useEffect(() => {
    try {
      const storedEvents = localStorage.getItem('icon_club_events');
      if (storedEvents) {
        setEvents(JSON.parse(storedEvents));
      } else {
        setEvents(initialEvents);
        localStorage.setItem('icon_club_events', JSON.stringify(initialEvents));
      }

      const storedApplicants = localStorage.getItem('icon_club_applicants');
      if (storedApplicants) {
        setApplicants(JSON.parse(storedApplicants));
      } else {
        // Initial dummy applicant to make admin dashboard look active
        const initialApplicants: SpotlightApplicant[] = [
          {
            id: 'app-abc-123',
            name: 'Julian Alvarez',
            email: 'julian@magicalrealm.es',
            bookTitle: 'Fragments of Eternity',
            genre: 'Magical Realism',
            summary: 'In a city carved from marble, citizens barter with their memories to achieve creative genius.',
            bio: 'Julian is an essayist and author who splits his time between Madrid and New York.',
            links: 'Twitter: @julian_alvarez_writes, web: julianalvarez.org',
            preferredDate: '2026-07-18',
            coverColor: 'from-slate-900 via-teal-955 to-slate-950',
            notes: 'Looking forward to hosting a prose masterclass with your premium authors.',
            status: 'approved',
            appliedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
          },
          {
            id: 'app-xyz-456',
            name: 'Charles Sterling',
            email: 'charles@sterlingreads.net',
            bookTitle: 'The Echo Chamber',
            genre: 'Dystopian Sci-Fi',
            summary: 'A society locked in soundless capsules must recreate acoustic waves using hand gestures.',
            bio: 'Charles is a sound artist and debut sci-fi writer living in Seattle.',
            links: 'Instagram: @charles_sounds',
            preferredDate: '2026-08-05',
            coverColor: 'from-indigo-900 via-purple-950 to-neutral-950',
            notes: 'Would love to discuss real sound science in dystopian world building!',
            status: 'pending',
            appliedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
          }
        ];
        setApplicants(initialApplicants);
        localStorage.setItem('icon_club_applicants', JSON.stringify(initialApplicants));
      }

      const storedSubscribers = localStorage.getItem('icon_club_subscribers');
      if (storedSubscribers) {
        setSubscribers(JSON.parse(storedSubscribers));
      } else {
        // Initial realistic email subscribers
        const initialSubscribers: NewsletterSubscriber[] = [
          { id: 'sub-1', email: 'editor@literarypulse.com', subscribedAt: '2026-05-10T12:00:00Z' },
          { id: 'sub-2', email: 'clara_writes_books@gmail.com', subscribedAt: '2026-05-15T15:30:00Z' },
          { id: 'sub-3', email: 'agent.reagan@ashlandrep.com', subscribedAt: '2026-05-20T09:45:00Z' },
          { id: 'sub-4', email: 'literary_liaison_99@outlook.com', subscribedAt: '2026-05-24T18:10:00Z' }
        ];
        setSubscribers(initialSubscribers);
        localStorage.setItem('icon_club_subscribers', JSON.stringify(initialSubscribers));
      }

      const storedMessages = localStorage.getItem('icon_club_messages');
      if (storedMessages) {
        setMessages(JSON.parse(storedMessages));
      } else {
        const initialMessages: ContactMessage[] = [
          {
            id: 'msg-1',
            name: 'Bartholomew Press Guild',
            email: 'press@bartholomewguild.co.uk',
            subject: 'Potential Editorial Partnership with Icon Book Club',
            message: 'Hello outreach team. We represent over 40 award-winning independent novelists. We have been monitoring the incredible design layout and high reader engagement of your past spotlights. We are highly interested in setting up a wholesale spotlight calendar for our Autumn launches.',
            sentAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
          }
        ];
        setMessages(initialMessages);
        localStorage.setItem('icon_club_messages', JSON.stringify(initialMessages));
      }

      const storedTestimonials = localStorage.getItem('icon_club_testimonials');
      if (storedTestimonials) {
        setTestimonials(JSON.parse(storedTestimonials));
      } else {
        setTestimonials(initialTestimonials);
        localStorage.setItem('icon_club_testimonials', JSON.stringify(initialTestimonials));
      }

      const storedFaqs = localStorage.getItem('icon_club_faqs');
      if (storedFaqs) {
        setFaqs(JSON.parse(storedFaqs));
      } else {
        setFaqs(initialFAQs);
        localStorage.setItem('icon_club_faqs', JSON.stringify(initialFAQs));
      }
    } catch (err) {
      console.error("Critical: Could not load initial state data from LocalStorage:", err);
    }
  }, []);

  // Update localStorage when lists change
  useEffect(() => {
    if (events.length > 0) {
      localStorage.setItem('icon_club_events', JSON.stringify(events));
      
      // Keep stats synchronised
      const upcoming = events.filter(e => e.status === 'upcoming');
      const past = events.filter(e => e.status === 'past');
      const totalAtts = past.reduce((sum, e) => sum + (e.audienceSize || 0), 0) + (events.length * 15); // Dynamic calculation
      
      setStats({
        totalEvents: events.length,
        totalAttendees: totalAtts || 4120,
        subscribersCount: 8450 + subscribers.length,
        upcomingCount: upcoming.length,
        pastCount: past.length,
        satisfactionRate: 99.4,
        avgAudience: past.length > 0 ? Math.round(past.reduce((sum, e) => sum + (e.audienceSize || 0), 0) / past.length) : 171
      });
    }
  }, [events, subscribers.length]);

  useEffect(() => {
    if (applicants.length > 0) {
      localStorage.setItem('icon_club_applicants', JSON.stringify(applicants));
    }
  }, [applicants]);

  useEffect(() => {
    if (subscribers.length > 0) {
      localStorage.setItem('icon_club_subscribers', JSON.stringify(subscribers));
    }
  }, [subscribers]);

  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem('icon_club_messages', JSON.stringify(messages));
    }
  }, [messages]);

  useEffect(() => {
    if (testimonials.length > 0) {
      localStorage.setItem('icon_club_testimonials', JSON.stringify(testimonials));
    }
  }, [testimonials]);

  useEffect(() => {
    if (faqs.length > 0) {
      localStorage.setItem('icon_club_faqs', JSON.stringify(faqs));
    }
  }, [faqs]);


  // Event Mutations
  const addEvent = (event: Omit<SpotlightEvent, 'id' | 'slug'>) => {
    const slug = event.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const newEvent: SpotlightEvent = {
      ...event,
      id: 'evt-' + Math.random().toString(36).substr(2, 9),
      slug
    };
    setEvents(prev => [newEvent, ...prev]);
  };

  const updateEvent = (updatedEvent: SpotlightEvent) => {
    setEvents(prev => prev.map(e => e.id === updatedEvent.id ? updatedEvent : e));
  };

  const deleteEvent = (id: string) => {
    setEvents(prev => prev.filter(e => e.id !== id));
  };

  const completeEvent = (
    id: string, 
    actualAttendees: number, 
    recapSummary: string,
    discussionTopics: string[],
    keyTakeaways: string[],
    authorQuotes: string[],
    readerReactions: string[],
    hostNotes?: string,
    bookPurchaseUrl?: string
  ) => {
    setEvents(prev => prev.map(e => {
      if (e.id === id) {
        return {
          ...e,
          status: 'past',
          audienceSize: actualAttendees,
          recapSummary,
          discussionTopics,
          keyTakeaways,
          authorQuotes,
          readerReactions,
          hostNotes: hostNotes || `Our exclusive event with ${e.authorName} was extremely engaging. We reviewed setting building tools, character trauma anchors, and narrative pacing.`,
          bookPurchaseUrl: bookPurchaseUrl || 'https://amazon.com'
        };
      }
      return e;
    }));
  };

  // Applicant Mutations
  const addApplicant = (applicant: Omit<SpotlightApplicant, 'id' | 'appliedAt' | 'status'>) => {
    const newApplicant: SpotlightApplicant = {
      ...applicant,
      id: 'app-' + Math.random().toString(36).substr(2, 9),
      status: 'pending',
      appliedAt: new Date().toISOString()
    };
    setApplicants(prev => [newApplicant, ...prev]);
  };

  const updateApplicantStatus = (id: string, status: 'approved' | 'rejected') => {
    setApplicants(prev => prev.map(a => {
      if (a.id === id) {
        // If approved, optionally automatically schedule it as an upcoming event!
        if (status === 'approved' && a.status !== 'approved') {
          // Check if an event already exists with this title
          const exists = events.some(e => e.title.toLowerCase() === a.bookTitle.toLowerCase());
          if (!exists) {
            const nextMonth = new Date();
            nextMonth.setDate(nextMonth.getDate() + 30);
            
            // Generate a random gradient cover
            const randomGradients = [
              'from-slate-900 via-indigo-950 to-slate-950 text-indigo-200 border-indigo-500/20',
              'from-zinc-900 via-stone-900 to-stone-950 text-amber-200 border-amber-500/20',
              'from-neutral-900 via-rose-955 to-neutral-950 text-rose-200 border-rose-500/20'
            ];
            const cover = randomGradients[Math.floor(Math.random() * randomGradients.length)];

            addEvent({
              title: a.bookTitle,
              authorName: a.name,
              authorBio: a.bio,
              authorSocials: { website: a.links },
              bookCoverColor: cover,
              bookGenre: a.genre || 'Speculative Fiction',
              bookSummary: a.summary,
              description: `A brand-new exclusive dialogue with bestselling spotlight applicant ${a.name} discussing their new book \"${a.bookTitle}\" and narrative design formulas.`,
              dateTime: nextMonth.toISOString().split('T')[0] + 'T19:00:00Z',
              durationMinutes: 60,
              expectedAudience: '150 - 200 Registered Literary Club Authors',
              zoomLink: 'https://zoom.us/j/111222333',
              googleMeetLink: 'https://meet.google.com/xyz-abc-123',
              status: 'upcoming'
            });
          }
        }
        return { ...a, status };
      }
      return a;
    }));
  };

  const deleteApplicant = (id: string) => {
    setApplicants(prev => prev.filter(a => a.id !== id));
  };

  // Subscriber Mutations
  const addSubscriber = (email: string) => {
    const cleanMail = email.trim().toLowerCase();
    if (!cleanMail) return false;
    
    // Check if duplicate
    const exists = subscribers.some(s => s.email.toLowerCase() === cleanMail);
    if (exists) return false;

    const newSub: NewsletterSubscriber = {
      id: 'sub-' + Math.random().toString(36).substr(2, 9),
      email: cleanMail,
      subscribedAt: new Date().toISOString()
    };
    setSubscribers(prev => [newSub, ...prev]);
    return true;
  };

  const deleteSubscriber = (id: string) => {
    setSubscribers(prev => prev.filter(s => s.id !== id));
  };

  // Message Mutations
  const addMessage = (msg: Omit<ContactMessage, 'id' | 'sentAt'>) => {
    const newMsg: ContactMessage = {
      ...msg,
      id: 'msg-' + Math.random().toString(36).substr(2, 9),
      sentAt: new Date().toISOString()
    };
    setMessages(prev => [newMsg, ...prev]);
  };

  const deleteMessage = (id: string) => {
    setMessages(prev => prev.filter(m => m.id !== id));
  };

  // Testimonial Mutations
  const addTestimonial = (test: Omit<Testimonial, 'id'>) => {
    const newTest: Testimonial = {
      ...test,
      id: 'tst-' + Math.random().toString(36).substr(2, 9)
    };
    setTestimonials(prev => [newTest, ...prev]);
  };

  const deleteTestimonial = (id: string) => {
    setTestimonials(prev => prev.filter(t => t.id !== id));
  };

  // FAQ Mutations
  const addFAQ = (faq: Omit<FAQ, 'id'>) => {
    const newFAQ: FAQ = {
      ...faq,
      id: 'faq-' + Math.random().toString(36).substr(2, 9)
    };
    setFaqs(prev => [newFAQ, ...prev]);
  };

  const deleteFAQ = (id: string) => {
    setFaqs(prev => prev.filter(f => f.id !== id));
  };

  return (
    <ClubStateContext.Provider value={{
      events,
      applicants,
      subscribers,
      messages,
      testimonials,
      faqs,
      stats,
      addEvent,
      updateEvent,
      deleteEvent,
      completeEvent,
      addApplicant,
      updateApplicantStatus,
      deleteApplicant,
      addSubscriber,
      deleteSubscriber,
      addMessage,
      deleteMessage,
      addTestimonial,
      deleteTestimonial,
      addFAQ,
      deleteFAQ
    }}>
      {children}
    </ClubStateContext.Provider>
  );
};

export const useClubState = () => {
  const context = useContext(ClubStateContext);
  if (!context) {
    throw new Error('useClubState must be used within a ClubStateProvider');
  }
  return context;
};

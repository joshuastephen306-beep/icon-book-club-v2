import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { ORIGINAL_EVENTS, OriginalEvent } from '../originalBackupEvents';

export interface Testimonial {
  id: string;
  authorName: string;
  authorBook?: string;
  authorGenre?: string;
  avatar?: string;
  text: string;
  rating: number;
  featured?: boolean;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Applicant {
  id: string;
  created_at?: string;
  name: string;
  email: string;
  book_title: string;
  genre: string;
  synopsis: string;
  status: string;
}

export interface NewsletterSubscriber {
  id: string;
  created_at?: string;
  email: string;
}

export interface ContactMessage {
  id: string;
  created_at?: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status?: string;
}

interface AppContextType {
  events: OriginalEvent[];
  applicants: Applicant[];
  subscribers: NewsletterSubscriber[];
  messages: ContactMessage[];
  testimonials: Testimonial[];
  faqs: FAQ[];
  stats: {
    totalEvents: number;
    totalAttendees: number;
    satisfactionRate: number;
  };
  loading: boolean;
  addNewsletterSubscriber: (email: string) => Promise<boolean>;
  addApplicant: (applicantData: { name: string; email: string; bookTitle: string; bookGenre: string; synopsis: string }) => Promise<boolean>;
  addEvent: (eventData: Partial<OriginalEvent>) => Promise<boolean>;
  updateEvent: (event: OriginalEvent) => Promise<boolean>;
  deleteEvent: (id: string) => Promise<boolean>;
  completeEvent: (
    event: OriginalEvent,
    audienceSize: number,
    recapSummary: string,
    keyTakeaways: string[],
    authorQuotes: string[],
    readerReactions: string[],
    purchaseUrl?: string
  ) => Promise<boolean>;
  updateApplicantStatus: (id: string, status: string) => Promise<boolean>;
  deleteApplicant: (id: string) => Promise<boolean>;
  deleteSubscriber: (id: string) => Promise<boolean>;
  deleteMessage: (id: string) => Promise<boolean>;
  addTestimonial: (t: Partial<Testimonial>) => Promise<boolean>;
  updateTestimonial: (t: Testimonial) => Promise<boolean>;
  deleteTestimonial: (id: string) => Promise<boolean>;
  addFAQ: (faq: Partial<FAQ>) => Promise<boolean>;
  updateFAQ: (faq: FAQ) => Promise<boolean>;
  deleteFAQ: (id: string) => Promise<boolean>;
  addContactMessage: (msg: { name: string; email: string; subject: string; message: string }) => Promise<boolean>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: "testi-1",
    authorName: "Clara Oswald",
    authorGenre: "Historical Drama",
    authorBook: "Beyond The Silent Pages",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
    text: "A pristine media entity. Their post-spotlight page is a gold standard for my author portfolio. The research-first interview style allowed me to explain the historical Parisian scans in perfect focus.",
    rating: 5,
    featured: true
  },
  {
    id: "testi-2",
    authorName: "Theresa Vance",
    authorGenre: "Climate Thriller",
    authorBook: "Beneath Golden Skies",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    text: "I was stunned by the depth of questions. Most platforms ask about marketing, but Icon Book Club parsed my oceanographic models and structural scenery choices beautifully.",
    rating: 5,
    featured: true
  },
  {
    id: "testi-3",
    authorName: "Marcus Vance",
    authorGenre: "Dark Fantasy",
    authorBook: "Whispers Between Worlds",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    text: "A magnificent intellectual salon. Handled with absolute decorum and premium support. The calendar credentials kept user interaction highly structured.",
    rating: 5,
    featured: true
  }
];

const DEFAULT_FAQS: FAQ[] = [
  {
    id: "faq-1",
    question: "How are authors selected for spotlight sessions?",
    answer: "We prioritize narrative structures exhibiting serious world-building research, historical precision, or deep scientific frameworks. Submission of a manuscript prospectus is required, after which our editorial guild committee reviews entries for academic merit.",
    category: "Selection"
  },
  {
    id: "faq-3",
    question: "How do I attend a live Scheduled Session?",
    answer: "Live sessions are conducted on highly secure private webinar feeds (Zoom/Google Meet). Readers must register for an admission spot. Approved RSVPs automatically receive calendar files and secure credentials.",
    category: "Attendance"
  },
  {
    id: "faq-4",
    question: "Where can I view previous event recordings and summaries?",
    answer: "Full summaries, discussion milestones, author quotes, and purchase hardcover buy-links are permanently archived in our 'Past Recruit Library' page immediately following session completion.",
    category: "Archive"
  }
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [events, setEvents] = useState<OriginalEvent[]>(ORIGINAL_EVENTS);
  const [applicants, setApplicants] = useState<Applicant[]>([]);
  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(DEFAULT_TESTIMONIALS);
  const [faqs, setFaqs] = useState<FAQ[]>(DEFAULT_FAQS);
  const [loading, setLoading] = useState<boolean>(true);

  // Stats aggregator
  const [stats, setStats] = useState({
    totalEvents: 24,
    totalAttendees: 4320,
    satisfactionRate: 99.4
  });

  const loadAllData = async () => {
    setLoading(true);
    try {
      // 1. Fetch Events from Supabase
      const { data: dbEvents, error: eventsErr } = await supabase
        .from('events')
        .select('*');

      if (!eventsErr && dbEvents) {
        // Merge with strict fallback support for ORIGINAL_EVENTS
        const merged = [...ORIGINAL_EVENTS];
        dbEvents.forEach((e: any) => {
          const mapped: OriginalEvent = {
            id: String(e.id),
            title: e.title,
            authorName: e.authorName || e.author_name,
            authorBio: e.authorBio || e.author_bio || `${e.author_name || 'Presenter'} is a distinguished novelist speaking about structural story composition.`,
            bookCoverColor: e.bookCoverColor || e.book_cover_color || "from-slate-900 via-stone-900 to-black text-amber-200 border-amber-500/25",
            bookGenre: e.bookGenre || e.book_genre || "Fiction & Novel",
            bookSummary: e.bookSummary || e.book_summary || e.description || "",
            description: e.description || "",
            dateTime: e.dateTime || e.event_date || e.created_at || new Date().toISOString(),
            durationMinutes: e.durationMinutes || e.duration_minutes || 60,
            expectedAudience: e.expectedAudience || e.expected_audience || "150 - 200 Novelist RSVPs",
            status: e.status === 'scheduled' ? 'upcoming' : (e.status || 'upcoming'),
            slug: e.slug || e.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
            recapSummary: e.recapSummary || e.recap_summary,
            audienceSize: e.audienceSize || e.audience_size || 180,
            zoomLink: e.zoomLink || e.zoom_link,
            googleMeetLink: e.googleMeetLink || e.google_meet_link,
            bookPurchaseUrl: e.bookPurchaseUrl || e.book_purchase_url || "https://amazon.com",
            keyTakeaways: Array.isArray(e.keyTakeaways) ? e.keyTakeaways : (e.key_takeaways ? String(e.key_takeaways).split(';').map((v: string) => v.trim()).filter(Boolean) : undefined),
            authorQuotes: Array.isArray(e.authorQuotes) ? e.authorQuotes : (e.author_quotes ? String(e.author_quotes).split(';').map((v: string) => v.trim()).filter(Boolean) : undefined),
            readerReactions: Array.isArray(e.readerReactions) ? e.readerReactions : (e.reader_reactions ? String(e.reader_reactions).split(';').map((v: string) => v.trim()).filter(Boolean) : undefined),
            discussionTopics: Array.isArray(e.discussionTopics) ? e.discussionTopics : (e.discussion_topics ? String(e.discussion_topics).split(';').map((v: string) => v.trim()).filter(Boolean) : undefined),
            hostNotes: e.hostNotes || e.host_notes
          };

          const idx = merged.findIndex(o => o.id === mapped.id || o.slug === mapped.slug);
          if (idx !== -1) {
            merged[idx] = { ...merged[idx], ...mapped };
          } else {
            merged.unshift(mapped); // Prepended at the start of calendar
          }
        });
        setEvents(merged);
      }

      // 2. Fetch Applicants
      const { data: dbApplicants, error: appErr } = await supabase
        .from('applicants')
        .select('*');
      if (!appErr && dbApplicants) {
        setApplicants(dbApplicants.map((a: any) => ({
          id: String(a.id),
          created_at: a.created_at,
          name: a.name,
          email: a.email,
          book_title: a.book_title || a.bookTitle,
          genre: a.genre,
          synopsis: a.synopsis,
          status: a.status || 'Pending'
        })));
      }

      // 3. Fetch Subscribers
      const { data: dbSubscribers, error: subErr } = await supabase
        .from('newsletter_subscribers')
        .select('*');
      if (!subErr && dbSubscribers) {
        setSubscribers(dbSubscribers.map((s: any) => ({
          id: String(s.id),
          created_at: s.created_at,
          email: s.email
        })));
      }

      // 4. Fetch Contact Messages from custom messages table (if any)
      const { data: dbMessages, error: msgErr } = await supabase
        .from('messages')
        .select('*');
      if (!msgErr && dbMessages) {
        setMessages(dbMessages.map((m: any) => ({
          id: String(m.id),
          created_at: m.created_at,
          name: m.name,
          email: m.email,
          subject: m.subject || 'Direct Inquiry',
          message: m.message,
          status: m.status || 'Unread'
        })));
      }

    } catch (e) {
      console.warn('Network fetching error, operating with offline local fallback data.', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAllData();
  }, []);

  // Update Stats when events changes
  useEffect(() => {
    const pastEvts = events.filter(e => e.status === 'past');
    const totalAtt = pastEvts.reduce((sum, e) => sum + (e.audienceSize || 0), 0) + 720; // some cushion baseline
    setStats({
      totalEvents: events.length,
      totalAttendees: totalAtt,
      satisfactionRate: 99.4
    });
  }, [events]);

  // Operations
  const addNewsletterSubscriber = async (email: string): Promise<boolean> => {
    const newSub = { email };
    try {
      const { error } = await supabase.from('newsletter_subscribers').insert([newSub]);
      if (error) throw error;
      loadAllData();
      return true;
    } catch (err) {
      console.warn('Offline storage write because of:', err);
      const localSub: NewsletterSubscriber = {
        id: 'sub-' + Math.random().toString(36).substring(2, 9),
        created_at: new Date().toISOString(),
        email
      };
      setSubscribers(prev => [localSub, ...prev]);
      return true;
    }
  };

  const addApplicant = async (app: { name: string; email: string; bookTitle: string; bookGenre: string; synopsis: string }): Promise<boolean> => {
    const dataObj = {
      name: app.name,
      email: app.email,
      book_title: app.bookTitle,
      genre: app.bookGenre,
      synopsis: app.synopsis,
      status: 'Pending'
    };
    try {
      const { error } = await supabase.from('applicants').insert([dataObj]);
      if (error) throw error;
      loadAllData();
      return true;
    } catch (err) {
      console.warn('Writing applicant and caching offline:', err);
      const localApp: Applicant = {
        id: 'app-' + Math.random().toString(36).substring(2, 9),
        created_at: new Date().toISOString(),
        name: app.name,
        email: app.email,
        book_title: app.bookTitle,
        genre: app.bookGenre,
        synopsis: app.synopsis,
        status: 'Pending'
      };
      setApplicants(prev => [localApp, ...prev]);
      return true;
    }
  };

  const addContactMessage = async (msg: { name: string; email: string; subject: string; message: string }): Promise<boolean> => {
    const dataObj = {
      name: msg.name,
      email: msg.email,
      subject: msg.subject,
      message: msg.message,
      status: 'Unread'
    };
    try {
      const { error } = await supabase.from('messages').insert([dataObj]);
      if (error) throw error;
      loadAllData();
      return true;
    } catch (err) {
      console.warn('Logging message offline:', err);
      const localMsg: ContactMessage = {
        id: 'msg-' + Math.random().toString(36).substring(2, 9),
        created_at: new Date().toISOString(),
        name: msg.name,
        email: msg.email,
        subject: msg.subject,
        message: msg.message,
        status: 'Unread'
      };
      setMessages(prev => [localMsg, ...prev]);
      return true;
    }
  };

  const addEvent = async (eventData: Partial<OriginalEvent>): Promise<boolean> => {
    const dbObj = {
      title: eventData.title,
      author_name: eventData.authorName,
      author_bio: eventData.authorBio,
      book_cover_color: eventData.bookCoverColor,
      book_genre: eventData.bookGenre,
      book_summary: eventData.bookSummary,
      description: eventData.description,
      event_date: eventData.dateTime,
      duration_minutes: eventData.durationMinutes,
      expected_audience: eventData.expectedAudience,
      zoom_link: eventData.zoomLink,
      google_meet_link: eventData.googleMeetLink,
      status: eventData.status === 'past' ? 'past' : 'scheduled',
      slug: eventData.slug,
      recap_summary: eventData.recapSummary,
      audience_size: eventData.audienceSize,
      book_purchase_url: eventData.bookPurchaseUrl || 'https://amazon.com',
      key_takeaways: eventData.keyTakeaways?.join('; '),
      author_quotes: eventData.authorQuotes?.join('; '),
      reader_reactions: eventData.readerReactions?.join('; '),
      discussion_topics: eventData.discussionTopics?.join('; '),
      host_notes: eventData.hostNotes
    };

    try {
      const { error } = await supabase.from('events').insert([dbObj]);
      if (error) throw error;
      loadAllData();
      return true;
    } catch (err) {
      console.warn('Adding event offline:', err);
      const localEvt: OriginalEvent = {
        id: 'evt-' + Math.random().toString(36).substring(2, 9),
        title: eventData.title || 'Untitled Book',
        authorName: eventData.authorName || 'Unknown Author',
        authorBio: eventData.authorBio || '',
        bookCoverColor: eventData.bookCoverColor || 'from-slate-900 to-black',
        bookGenre: eventData.bookGenre || 'Speculative Fiction',
        bookSummary: eventData.bookSummary || '',
        description: eventData.description || '',
        dateTime: eventData.dateTime || new Date().toISOString(),
        durationMinutes: eventData.durationMinutes || 60,
        expectedAudience: eventData.expectedAudience || '150 Novelists',
        status: eventData.status || 'upcoming',
        slug: eventData.slug || 'untitled',
        recapSummary: eventData.recapSummary,
        audienceSize: eventData.audienceSize,
        zoomLink: eventData.zoomLink,
        googleMeetLink: eventData.googleMeetLink,
        bookPurchaseUrl: eventData.bookPurchaseUrl || 'https://amazon.com',
        keyTakeaways: eventData.keyTakeaways,
        authorQuotes: eventData.authorQuotes,
        readerReactions: eventData.readerReactions,
        discussionTopics: eventData.discussionTopics,
        hostNotes: eventData.hostNotes
      };
      setEvents(prev => [localEvt, ...prev]);
      return true;
    }
  };

  const updateEvent = async (event: OriginalEvent): Promise<boolean> => {
    const dbObj = {
      title: event.title,
      author_name: event.authorName,
      author_bio: event.authorBio,
      book_cover_color: event.bookCoverColor,
      book_genre: event.bookGenre,
      book_summary: event.bookSummary,
      description: event.description,
      event_date: event.dateTime,
      duration_minutes: event.durationMinutes,
      expected_audience: event.expectedAudience,
      zoom_link: event.zoomLink,
      google_meet_link: event.googleMeetLink,
      status: event.status === 'upcoming' ? 'scheduled' : 'past',
      slug: event.slug,
      recap_summary: event.recapSummary,
      audience_size: event.audienceSize,
      book_purchase_url: event.bookPurchaseUrl,
      key_takeaways: event.keyTakeaways?.join('; '),
      author_quotes: event.authorQuotes?.join('; '),
      reader_reactions: event.readerReactions?.join('; '),
      discussion_topics: event.discussionTopics?.join('; '),
      host_notes: event.hostNotes
    };

    try {
      const { error } = await supabase
        .from('events')
        .update(dbObj)
        .eq('slug', event.slug);
      
      if (error) {
        // Try eq on id if slug eq fails on id compatibility
        await supabase.from('events').update(dbObj).eq('id', event.id);
      }
      loadAllData();
      return true;
    } catch (err) {
      console.warn('Updating event offline:', err);
      setEvents(prev => prev.map(e => (e.id === event.id || e.slug === event.slug) ? event : e));
      return true;
    }
  };

  const deleteEvent = async (id: string): Promise<boolean> => {
    try {
      const { error } = await supabase.from('events').delete().eq('id', id);
      if (error) {
        // try eq on slug
        await supabase.from('events').delete().eq('slug', id);
      }
      loadAllData();
      return true;
    } catch (err) {
      console.warn('Deleting event offline:', err);
      setEvents(prev => prev.filter(e => e.id !== id && e.slug !== id));
      return true;
    }
  };

  const completeEvent = async (
    event: OriginalEvent,
    audienceSize: number,
    recapSummary: string,
    keyTakeaways: string[],
    authorQuotes: string[],
    readerReactions: string[],
    purchaseUrl?: string,
    discussionTopics?: string[],
    hostNotes?: string
  ): Promise<boolean> => {
    const updated: OriginalEvent = {
      ...event,
      status: 'past',
      audienceSize,
      recapSummary,
      keyTakeaways,
      authorQuotes,
      readerReactions,
      bookPurchaseUrl: purchaseUrl || 'https://amazon.com',
      discussionTopics,
      hostNotes
    };
    return updateEvent(updated);
  };

  const updateApplicantStatus = async (id: string, status: string): Promise<boolean> => {
    try {
      const { error } = await supabase.from('applicants').update({ status }).eq('id', id);
      if (error) throw error;
      loadAllData();
      return true;
    } catch (err) {
      console.warn('Updating applicant status offline:', err);
      setApplicants(prev => prev.map(a => a.id === id ? { ...a, status } : a));
      return true;
    }
  };

  const deleteApplicant = async (id: string): Promise<boolean> => {
    try {
      const { error } = await supabase.from('applicants').delete().eq('id', id);
      if (error) throw error;
      loadAllData();
      return true;
    } catch (err) {
      setApplicants(prev => prev.filter(a => a.id !== id));
      return true;
    }
  };

  const deleteSubscriber = async (id: string): Promise<boolean> => {
    try {
      const { error } = await supabase.from('newsletter_subscribers').delete().eq('id', id);
      if (error) throw error;
      loadAllData();
      return true;
    } catch (err) {
      setSubscribers(prev => prev.filter(s => s.id !== id));
      return true;
    }
  };

  const deleteMessage = async (id: string): Promise<boolean> => {
    try {
      const { error } = await supabase.from('messages').delete().eq('id', id);
      if (error) throw error;
      loadAllData();
      return true;
    } catch (err) {
      setMessages(prev => prev.filter(m => m.id !== id));
      return true;
    }
  };

  // Other operations
  const addTestimonial = async (t: Partial<Testimonial>): Promise<boolean> => {
    const newT: Testimonial = {
      id: 'testi-' + Math.random().toString(36).substring(2, 9),
      authorName: t.authorName || 'Guest Reviewer',
      authorBook: t.authorBook || 'Modern Memoir',
      authorGenre: t.authorGenre || 'Biography',
      avatar: t.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
      text: t.text || '',
      rating: t.rating || 5,
      featured: true
    };
    setTestimonials(prev => [newT, ...prev]);
    return true;
  };

  const updateTestimonial = async (t: Testimonial): Promise<boolean> => {
    setTestimonials(prev => prev.map(item => item.id === t.id ? t : item));
    return true;
  };

  const deleteTestimonial = async (id: string): Promise<boolean> => {
    setTestimonials(prev => prev.filter(t => t.id !== id));
    return true;
  };

  const addFAQ = async (faq: Partial<FAQ>): Promise<boolean> => {
    const newFAQ: FAQ = {
      id: 'faq-' + Math.random().toString(36).substring(2, 9),
      question: faq.question || 'New Question',
      answer: faq.answer || 'Answer template text goes here.',
      category: faq.category || 'General'
    };
    setFaqs(prev => [...prev, newFAQ]);
    return true;
  };

  const updateFAQ = async (faq: FAQ): Promise<boolean> => {
    setFaqs(prev => prev.map(item => item.id === faq.id ? faq : item));
    return true;
  };

  const deleteFAQ = async (id: string): Promise<boolean> => {
    setFaqs(prev => prev.filter(f => f.id !== id));
    return true;
  };

  return (
    <AppContext.Provider value={{
      events,
      applicants,
      subscribers,
      messages,
      testimonials,
      faqs,
      stats,
      loading,
      addNewsletterSubscriber,
      addApplicant,
      addEvent,
      updateEvent,
      deleteEvent,
      completeEvent,
      updateApplicantStatus,
      deleteApplicant,
      deleteSubscriber,
      deleteMessage,
      addTestimonial,
      updateTestimonial,
      deleteTestimonial,
      addFAQ,
      updateFAQ,
      deleteFAQ,
      addContactMessage
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

// Also export as Ja to match the compiled JavaScript alias seamlessly!
export const Ja = useApp;

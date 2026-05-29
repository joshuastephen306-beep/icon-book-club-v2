import React, { useState } from 'react';
import { useClubState } from '../context/ClubStateContext';
import { SpotlightEvent, SpotlightApplicant, Testimonial, FAQ } from '../types';
import { 
  Users, Calendar, FileText, LayoutDashboard, PlusCircle, CheckCircle, 
  Trash2, ShieldAlert, ArrowRightLeft, BookOpen, ExternalLink, Mail, 
  Settings, Award, Save, MessageSquare, Sparkles, LogIn, HelpCircle,
  Edit, Lock
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { 
    events, applicants, subscribers, messages, testimonials, faqs, stats,
    addEvent, updateEvent, deleteEvent, completeEvent,
    updateApplicantStatus, deleteApplicant, deleteSubscriber,
    deleteMessage, addTestimonial, deleteTestimonial, addFAQ, deleteFAQ
  } = useClubState();

  // Authentication state for safe administrative login (requires secret passcode)
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState(false);

  // Active backstage tab selector
  const [activeTab, setActiveTab] = useState<'analytics' | 'events_live' | 'events_past' | 'applicants' | 'readers' | 'content' | 'settings'>('analytics');

  // Load and save custom passcode, instagram, and support email dynamically
  const getStoredPasscode = () => {
    return localStorage.getItem('icon_club_admin_passcode') || 'gildedicon2026';
  };

  // Local Settings form states for live modifications
  const [newInstagram, setNewInstagram] = useState(() => localStorage.getItem('icon_club_instagram_url') || 'https://instagram.com');
  const [newContactEmail, setNewContactEmail] = useState(() => localStorage.getItem('icon_club_contact_email') || 'events@iconbookclub.com');
  const [newPasscode, setNewPasscode] = useState('');
  const [confirmPasscode, setConfirmPasscode] = useState('');
  const [settingsSuccess, setSettingsSuccess] = useState('');
  const [settingsError, setSettingsError] = useState('');

  // Interactive Create Event states
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [isManualArchive, setIsManualArchive] = useState(false);
  const [eventTitle, setEventTitle] = useState('');
  const [eventAuthor, setEventAuthor] = useState('');
  const [eventAuthorBio, setEventAuthorBio] = useState('');
  const [eventGenre, setEventGenre] = useState('');
  const [eventSummary, setEventSummary] = useState('');
  const [eventDescription, setEventDescription] = useState('');
  const [eventDateTime, setEventDateTime] = useState('');
  const [eventDuration, setEventDuration] = useState(60);
  const [eventZoom, setEventZoom] = useState('https://zoom.us/j/9384729188');
  const [eventMeet, setEventMeet] = useState('https://meet.google.com/abc-defg-hij');
  const [eventExpected, setEventExpected] = useState('150 - 200 Speculative Readers');
  const [eventCoverStyle, setEventCoverStyle] = useState('from-slate-900 via-indigo-950 to-slate-950 text-indigo-200 border-indigo-500/20');
  
  // Dynamic recap state (for marking completions)
  const [showRecapModal, setShowRecapModal] = useState<string | null>(null);
  const [recapAttendees, setRecapAttendees] = useState(210);
  const [recapText, setRecapSummaryText] = useState('');
  const [recapTakeaways, setRecapTakeawaysText] = useState('Research translates into scenery; plot twist relies on structural bottlenecks; sensory anchors evoke historical empathy.');
  const [recapQuotes, setRecapQuotesText] = useState('\"Fiction fills the void where static archival logs fail.\"');
  const [recapReactions, setRecapReactionsText] = useState('\"Stunning intellectual analysis.\" - Liam D.; \"Loved the focus on prose rhythm.\" - Clara J.');
  const [recapPurchase, setRecapPurchaseUrl] = useState('https://amazon.com');

  // Interactive Edit Event states
  const [editingEvent, setEditingEvent] = useState<SpotlightEvent | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editAuthor, setEditAuthor] = useState('');
  const [editAuthorBio, setEditAuthorBio] = useState('');
  const [editGenre, setEditGenre] = useState('');
  const [editSummary, setEditSummary] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editCoverStyle, setEditCoverStyle] = useState('');
  const [editDateTime, setEditDateTime] = useState('');
  const [editZoom, setEditZoom] = useState('');
  const [editMeet, setEditMeet] = useState('');
  const [editExpected, setEditExpected] = useState('');
  const [editDuration, setEditDuration] = useState(60);
  const [editRecapSummary, setEditRecapSummary] = useState('');
  const [editAudienceSize, setEditAudienceSize] = useState(0);
  const [editTakeaways, setEditTakeaways] = useState('');
  const [editQuotes, setEditQuotes] = useState('');
  const [editReactions, setEditReactions] = useState('');
  const [editPurchaseUrl, setEditPurchaseUrl] = useState('');

  const handleEditImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setEditCoverStyle(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const startEditingEvent = (evt: SpotlightEvent) => {
    setEditingEvent(evt);
    setEditTitle(evt.title);
    setEditAuthor(evt.authorName);
    setEditAuthorBio(evt.authorBio || '');
    setEditGenre(evt.bookGenre || '');
    setEditSummary(evt.bookSummary || '');
    setEditDescription(evt.description || '');
    setEditCoverStyle(evt.bookCoverColor || '');
    setEditDateTime(evt.dateTime || '');
    setEditZoom(evt.zoomLink || '');
    setEditMeet(evt.googleMeetLink || '');
    setEditExpected(evt.expectedAudience || '');
    setEditDuration(evt.durationMinutes || 60);
    
    // Past recap fields
    setEditRecapSummary(evt.recapSummary || '');
    setEditAudienceSize(evt.audienceSize || 0);
    setEditTakeaways((evt.keyTakeaways || []).join('; '));
    setEditQuotes((evt.authorQuotes || []).join('; '));
    setEditReactions((evt.readerReactions || []).join('; '));
    setEditPurchaseUrl(evt.bookPurchaseUrl || '');
  };

  const handleSaveEditEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEvent) return;

    const slug = editTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const updated: SpotlightEvent = {
      ...editingEvent,
      title: editTitle,
      authorName: editAuthor,
      authorBio: editAuthorBio,
      bookGenre: editGenre,
      bookSummary: editSummary,
      description: editDescription,
      bookCoverColor: editCoverStyle,
      dateTime: editDateTime,
      zoomLink: editZoom,
      googleMeetLink: editMeet,
      expectedAudience: editExpected,
      durationMinutes: Number(editDuration),
      slug,
      
      // Past recap fields
      ...(editingEvent.status === 'past' ? {
        recapSummary: editRecapSummary,
        audienceSize: Number(editAudienceSize),
        keyTakeaways: editTakeaways.split(';').map(t => t.trim()).filter(Boolean),
        authorQuotes: editQuotes.split(';').map(q => q.trim()).filter(Boolean),
        readerReactions: editReactions.split(';').map(r => r.trim()).filter(Boolean),
        bookPurchaseUrl: editPurchaseUrl,
      } : {})
    };

    updateEvent(updated);
    setEditingEvent(null);
  };

  // Interactive testimonials state
  const [newTestName, setNewTestName] = useState('');
  const [newTestBook, setNewTestBook] = useState('');
  const [newTestGenre, setNewTestGenre] = useState('');
  const [newTestText, setNewTestText] = useState('');

  // Interactive FAQ state
  const [newFaqQuestion, setNewFaqQuestion] = useState('');
  const [newFaqAnswer, setNewFaqAnswer] = useState('');
  const [newFaqCategory, setNewFaqCategory] = useState('General');

  // Mock CSV Export
  const handleExportEmails = () => {
    try {
      const emailList = subscribers.map(s => s.email).join('\n');
      const blob = new Blob([emailList], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.setAttribute('href', url);
      a.setAttribute('download', 'icon_club_subscribers_roll.csv');
      a.click();
    } catch (err) {
      console.error(err);
    }
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const stored = getStoredPasscode();
    if (passwordInput === stored) {
      setIsAdminAuthenticated(true);
      setLoginError(false);
    } else {
      setLoginError(true);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setEventCoverStyle(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreateNewEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventTitle.trim() || !eventAuthor.trim()) return;

    // Build event object
    addEvent({
      title: eventTitle,
      authorName: eventAuthor,
      authorBio: eventAuthorBio || `${eventAuthor} is a novelist and analyst exploring complex dynamic structures in speculative genres.`,
      bookCoverColor: eventCoverStyle,
      bookGenre: eventGenre || 'Speculative Fiction',
      bookSummary: eventSummary,
      description: eventDescription || `An exclusive dynamic live calendar conversation with author ${eventAuthor} explaining their novel manuscript outline.`,
      dateTime: eventDateTime || new Date(Date.now() + 15 * 24 * 60 * 60 * 1050).toISOString(),
      durationMinutes: Number(eventDuration),
      expectedAudience: eventExpected,
      zoomLink: eventZoom,
      googleMeetLink: eventMeet,
      status: isManualArchive ? 'past' : 'upcoming',
      
      // If manual past, mock recap values
      recapSummary: isManualArchive ? `We successfully conducted a closed-salon review of "${eventTitle}" exploring central prose and plot arcs.` : undefined,
      audienceSize: isManualArchive ? 150 : undefined
    });

    // Reset fields
    setEventTitle('');
    setEventAuthor('');
    setEventAuthorBio('');
    setEventGenre('');
    setEventSummary('');
    setEventDescription('');
    setShowCreateModal(false);
  };

  const handleMarkCompletedSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!showRecapModal) return;

    // Parse array variables from comma separated values
    const takeaways = recapTakeaways.split(';').map(t => t.trim()).filter(Boolean);
    const quotes = recapQuotes.split(';').map(q => q.trim()).filter(Boolean);
    const reactions = recapReactions.split(';').map(r => r.trim()).filter(Boolean);

    completeEvent(
      showRecapModal,
      Number(recapAttendees),
      recapText || `Outstanding live session! Our community dissects the primary narrative arcs of this masterpiece detail.`,
      [
        'How actual scientific structures define the central timeline bottlenecks',
        'Reframing character tragic arcs under intense technological pressures'
      ],
      takeaways,
      quotes,
      reactions,
      `Moderator notes: ${eventAuthor} provided incredible slides and answered technical questions about their research beautifully.`,
      recapPurchase
    );

    setShowRecapModal(null);
    setRecapSummaryText('');
  };

  const handleAddTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTestName || !newTestText) return;

    addTestimonial({
      authorName: newTestName,
      authorBook: newTestBook || 'Fictional Masterpiece',
      authorGenre: newTestGenre || 'Literative Novelist',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
      text: newTestText,
      rating: 5,
      featured: true
    });

    setNewTestName('');
    setNewTestBook('');
    setNewTestGenre('');
    setNewTestText('');
  };

  const handleAddFAQ = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFaqQuestion || !newFaqAnswer) return;

    addFAQ({
      question: newFaqQuestion,
      answer: newFaqAnswer,
      category: newFaqCategory
    });

    setNewFaqQuestion('');
    setNewFaqAnswer('');
  };

  // Render Login state if not authenticated
  if (!isAdminAuthenticated) {
    return (
      <div className="max-w-md mx-auto pt-36 px-4" id="admin-login-screen">
        <div className="glass-panel border-amber-500/10 rounded-xl p-8 border space-y-6">
          <div className="text-center space-y-2">
            <ShieldAlert className="w-12 h-12 text-amber-500 mx-auto animate-pulse" />
            <h2 className="font-display font-bold text-xl text-white">Backstage CMS Portal</h2>
            <p className="text-zinc-500 text-[11px] font-mono uppercase tracking-widest">Administrative Authentication</p>
          </div>

          <form onSubmit={handleAdminLogin} className="space-y-4 font-sans text-xs">
            <div>
              <label className="block text-[9px] font-mono text-zinc-500 uppercase mb-1">Administrative Password</label>
              <input 
                type="password"
                required
                placeholder="Enter Administrator Passcode"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded text-sm text-white text-center focus:outline-none focus:ring-1 focus:ring-amber-500 placeholder-zinc-700 transition-colors"
              />
            </div>

            {loginError && (
              <p className="text-[11px] text-rose-500 text-center">✗ Invalid passcode, access restricted.</p>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-amber-600 to-amber-500 text-gray-950 text-xs font-semibold uppercase tracking-widest rounded-md hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer"
            >
              Sign In to CMS Console
            </button>
          </form>

          <p className="text-[9px] text-zinc-600 text-center leading-relaxed">
            Authorized admin credentials only. All operations, roster downloads, and spotlight schedules are logged to local secure storage.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 min-h-screen space-y-8" id="admin-dashboard">
      
      {/* 1. BACKSTAGE HEADER ROW */}
      <div className="pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-zinc-900 pb-6 gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">Icon back-office</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight leading-none mt-1">
            Gilded CMS Backstage
          </h1>
        </div>

        {/* Global actions */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => { setIsManualArchive(false); setShowCreateModal(true); }}
            className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-gray-950 font-display text-xs font-semibold uppercase tracking-wider rounded-md flex items-center space-x-1.5"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Create Upcoming Event</span>
          </button>
          <button
            onClick={() => { setIsManualArchive(true); setShowCreateModal(true); }}
            className="px-4 py-2 bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white font-mono text-[10px] uppercase tracking-wider rounded-md flex items-center space-x-1.5"
          >
            <span>Direct Archive Placement</span>
          </button>
          <button
            onClick={() => setIsAdminAuthenticated(false)}
            className="px-3 py-2 bg-zinc-950 hover:bg-zinc-900 text-zinc-500 text-[10px] font-mono rounded"
          >
            Sign Out
          </button>
        </div>
      </div>

      {/* 2. ADMIN CORE GRID TABS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: CMS Tab Selector Rails */}
        <div className="lg:col-span-3 space-y-1.5 font-mono text-xs">
          
          <button
            onClick={() => setActiveTab('analytics')}
            className={`w-full text-left px-4 py-3 rounded-lg flex items-center justify-between border transition-all ${
              activeTab === 'analytics'
                ? 'bg-amber-500/15 text-amber-300 border-amber-500/35 font-bold'
                : 'bg-zinc-955 bg-zinc-950/40 text-zinc-400 border-zinc-900 hover:text-zinc-200'
            }`}
          >
            <span className="flex items-center space-x-2.5">
              <LayoutDashboard className="w-4 h-4 shrink-0 text-amber-500" />
              <span>Backstage Analytics</span>
            </span>
            <span className="text-[10px] bg-zinc-90 w-4 h-4 rounded flex items-center justify-center bg-black/40">★</span>
          </button>

          <button
            onClick={() => setActiveTab('events_live')}
            className={`w-full text-left px-4 py-3 rounded-lg flex items-center justify-between border transition-all ${
              activeTab === 'events_live'
                ? 'bg-amber-505/15 bg-amber-500/15 text-amber-300 border-amber-500/35 font-bold'
                : 'bg-zinc-955 bg-zinc-950/40 text-zinc-400 border-zinc-900 hover:text-zinc-200'
            }`}
          >
            <span className="flex items-center space-x-2.5">
              <Calendar className="w-4 h-4 shrink-0 text-amber-500" />
              <span>Upcoming Scheduled</span>
            </span>
            <span className="text-[10px] bg-zinc-900 text-zinc-450 py-0.5 px-1.5 rounded">{events.filter(e => e.status === 'upcoming').length}</span>
          </button>

          <button
            onClick={() => setActiveTab('events_past')}
            className={`w-full text-left px-4 py-3 rounded-lg flex items-center justify-between border transition-all ${
              activeTab === 'events_past'
                ? 'bg-amber-505/15 bg-amber-500/15 text-amber-300 border-amber-500/35 font-bold'
                : 'bg-zinc-955 bg-zinc-950/40 text-zinc-400 border-zinc-900 hover:text-zinc-200'
            }`}
          >
            <span className="flex items-center space-x-2.5">
              <BookOpen className="w-4 h-4 shrink-0 text-amber-500" />
              <span>Past Library Archive</span>
            </span>
            <span className="text-[10px] bg-zinc-900 text-zinc-450 py-0.5 px-1.5 rounded">{events.filter(e => e.status === 'past').length}</span>
          </button>

          <button
            onClick={() => setActiveTab('applicants')}
            className={`w-full text-left px-4 py-3 rounded-lg flex items-center justify-between border transition-all ${
              activeTab === 'applicants'
                ? 'bg-amber-505/15 bg-amber-500/15 text-amber-300 border-amber-500/35 font-bold'
                : 'bg-zinc-955 bg-zinc-950/40 text-zinc-400 border-zinc-900 hover:text-zinc-200'
            }`}
          >
            <span className="flex items-center space-x-2.5">
              <Award className="w-4 h-4 shrink-0 text-amber-500" />
              <span>Author Applicants</span>
            </span>
            <span className={`text-[10px] py-0.5 px-1.5 rounded ${
              applicants.filter(a => a.status === 'pending').length > 0 ? 'bg-amber-500 text-zinc-950 font-bold' : 'bg-zinc-900 text-zinc-550'
            }`}>
              {applicants.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('readers')}
            className={`w-full text-left px-4 py-3 rounded-lg flex items-center justify-between border transition-all ${
              activeTab === 'readers'
                ? 'bg-amber-505/15 bg-amber-500/15 text-amber-300 border-amber-500/35 font-bold'
                : 'bg-zinc-955 bg-zinc-950/40 text-zinc-400 border-zinc-900 hover:text-zinc-200'
            }`}
          >
            <span className="flex items-center space-x-2.5">
              <Mail className="w-4 h-4 shrink-0 text-amber-500" />
              <span>Newsletter Guild ROLL</span>
            </span>
            <span className="text-[10px] bg-zinc-900 text-zinc-450 py-0.5 px-1.5 rounded">{subscribers.length}</span>
          </button>

          <button
            onClick={() => setActiveTab('content')}
            className={`w-full text-left px-4 py-3 rounded-lg flex items-center justify-between border transition-all ${
              activeTab === 'content'
                ? 'bg-amber-505/15 bg-amber-500/15 text-amber-300 border-amber-500/35 font-bold'
                : 'bg-zinc-955 bg-zinc-950/40 text-zinc-400 border-zinc-900 hover:text-zinc-200'
            }`}
          >
            <span className="flex items-center space-x-2.5">
              <Settings className="w-4 h-4 shrink-0 text-amber-500" />
              <span>CMS Testimonials & FAQ</span>
            </span>
            <span className="text-[9px] bg-zinc-900 px-1 rounded">⚙</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('settings');
              // Clear status lines when switching
              setSettingsSuccess('');
              setSettingsError('');
            }}
            className={`w-full text-left px-4 py-3 rounded-lg flex items-center justify-between border transition-all ${
              activeTab === 'settings'
                ? 'bg-amber-500/15 text-amber-300 border-amber-500/35 font-bold'
                : 'bg-zinc-950/40 text-zinc-400 border-zinc-900 hover:text-zinc-200'
            }`}
          >
            <span className="flex items-center space-x-2.5">
              <Lock className="w-4 h-4 shrink-0 text-amber-500" />
              <span>Backstage Settings</span>
            </span>
            <span className="text-[9px] bg-zinc-900 px-1 rounded">🔑</span>
          </button>

        </div>

        {/* Right Side: Tab Workspaces */}
        <div className="lg:col-span-9 glass-panel rounded-xl border border-zinc-900 p-6 min-h-[500px]">
          
          {/* 2A. TAB: ANALYTICS OVERVIEW */}
          {activeTab === 'analytics' && (
            <div className="space-y-8 animate-fade-in" id="cms-analytics">
              <div className="border-b border-zinc-905 pb-3 pb-3">
                <h2 className="font-display font-bold text-white text-base">Analytical Performance</h2>
                <p className="text-zinc-[450] text-[11px] font-mono text-zinc-500 mt-0.5">Vetted compliance counts corresponding to overall performance index.</p>
              </div>

              {/* Statistics metric layout */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-zinc-950/40 border border-zinc-90 w-full p-4 rounded-lg">
                  <span className="text-[9px] font-mono text-zinc-500 uppercase">Archive Conducted</span>
                  <p className="font-display text-2xl font-bold text-white mt-1">{stats.pastCount} sessions recapped</p>
                </div>
                <div className="bg-zinc-950/40 border border-zinc-90 w-full p-4 rounded-lg">
                  <span className="text-[9px] font-mono text-zinc-500 uppercase">Live Audience Reach</span>
                  <p className="font-display text-2xl font-bold text-white mt-1">{stats.totalAttendees} total readers</p>
                </div>
                <div className="bg-zinc-950/40 border border-zinc-90 w-full p-4 rounded-lg">
                  <span className="text-[9px] font-mono text-zinc-500 uppercase">Audits satisfaction</span>
                  <p className="font-display text-2xl font-bold text-amber-500 mt-1">{stats.satisfactionRate}% approval</p>
                </div>
              </div>

              {/* Secure message inbox */}
              <div className="space-y-4 pt-4">
                <h3 className="font-display font-semibold text-white text-xs uppercase tracking-wider flex items-center space-x-1.5">
                  <MessageSquare className="w-4 h-4 text-amber-500" />
                  <span>Incoming Media Correspondence ({messages.length})</span>
                </h3>

                {messages.length === 0 ? (
                  <p className="text-xs font-mono text-zinc-500 italic">Inbox empty. No correspondence recorded in this ledger cycle.</p>
                ) : (
                  <div className="space-y-3 font-sans text-xs">
                    {messages.map((m) => (
                      <div key={m.id} className="bg-zinc-950/60 p-4 border border-zinc-900 rounded-lg space-y-2 relative">
                        <button
                          onClick={() => deleteMessage(m.id)}
                          className="absolute right-3 top-3 text-[10px] text-rose-500 font-mono"
                        >
                          Purge
                        </button>
                        <div className="flex justify-between items-baseline">
                          <h5 className="font-semibold text-white text-sm">{m.subject}</h5>
                          <span className="text-[9px] font-mono text-zinc-500">{new Date(m.sentAt).toLocaleDateString()}</span>
                        </div>
                        <p className="text-[11px] font-mono text-amber-500 leading-none">From: {m.name} ({m.email})</p>
                        <p className="text-zinc-[350] text-zinc-300 leading-relaxed pt-1 font-sans text-xs">{m.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 2B. TAB: SCHEDULED EVENTS MANAGERS (WITH COMPELETE ACTIONS) */}
          {activeTab === 'events_live' && (
            <div className="space-y-6 animate-fade-in" id="cms-live-schedule">
              <div className="border-b border-zinc-905 pb-3">
                <h2 className="font-display font-bold text-white text-base">Active Planned Spotlights</h2>
                <p className="text-zinc-[450] text-[11px] font-mono text-zinc-500 mt-0.5">Marking completions automatically dispatches transcripts to Past Archives.</p>
              </div>

              {events.filter(e => e.status === 'upcoming').length === 0 ? (
                <p className="text-xs font-mono text-zinc-500 italic">No live calendars scheduled. Create an event to begin.</p>
              ) : (
                <div className="space-y-4">
                  {events.filter(e => e.status === 'upcoming').map((evt) => (
                    <div key={evt.id} className="bg-zinc-950/40 border border-zinc-90 w-full p-4 rounded-lg flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div>
                        <h4 className="font-serif text-sm font-semibold text-white tracking-tight">{evt.title}</h4>
                        <p className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">by {evt.authorName} • {evt.bookGenre.split(' / ')[0]}</p>
                        <p className="text-[10px] font-mono text-amber-500 mt-1">{new Date(evt.dateTime).toLocaleDateString()} at {new Date(evt.dateTime).toLocaleTimeString()}</p>
                      </div>

                      <div className="flex space-x-1.5 shrink-0 w-full sm:w-auto">
                        <button
                          onClick={() => startEditingEvent(evt)}
                          className="px-2.5 py-1.5 bg-zinc-900 border border-zinc-800 text-amber-500 hover:text-amber-400 text-[10px] font-mono rounded flex items-center space-x-1 hover:border-amber-500/30 cursor-pointer"
                        >
                          <Edit className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>

                        {/* THE AUTOMATIC TRANSFER SYSTEM TRIGGER */}
                        <button
                          onClick={() => {
                            setRecapAttendees(Math.floor(Math.random() * 80) + 140);
                            setRecapSummaryText(`An absolutely fascinating dynamic presentation! ${evt.authorName} joined over 170 members of our guild of poets to dissection setting models, research patterns, and character anchors inside \"${evt.title}\".`);
                            setShowRecapModal(evt.id);
                          }}
                          className="px-3 py-1.5 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:brightness-110 text-gray-950 text-[10px] font-mono uppercase tracking-wider font-bold rounded"
                        >
                          Mark As Completed
                        </button>
                        
                        <button
                          onClick={() => deleteEvent(evt.id)}
                          className="px-2.5 py-1.5 bg-zinc-900 border border-zinc-800 text-rose-400 hover:text-rose-300 text-[10px] font-mono rounded"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 2C. TAB: PAST COMPLETED LIBRARY ARCHIVE MANAGERS */}
          {activeTab === 'events_past' && (
            <div className="space-y-6 animate-fade-in" id="cms-past-archive">
              <div className="border-b border-zinc-905 pb-3">
                <h2 className="font-display font-bold text-white text-base">Past Recapped Ledgers</h2>
                <p className="text-zinc-[450] text-[11px] font-mono text-zinc-500 mt-0.5">Inspect verified transcripts, attendees count and discussion subjects.</p>
              </div>

              {events.filter(e => e.status === 'past').length === 0 ? (
                <p className="text-xs font-mono text-zinc-500 italic">Archival roster empty.</p>
              ) : (
                <div className="space-y-3.5 max-h-[600px] overflow-y-auto pr-2">
                  {events.filter(e => e.status === 'past').map((evt) => (
                    <div key={evt.id} className="bg-zinc-950/40 border border-zinc-90 w-full p-4 rounded-lg flex justify-between items-center bg-black/20">
                      <div>
                        <h4 className="font-serif text-sm font-semibold text-white tracking-tight">{evt.title}</h4>
                        <p className="text-[10px] font-mono text-zinc-400 capitalize">{evt.authorName} • {evt.bookGenre.split(' / ')[0]} • Recorded {evt.audienceSize || 180} attendees</p>
                      </div>
                      
                      <div className="flex space-x-2 shrink-0">
                        <button
                          onClick={() => startEditingEvent(evt)}
                          className="px-3 py-1.5 bg-zinc-950 hover:bg-zinc-90 w-full hover:bg-zinc-900 border border-zinc-900 hover:border-amber-500/20 text-amber-500 hover:text-amber-400 text-[10px] font-mono rounded flex items-center space-x-1 cursor-pointer"
                        >
                          <Edit className="w-3.5 h-3.5" />
                          <span>Edit Book</span>
                        </button>
                        <button
                          onClick={() => deleteEvent(evt.id)}
                          className="px-2 py-2 bg-zinc-950 hover:bg-zinc-900 text-zinc-550 text-zinc-500 hover:text-rose-400 rounded transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 2D. TAB: AUTHOR APPLICANTS PORTALS */}
          {activeTab === 'applicants' && (
            <div className="space-y-6 animate-fade-in" id="cms-applicants">
              <div className="border-b border-zinc-905 pb-3">
                <h2 className="font-display font-bold text-white text-base">Prospectus Selection Roll</h2>
                <p className="text-zinc-[450] text-[11px] font-mono text-zinc-500 mt-0.5">Vetting, approving, or rejecting spotlight schedules.</p>
              </div>

              {applicants.length === 0 ? (
                <p className="text-xs font-mono text-zinc-500 italic">No client applications logged.</p>
              ) : (
                <div className="space-y-4 font-sans text-xs">
                  {applicants.map((app) => (
                    <div key={app.id} className="bg-zinc-950/40 border border-zinc-90 w-full p-5 rounded-lg space-y-3 border-zinc-900 leading-relaxed">
                      
                      {/* Name tags */}
                      <div className="flex flex-wrap justify-between items-baseline gap-2 border-b border-zinc-900/60 pb-2">
                        <div>
                          <span className="text-sm font-semibold text-white tracking-tight block">{app.name}</span>
                          <span className="text-[10px] font-mono text-zinc-500">{app.email}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-[9px] font-mono text-zinc-500">Applied: {new Date(app.appliedAt).toLocaleDateString()}</span>
                          <span className={`text-[9px] font-mono px-2 py-0.5 uppercase tracking-wider rounded border ${
                            app.status === 'pending'
                              ? 'bg-amber-500/10 text-amber-300 border-amber-500/30 animate-pulse'
                              : app.status === 'approved'
                              ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                              : 'bg-zinc-90 w-4 text-zinc-500'
                          }`}>
                            {app.status}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-[10px] font-mono text-zinc-500 uppercase">Book Core Details:</p>
                          <h5 className="font-serif text-white text-sm font-semibold italic mt-0.5">"{app.bookTitle}"</h5>
                          <p className="text-amber-500 font-mono text-[10px] uppercase font-semibold">{app.genre}</p>
                          <p className="text-zinc-300 pt-1 leading-relaxed text-xs">{app.summary}</p>
                        </div>
                        <div>
                          <p className="text-[10px] font-mono text-zinc-500 uppercase">Author Bio & Contacts:</p>
                          <p className="text-zinc-[350] mt-0.5">{app.bio}</p>
                          <p className="text-[10px] font-mono text-zinc-500 mt-2">Socials: {app.links}</p>
                        </div>
                      </div>

                      {/* Management details */}
                      <div className="bg-zinc-950 p-3 rounded text-[11px] font-mono">
                        <span className="text-zinc-550 block text-[9px] uppercase tracking-wide">Applicant Epilogue Notes:</span>
                        <span className="text-zinc-300 italic">"{app.notes || 'No further requirements defined.'}"</span>
                      </div>

                      {/* Vettings Actions */}
                      <div className="flex justify-between items-center pt-2">
                        <div className="text-[10px] font-mono text-zinc-450 text-zinc-400">
                          Preferred Target: <strong className="text-white">{app.preferredDate || 'August 2026'}</strong>
                        </div>
                        <div className="flex space-x-1.5">
                          {app.status === 'pending' && (
                            <>
                              <button
                                onClick={() => updateApplicantStatus(app.id, 'approved')}
                                className="px-3 py-1 bg-emerald-505/20 hover:bg-emerald-505 bg-emerald-450 border border-emerald-500/35 text-emerald-400 hover:text-white rounded text-[10px] font-mono uppercase"
                              >
                                Approve & Schedule Event
                              </button>
                              <button
                                onClick={() => updateApplicantStatus(app.id, 'rejected')}
                                className="px-3 py-1 bg-zinc-90 w-4 hover:bg-zinc-90 text-[10px] border border-zinc-850 hover:text-white rounded text-zinc-500 font-mono uppercase"
                              >
                                Decline
                              </button>
                            </>
                          )}
                          <button
                            onClick={() => deleteApplicant(app.id)}
                            className="p-1 px-2 border border-zinc-850 text-rose-400 rounded hover:bg-zinc-900 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 2E. TAB: NEWSLETTER GILDED AUDIT RECIPIENTS */}
          {activeTab === 'readers' && (
            <div className="space-y-6 animate-fade-in" id="cms-subscribers">
              <div className="border-b border-zinc-905 pb-3 flex justify-between items-center">
                <div>
                  <h2 className="font-display font-bold text-white text-base">Gilded Newsletter roll</h2>
                  <p className="text-zinc-[450] text-[11px] font-mono text-zinc-500 mt-0.5">Verified reader and author subscriber credentials index.</p>
                </div>
                <button
                  onClick={handleExportEmails}
                  className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-850 text-amber-500 border border-zinc-800 rounded font-mono text-[10px] uppercase flex items-center space-x-1"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
              </div>

              {subscribers.length === 0 ? (
                <p className="text-xs font-mono text-zinc-500 italic">Roster empty.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[400px] overflow-y-auto pr-2">
                  {subscribers.map((s) => (
                    <div key={s.id} className="bg-zinc-950/40 p-3 rounded border border-zinc-90 w-full flex justify-between items-center text-xs border-zinc-900 relative">
                      <div>
                        <p className="text-white font-medium">{s.email}</p>
                        <p className="text-[9px] font-mono text-zinc-500 mt-0.5">Subscribed: {new Date(s.subscribedAt).toLocaleDateString()}</p>
                      </div>
                      <button
                        onClick={() => deleteSubscriber(s.id)}
                        className="text-[10px] text-zinc-505 text-zinc-500 hover:text-rose-400"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 2F. TAB: CONTENT MANAGE PLY (TESTIMONIALS & FAQ) */}
          {activeTab === 'content' && (
            <div className="space-y-8 animate-fade-in" id="cms-content">
              
              {/* Testimonials Management Section */}
              <div className="space-y-4">
                <div className="border-b border-zinc-905 pb-2">
                  <h3 className="font-display font-bold text-white text-sm uppercase">Manage Author Endorsements</h3>
                  <p className="text-zinc-500 text-[10px] font-mono">Insert custom client testimonials directly to homepage slides.</p>
                </div>

                <form onSubmit={handleAddTestimonial} className="grid grid-cols-1 sm:grid-cols-12 gap-3 font-sans text-xs">
                  <div className="sm:col-span-4">
                    <input 
                      type="text"
                      required
                      placeholder="Author/Expert Name"
                      value={newTestName}
                      onChange={(e) => setNewTestName(e.target.value)}
                      className="w-full px-3 py-2 bg-zinc-950 border border-zinc-900 rounded text-xs text-white"
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <input 
                      type="text"
                      placeholder="Book Title (e.g. Beyond Silence)"
                      value={newTestBook}
                      onChange={(e) => setNewTestBook(e.target.value)}
                      className="w-full px-3 py-2 bg-zinc-950 border border-zinc-900 rounded text-xs text-white"
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <input 
                      type="text"
                      placeholder="Genre / Subheading"
                      value={newTestGenre}
                      onChange={(e) => setNewTestGenre(e.target.value)}
                      className="w-full px-3 py-2 bg-zinc-950 border border-zinc-900 rounded text-xs text-white"
                    />
                  </div>
                  <div className="sm:col-span-10">
                    <input 
                      type="text"
                      required
                      placeholder="Write endorsement quotation here..."
                      value={newTestText}
                      onChange={(e) => setNewTestText(e.target.value)}
                      className="w-full px-3 py-2 bg-zinc-950 border border-zinc-900 rounded text-xs text-white"
                    />
                  </div>
                  <button
                    type="submit"
                    className="sm:col-span-2 py-2 bg-amber-500 hover:bg-amber-600 text-gray-950 rounded text-xs font-semibold font-display uppercase tracking-widest"
                  >
                    Add
                  </button>
                </form>

                <div className="space-y-2 max-h-[250px] overflow-y-auto pr-2">
                  {testimonials.map((t) => (
                    <div key={t.id} className="bg-zinc-950/40 p-3 rounded border border-zinc-900 flex justify-between items-center text-xs">
                      <div>
                        <strong className="text-white">{t.authorName}</strong> <span className="text-zinc-500">({t.authorBook})</span>
                        <span className="text-zinc-400 block italic mt-0.5">"{t.text}"</span>
                      </div>
                      <button 
                        onClick={() => deleteTestimonial(t.id)} 
                        className="text-rose-400 hover:text-rose-350 p-1 font-mono text-[10px]"
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQ Management Section */}
              <div className="space-y-4 pt-4 border-t border-zinc-900">
                <div className="border-b border-zinc-905 pb-2">
                  <h3 className="font-display font-bold text-white text-sm uppercase">Manage FAQ Ledgers</h3>
                  <p className="text-zinc-500 text-[10px] font-mono">Control collapsible accordion items located on the homepage dashboard.</p>
                </div>

                <form onSubmit={handleAddFAQ} className="grid grid-cols-1 sm:grid-cols-12 gap-3 font-sans text-xs">
                  <div className="sm:col-span-9">
                    <input 
                      type="text"
                      required
                      placeholder="FAQ Question Text..."
                      value={newFaqQuestion}
                      onChange={(e) => setNewFaqQuestion(e.target.value)}
                      className="w-full px-3 py-2 bg-zinc-950 border border-zinc-900 rounded text-xs text-white"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <select
                      value={newFaqCategory}
                      onChange={(e) => setNewFaqCategory(e.target.value)}
                      className="w-full px-3 py-2 bg-zinc-950 border border-zinc-900 rounded text-xs text-zinc-400"
                    >
                      <option value="General">General</option>
                      <option value="Application">Application</option>
                      <option value="Event Format">Event Format</option>
                      <option value="Technical">Technical</option>
                    </select>
                  </div>
                  <div className="sm:col-span-12">
                    <textarea 
                      required
                      placeholder="Write precise FAQ answer text here..."
                      value={newFaqAnswer}
                      onChange={(e) => setNewFaqAnswer(e.target.value)}
                      rows={2.5}
                      className="w-full px-3 py-2 bg-zinc-950 border border-zinc-900 rounded text-xs text-white"
                    />
                  </div>
                  <div className="sm:col-span-12 flex justify-end">
                    <button
                      type="submit"
                      className="px-6 py-2 bg-amber-500 hover:bg-amber-600 text-gray-950 rounded text-xs font-semibold font-display uppercase tracking-widest"
                    >
                      Publish FAQ Item
                    </button>
                  </div>
                </form>

                <div className="space-y-2 max-h-[250px] overflow-y-auto pr-2">
                  {faqs.map((f) => (
                    <div key={f.id} className="bg-zinc-950/40 p-3 rounded border border-zinc-900 flex justify-between items-center text-xs">
                      <div>
                        <strong className="text-white">{f.question}</strong> <span className="text-[9px] font-mono bg-zinc-805 bg-black/40 text-zinc-400 px-1 py-0.5 rounded ml-2 uppercase tracking-wide">{f.category}</span>
                        <span className="text-zinc-[350] block mt-0.5 leading-relaxed text-zinc-400">{f.answer}</span>
                      </div>
                      <button 
                        onClick={() => deleteFAQ(f.id)} 
                        className="text-rose-400 hover:text-rose-350 p-1 font-mono text-[10px]"
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6 animate-fade-in text-zinc-300">
              
              <div className="border-b border-zinc-900 pb-3">
                <span className="text-[10px] font-mono text-amber-500 uppercase font-bold tracking-widest">
                  ⚙ SYSTEM & SECURITY PARAMETERS
                </span>
                <h2 className="font-display font-semibold text-white text-lg mt-0.5">
                  Backstage System Settings
                </h2>
                <p className="text-zinc-[450] text-[11px] font-mono text-zinc-500 mt-1 uppercase tracking-wide">
                  Configure security credentials, contact coordinates, and social parameters
                </p>
              </div>

              {/* Status messages */}
              {settingsSuccess && (
                <div className="p-3 bg-emerald-950/40 border border-emerald-500/20 rounded font-sans text-xs text-emerald-400">
                  ✓ {settingsSuccess}
                </div>
              )}
              {settingsError && (
                <div className="p-3 bg-rose-950/40 border border-rose-500/20 rounded font-sans text-xs text-rose-400">
                  ✗ {settingsError}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-sans">
                
                {/* Credentials block */}
                <div className="glass-panel p-5 rounded-lg border border-zinc-900 w-full space-y-4 bg-zinc-950/30">
                  <h3 className="font-display font-medium text-white text-sm uppercase border-b border-zinc-900 pb-2 flex items-center space-x-2">
                    <Lock className="w-4 h-4 text-amber-500" />
                    <span>Update Access Passcode</span>
                  </h3>
                  <p className="text-[11px] text-zinc-400 leading-relaxed font-sans">
                    The default system passcode is <code className="text-amber-400 font-bold font-mono">gildedicon2026</code>. Type a new private token to lock this Backstage portal.
                  </p>

                  <div className="space-y-3 pt-2 font-mono text-xs">
                    <div>
                      <label className="block text-[10px] uppercase text-zinc-550 mr-2 tracking-wider mb-1 text-zinc-500">New Private Passcode</label>
                      <input 
                        type="password"
                        placeholder="Enter new private password..."
                        value={newPasscode}
                        onChange={(e) => setNewPasscode(e.target.value)}
                        className="w-full px-3 py-2 bg-zinc-950 border border-zinc-900 rounded text-xs text-white placeholder-zinc-700 focus:outline-none focus:ring-1 focus:ring-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase text-zinc-550 mr-2 tracking-wider mb-1 text-zinc-500">Confirm New Passcode</label>
                      <input 
                        type="password"
                        placeholder="Retype password..."
                        value={confirmPasscode}
                        onChange={(e) => setConfirmPasscode(e.target.value)}
                        className="w-full px-3 py-2 bg-zinc-950 border border-zinc-900 rounded text-xs text-white placeholder-zinc-700 focus:outline-none focus:ring-1 focus:ring-amber-500"
                      />
                    </div>

                    <button
                      onClick={() => {
                        setSettingsSuccess('');
                        setSettingsError('');
                        if (!newPasscode.trim()) {
                          setSettingsError('New passcode cannot be empty or contain only whitespaces.');
                          return;
                        }
                        if (newPasscode !== confirmPasscode) {
                          setSettingsError('Passcodes do not match. Please verify.');
                          return;
                        }
                        localStorage.setItem('icon_club_admin_passcode', newPasscode);
                        setSettingsSuccess('Access passcode updated successfully!');
                        setNewPasscode('');
                        setConfirmPasscode('');
                      }}
                      className="w-full py-2 bg-gradient-to-r from-amber-600 to-amber-500 hover:brightness-110 text-gray-950 font-display font-bold text-xs uppercase tracking-wider rounded transition-all cursor-pointer"
                    >
                      Commit Passcode Change
                    </button>
                  </div>
                </div>

                {/* Coordinates change */}
                <div className="glass-panel p-5 rounded-lg border border-zinc-900 w-full space-y-4 bg-zinc-950/30">
                  <h3 className="font-display font-medium text-white text-sm uppercase border-b border-zinc-900 pb-2 flex items-center space-x-2">
                    <Mail className="w-4 h-4 text-amber-500" />
                    <span>Platform Coordinates</span>
                  </h3>
                  <p className="text-[11px] text-zinc-400 leading-relaxed font-sans">
                    Update the contact emails and social media references used in the footer and contact forms.
                  </p>

                  <div className="space-y-3 pt-2 font-mono text-xs">
                    <div>
                      <label className="block text-[10px] uppercase text-zinc-550 mr-2 tracking-wider mb-1 text-zinc-500">Official Platform Email</label>
                      <input 
                        type="email"
                        placeholder="e.g. events@iconbookclub.com"
                        value={newContactEmail}
                        onChange={(e) => setNewContactEmail(e.target.value)}
                        className="w-full px-3 py-2 bg-zinc-950 border border-zinc-900 rounded text-xs text-white placeholder-zinc-700 focus:outline-none focus:ring-1 focus:ring-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase text-zinc-550 mr-2 tracking-wider mb-1 text-zinc-500">Platform Instagram URL</label>
                      <input 
                        type="text"
                        placeholder="https://instagram.com/your_handle"
                        value={newInstagram}
                        onChange={(e) => setNewInstagram(e.target.value)}
                        className="w-full px-3 py-2 bg-zinc-950 border border-zinc-900 rounded text-xs text-white placeholder-zinc-700 focus:outline-none focus:ring-1 focus:ring-amber-500"
                      />
                    </div>

                    <button
                      onClick={() => {
                        setSettingsSuccess('');
                        setSettingsError('');
                        if (!newContactEmail.trim() || !newInstagram.trim()) {
                          setSettingsError('Fields cannot be empty.');
                          return;
                        }
                        localStorage.setItem('icon_club_contact_email', newContactEmail);
                        localStorage.setItem('icon_club_instagram_url', newInstagram);
                        setSettingsSuccess('Platform coordinates updated successfully!');
                      }}
                      className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-gray-950 font-display font-bold text-xs uppercase tracking-wider rounded transition-all cursor-pointer"
                    >
                      Save Coordinates
                    </button>
                  </div>
                </div>

              </div>
              
              <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-lg text-xs leading-relaxed font-mono">
                <span className="text-amber-500 uppercase font-bold tracking-wider text-[10px] block mb-1">💡 ADVANCED SECRET ENTRY TIP</span>
                To lock or unlock accessing this backstage area safely, keep this URL bookmarked or remember that clicking on the copyright line <code className="text-zinc-400">"© 2026 Icon Book Club..."</code> in the footer <strong>exactly 5 times</strong> will trigger the secret backstage doorway instantly!
              </div>

            </div>
          )}

        </div>

      </div>

      {/* --- CREATE EVENT MODAL BOX OVERLAY --- */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-zinc-950 border border-zinc-900 rounded-xl max-w-3xl w-full p-6 md:p-8 space-y-6 max-h-[90vh] overflow-y-auto shadow-2xl relative">
            <button
              onClick={() => setShowCreateModal(false)}
              className="absolute right-4 top-4 hover:text-white text-zinc-500 font-mono text-xs"
            >
              [Close]
            </button>

            <div className="border-b border-zinc-900 pb-3">
              <span className="text-[10px] font-mono text-amber-500 uppercase font-bold tracking-widest">
                {isManualArchive ? '✓ Direct Past Archive Insertion' : '★ Live Schedule Builder'}
              </span>
              <h2 className="font-display font-bold text-white text-lg mt-0.5">
                {isManualArchive ? 'Add Past Spotlight Completed Ledger' : 'Schedule Custom Author Spotlight'}
              </h2>
            </div>

            <form onSubmit={handleCreateNewEvent} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              
              <div>
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Book Title *</label>
                <input 
                  type="text" required placeholder="e.g. Beyond the Silent Pages"
                  value={eventTitle} onChange={(e) => setEventTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-90 w-full bg-black/50 border border-zinc-900 rounded text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Author Pen Name *</label>
                <input 
                  type="text" required placeholder="e.g. Clara Oswald"
                  value={eventAuthor} onChange={(e) => setEventAuthor(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-90 w-full bg-black/50 border border-zinc-900 rounded text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Genre Classification</label>
                <input 
                  type="text" placeholder="e.g. Historical Fiction / Drama"
                  value={eventGenre} onChange={(e) => setEventGenre(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-90 w-full bg-black/50 border border-zinc-900 rounded text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Target Date & Timing</label>
                <input 
                  type="datetime-local"
                  value={eventDateTime} onChange={(e) => setEventDateTime(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-90 w-full bg-black/50 border border-zinc-900 rounded text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Meeting Duration (Minutes)</label>
                <input 
                  type="number"
                  value={eventDuration} onChange={(e) => setEventDuration(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-zinc-90 w-full bg-black/50 border border-zinc-900 rounded text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Expected Attendee Banner Target</label>
                <input 
                  type="text" placeholder="e.g. 150 - 200 Novelist RSVPs"
                  value={eventExpected} onChange={(e) => setEventExpected(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-90 w-full bg-black/50 border border-zinc-900 rounded text-xs text-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Author Bio</label>
                <input 
                  type="text" placeholder="Brief writing credentials..."
                  value={eventAuthorBio} onChange={(e) => setEventAuthorBio(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-90 w-full bg-black/50 border border-zinc-900 rounded text-xs text-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Brief Book Synopsis *</label>
                <textarea 
                  required placeholder="Enter novel narrative outline synopsis..."
                  value={eventSummary} onChange={(e) => setEventSummary(e.target.value)}
                  rows={2}
                  className="w-full px-3 py-2 bg-zinc-90 w-full bg-black/50 border border-zinc-900 rounded text-xs text-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Spotlight Campaign Explanation text</label>
                <textarea 
                  placeholder="What will readers and fellow authors discuss inside this event?"
                  value={eventDescription} onChange={(e) => setEventDescription(e.target.value)}
                  rows={2.5}
                  className="w-full px-3 py-2 bg-zinc-90 w-full bg-black/50 border border-zinc-900 rounded text-xs text-white hover:border-amber-500"
                />
              </div>

              {/* Dynamic Cover gradients chooser */}
              <div className="sm:col-span-2">
                <label className="block text-[9px] text-zinc-500 uppercase mb-1.5">Choose Cover Theme Style Profile</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <button
                    type="button"
                    onClick={() => setEventCoverStyle('from-slate-905 via-blue-955 to-slate-950 text-indigo-100 border-indigo-500/20')}
                    className={`px-2 py-2 rounded text-[9px] text-center uppercase border bg-zinc-950 cursor-pointer ${
                      eventCoverStyle.includes('slate-905') ? 'text-amber-400 border-amber-500/40' : 'text-zinc-500 border-zinc-900'
                    }`}
                  >
                    Cosmic Blue
                  </button>
                  <button
                    type="button"
                    onClick={() => setEventCoverStyle('from-zinc-900 via-stone-900 to-stone-955 text-amber-200 border-amber-600/25')}
                    className={`px-2 py-2 rounded text-[9px] text-center uppercase border bg-zinc-950 cursor-pointer ${
                      eventCoverStyle.includes('stone-900') ? 'text-amber-400 border-amber-500/40' : 'text-zinc-500 border-zinc-900'
                    }`}
                  >
                    Ancient Gold
                  </button>
                  <button
                    type="button"
                    onClick={() => setEventCoverStyle('from-neutral-900 via-rose-955 to-neutral-950 text-rose-200 border-rose-500/20')}
                    className={`px-2 py-2 rounded text-[9px] text-center uppercase border bg-zinc-950 cursor-pointer ${
                      eventCoverStyle.includes('rose-955') ? 'text-amber-400 border-amber-500/40' : 'text-zinc-500 border-zinc-900'
                    }`}
                  >
                    Velvet Crimson
                  </button>
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => document.getElementById('event-cover-file-input')?.click()}
                      className={`w-full px-2 py-2 rounded text-[9px] text-center uppercase border bg-zinc-950 flex items-center justify-center space-x-1 cursor-pointer ${
                        eventCoverStyle.startsWith('data:') || eventCoverStyle.startsWith('http')
                          ? 'text-amber-400 border-amber-500/40 bg-amber-500/5'
                          : 'text-zinc-500 border-zinc-900 hover:text-zinc-350'
                      }`}
                    >
                      {(eventCoverStyle.startsWith('data:') || eventCoverStyle.startsWith('http')) ? (
                        <span>✓ Custom Art</span>
                      ) : (
                        <span>📸 Upload File</span>
                      )}
                    </button>
                    <input 
                      id="event-cover-file-input"
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </div>
                </div>

                {/* Cover Preview container inside scheduling modal */}
                {(eventCoverStyle.startsWith('data:') || eventCoverStyle.startsWith('http')) && (
                  <div className="mt-2.5 p-3 bg-zinc-950/60 rounded border border-amber-500/10 flex items-center space-x-3">
                    <img 
                      src={eventCoverStyle} 
                      alt="Uploaded Cover Preview" 
                      className="w-10 h-14 object-cover rounded shadow border border-white/10"
                    />
                    <div className="text-[10px] space-y-0.5 font-sans">
                      <p className="text-zinc-300 font-semibold text-xs font-display">Custom Image Active</p>
                      <p className="text-zinc-650 text-zinc-500 leading-normal">Aspect ratio 1:1.4 works best (standard book dimensions).</p>
                      <button 
                        type="button"
                        onClick={() => setEventCoverStyle('from-slate-905 via-blue-955 to-slate-950 text-indigo-100 border-indigo-500/20')}
                        className="text-rose-500 hover:underline text-[9px] uppercase font-mono tracking-wider cursor-pointer"
                      >
                        [Delete Custom Image]
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="sm:col-span-2 flex justify-end space-x-2 pt-4 border-t border-zinc-900">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 border border-zinc-800 rounded hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-amber-500 text-gray-950 uppercase font-display text-xs font-bold tracking-wider rounded cursor-pointer"
                >
                  {isManualArchive ? 'Direct Post to Archive' : 'Schedule Spotlight Launch'}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* --- MARK AS COMPLETED DOCKED RECAP MODEL --- */}
      {showRecapModal && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-950 border border-zinc-900 rounded-xl max-w-2xl w-full p-6 md:p-8 space-y-5 shadow-2xl relative">
            
            <div className="border-b border-zinc-900 pb-3">
              <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold tracking-widest flex items-center space-x-1">
                <ArrowRightLeft className="w-3.5 h-3.5" />
                <span>Automatic Event Transfer Protocol</span>
              </span>
              <h2 className="font-display font-bold text-white text-lg mt-0.5">
                Mark Session Completed & Generate Archive Webpage
              </h2>
            </div>

            <form onSubmit={handleMarkCompletedSubmit} className="space-y-4 text-xs font-mono">
              <p className="text-[10px] text-zinc-500 italic">
                By completing this action, this event will automatically disappear from the "Upcoming" lineup and transform into a permanent recapped webpage inside the "Past Archive" library.
              </p>

              <div>
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Actual Attendee Count Joined</label>
                <input 
                  type="number" required placeholder="e.g. 185" value={recapAttendees}
                  onChange={(e) => setRecapAttendees(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-zinc-90 border border-zinc-900 rounded text-white"
                />
              </div>

              <div>
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Audience Engagement Recap Summary</label>
                <textarea 
                  required placeholder="Describe how the event went..." value={recapText}
                  onChange={(e) => setRecapSummaryText(e.target.value)}
                  rows={2.5}
                  className="w-full px-3 py-2 bg-zinc-90 border border-zinc-900 rounded text-white font-sans text-xs leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Key Author Takeaways (Semi-colon separated ;)</label>
                <input 
                  type="text" placeholder="Primary archive research...; Suspense is anticipation...; Vocabulary mirrors station..."
                  value={recapTakeaways} onChange={(e) => setRecapTakeawaysText(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-90 border border-zinc-900 rounded text-white"
                />
              </div>

              <div>
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Memorable Author Quotes (Semi-colon separated ;)</label>
                <input 
                  type="text" value={recapQuotes} onChange={(e) => setRecapQuotesText(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-90 border border-zinc-900 rounded text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[9px] text-zinc-500 uppercase mb-1">Gilded chat reactions</label>
                  <input 
                    type="text" value={recapReactions} onChange={(e) => setRecapReactionsText(e.target.value)}
                    className="w-full px-3 py-2 bg-zinc-90 border border-zinc-900 rounded text-white"
                  />
                </div>
                <div>
                  <label className="block text-[9px] text-zinc-500 uppercase mb-1">Book Buy CTA links</label>
                  <input 
                    type="text" value={recapPurchase} onChange={(e) => setRecapPurchaseUrl(e.target.value)}
                    className="w-full px-3 py-2 bg-zinc-90 border border-zinc-900 rounded text-white"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-4 border-t border-zinc-900">
                <button
                  type="button"
                  onClick={() => setShowRecapModal(null)}
                  className="px-4 py-2 border border-zinc-850 rounded hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-gradient-to-r from-emerald-600 to-emerald-500 text-gray-950 font-display text-xs font-semibold uppercase tracking-widest rounded"
                >
                  Publish Permanent Arhival Page
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* --- EDIT EVENT/BOOK MODAL PORTAL --- */}
      {editingEvent && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-zinc-950 border border-zinc-900 rounded-xl max-w-3xl w-full p-6 md:p-8 space-y-6 max-h-[90vh] overflow-y-auto shadow-2xl relative">
            <button
              type="button"
              onClick={() => setEditingEvent(null)}
              className="absolute right-4 top-4 hover:text-white text-zinc-500 font-mono text-xs cursor-pointer"
            >
              [Close]
            </button>

            <div className="border-b border-zinc-900 pb-3">
              <span className="text-[10px] font-mono text-amber-500 uppercase font-bold tracking-widest">
                ⚙ ADMINISTRATOR EDIT CONSOLE
              </span>
              <h2 className="font-display font-bold text-white text-lg mt-0.5 animate-fade-in">
                Edit Spotlit Entry: "{editTitle}"
              </h2>
            </div>

            <form onSubmit={handleSaveEditEvent} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              <div>
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Book Title *</label>
                <input 
                  type="text" required placeholder="Book Title"
                  value={editTitle} onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Author Pen Name *</label>
                <input 
                  type="text" required placeholder="Author Pen Name"
                  value={editAuthor} onChange={(e) => setEditAuthor(e.target.value)}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Genre Classification</label>
                <input 
                  type="text" placeholder="Genre"
                  value={editGenre} onChange={(e) => setEditGenre(e.target.value)}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Target Date & Timing</label>
                <input 
                  type="datetime-local"
                  value={editDateTime} onChange={(e) => setEditDateTime(e.target.value)}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>

              {editingEvent.status === 'upcoming' ? (
                <>
                  <div>
                    <label className="block text-[9px] text-zinc-500 uppercase mb-1">Meeting Duration (Minutes)</label>
                    <input 
                      type="number"
                      value={editDuration} onChange={(e) => setEditDuration(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[9px] text-zinc-500 uppercase mb-1">Expected Attendee Target</label>
                    <input 
                      type="text"
                      value={editExpected} onChange={(e) => setEditExpected(e.target.value)}
                      className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-[9px] text-zinc-500 uppercase mb-1">Recorded Attendee Count *</label>
                    <input 
                      type="number" required
                      value={editAudienceSize} onChange={(e) => setEditAudienceSize(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[9px] text-zinc-500 uppercase mb-1">Book Buy Link CTA</label>
                    <input 
                      type="text" placeholder="E.g. amazon.com"
                      value={editPurchaseUrl} onChange={(e) => setEditPurchaseUrl(e.target.value)}
                      className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                </>
              )}

              <div className="sm:col-span-2">
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Author biography Bio</label>
                <input 
                  type="text"
                  value={editAuthorBio} onChange={(e) => setEditAuthorBio(e.target.value)}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Brief Book Synopsis *</label>
                <textarea 
                  required
                  value={editSummary} onChange={(e) => setEditSummary(e.target.value)}
                  rows={2}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>

              {editingEvent.status === 'upcoming' ? (
                <div className="sm:col-span-2">
                  <label className="block text-[9px] text-zinc-500 uppercase mb-1">Spotlight Campaign Explanation text</label>
                  <textarea 
                    value={editDescription} onChange={(e) => setEditDescription(e.target.value)}
                    rows={2}
                    className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>
              ) : (
                <>
                  <div className="sm:col-span-2">
                    <label className="block text-[9px] text-zinc-500 uppercase mb-1">Audience Engagement Recap Summary</label>
                    <textarea 
                      required value={editRecapSummary} onChange={(e) => setEditRecapSummary(e.target.value)}
                      rows={2.5}
                      className="w-full px-3 py-2 bg-black/50 border border-zinc-905 border-zinc-900 rounded text-xs text-white font-sans leading-relaxed focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[9px] text-zinc-500 uppercase mb-1">Key Author Takeaways (Semi-colon separated ;)</label>
                    <input 
                      type="text" placeholder="Primary theme 1; Theme 2; Theme 3;"
                      value={editTakeaways} onChange={(e) => setEditTakeaways(e.target.value)}
                      className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[9px] text-zinc-500 uppercase mb-1">Memorable Author Quotes (Semi-colon separated ;)</label>
                    <input 
                      type="text" placeholder="Quote 1; Quote 2"
                      value={editQuotes} onChange={(e) => setEditQuotes(e.target.value)}
                      className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[9px] text-zinc-500 uppercase mb-1">Gilded chat reactions (Semi-colon separated ;)</label>
                    <input 
                      type="text" placeholder="Reaction 1; Reaction 2"
                      value={editReactions} onChange={(e) => setEditReactions(e.target.value)}
                      className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                </>
              )}

              {/* Cover Gradient/Upload for Editing */}
              <div className="sm:col-span-2 text-xs font-mono">
                <label className="block text-[9px] text-zinc-500 uppercase mb-1.5">Choose Cover Theme Style Profile</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <button
                    type="button"
                    onClick={() => setEditCoverStyle('from-slate-905 via-blue-955 to-slate-950 text-indigo-100 border-indigo-500/20')}
                    className={`px-2 py-2 rounded text-[9px] text-center uppercase border bg-zinc-950 cursor-pointer ${
                      editCoverStyle.includes('slate-905') ? 'text-amber-400 border-amber-500/40' : 'text-zinc-500 border-zinc-900'
                    }`}
                  >
                    Cosmic Blue
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditCoverStyle('from-zinc-900 via-stone-900 to-stone-955 text-amber-200 border-amber-600/25')}
                    className={`px-2 py-2 rounded text-[9px] text-center uppercase border bg-zinc-950 cursor-pointer ${
                      editCoverStyle.includes('stone-900') ? 'text-amber-400 border-amber-500/40' : 'text-zinc-505 border-zinc-900'
                    }`}
                  >
                    Ancient Gold
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditCoverStyle('from-neutral-900 via-rose-955 to-neutral-950 text-rose-200 border-rose-500/20')}
                    className={`px-2 py-2 rounded text-[9px] text-center uppercase border bg-zinc-950 cursor-pointer ${
                      editCoverStyle.includes('rose-955') ? 'text-amber-400 border-amber-500/40' : 'text-zinc-505 border-zinc-900'
                    }`}
                  >
                    Velvet Crimson
                  </button>
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => document.getElementById('edit-cover-file-input')?.click()}
                      className={`w-full px-2 py-2 rounded text-[9px] text-center uppercase border bg-zinc-950 flex items-center justify-center space-x-1 cursor-pointer ${
                        editCoverStyle.startsWith('data:') || editCoverStyle.startsWith('http')
                          ? 'text-amber-400 border-amber-500/40 bg-amber-500/5'
                          : 'text-zinc-500 border-zinc-905'
                      }`}
                    >
                      {(editCoverStyle.startsWith('data:') || editCoverStyle.startsWith('http')) ? (
                        <span>✓ Custom Art</span>
                      ) : (
                        <span>📸 Upload File</span>
                      )}
                    </button>
                    <input 
                      id="edit-cover-file-input"
                      type="file"
                      accept="image/*"
                      onChange={handleEditImageUpload}
                      className="hidden"
                    />
                  </div>
                </div>

                {/* Edit Cover Preview container */}
                {(editCoverStyle.startsWith('data:') || editCoverStyle.startsWith('http')) && (
                  <div className="mt-2.5 p-3 bg-zinc-950/60 rounded border border-amber-500/10 flex items-center space-x-3 text-xs">
                    <img 
                      src={editCoverStyle} 
                      alt="Uploaded Cover Preview" 
                      className="w-10 h-14 object-cover rounded shadow border border-white/10"
                    />
                    <div className="text-[10px] space-y-0.5 font-sans">
                      <p className="text-zinc-300 font-semibold text-xs font-display">Custom Image Active</p>
                      <p className="text-zinc-[450] text-zinc-500 leading-normal">Aspect ratio 1:1.4 works best (standard book dimensions).</p>
                      <button 
                        type="button"
                        onClick={() => setEditCoverStyle('from-slate-905 via-blue-955 to-slate-950 text-indigo-100 border-indigo-500/20')}
                        className="text-rose-500 hover:underline text-[9px] uppercase font-mono tracking-wider cursor-pointer"
                      >
                        [Delete Custom Image]
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="sm:col-span-2 flex justify-end space-x-2 pt-4 border-t border-zinc-900">
                <button
                  type="button"
                  onClick={() => setEditingEvent(null)}
                  className="px-4 py-2 border border-zinc-800 rounded hover:text-white hover:bg-zinc-900 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-amber-500 text-gray-950 uppercase font-display text-xs font-bold tracking-wider rounded shadow hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer"
                >
                  Save and Publish Changes
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};

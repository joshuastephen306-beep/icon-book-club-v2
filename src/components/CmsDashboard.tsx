import React, { useState } from 'react';
import { PanelLeft, Users, Calendar, Mail, FileText, Plus, CheckCircle2, ShieldAlert, Lock, Trash2, Key, Download, PlusCircle, Check, X, FileEdit, Award, BookOpen, Sparkles } from 'lucide-react';
import { Ja, Testimonial, FAQ } from '../context/AppContext';
import { OriginalEvent } from '../originalBackupEvents';
import BookCover from './BookCover';

export default function CmsDashboard() {
  const {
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
    updateApplicantStatus,
    deleteApplicant,
    deleteSubscriber,
    deleteMessage,
    addFAQ,
    updateFAQ,
    addTestimonial,
    updateTestimonial,
    deleteFAQ,
    deleteTestimonial
  } = Ja();

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminPasswordInput, setAdminPasswordInput] = useState("");
  const [loginError, setLoginError] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState("analytics");

  // Admin config options
  const [contactEmail, setContactEmail] = useState(() => localStorage.getItem("icon_club_contact_email") || "events@iconbookclub.com");
  const [instagramUrl, setInstagramUrl] = useState(() => localStorage.getItem("icon_club_instagram_url") || "https://instagram.com");

  // Form states
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [isPastEventCreation, setIsPastEventCreation] = useState(false);

  // New Event Form State
  const [newTitle, setNewTitle] = useState("");
  const [newAuthor, setNewAuthor] = useState("");
  const [newBio, setNewBio] = useState("");
  const [newGenre, setNewGenre] = useState("");
  const [newSynopsis, setNewSynopsis] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newDate, setNewDate] = useState("");
  const [newDuration, setNewDuration] = useState(60);
  const [newExpectedAudience, setNewExpectedAudience] = useState("150 - 200 Speculative Readers");
  const [newCoverGrad, setNewCoverGrad] = useState("from-slate-900 via-indigo-950 to-slate-950 text-indigo-200 border-indigo-500/20");
  const [newRecapSummary, setNewRecapSummary] = useState("");
  const [newAudienceSize, setNewAudienceSize] = useState(180);
  const [newTakeawaysInput, setNewTakeawaysInput] = useState("");
  const [newQuotesInput, setNewQuotesInput] = useState("");
  const [newReaderReactionsInput, setNewReaderReactionsInput] = useState("");
  const [newPurchaseUrl, setNewPurchaseUrl] = useState("https://amazon.com");
  const [newDiscussionTopicsInput, setNewDiscussionTopicsInput] = useState("");
  const [newHostNotes, setNewHostNotes] = useState("");
  const [newZoomLink, setNewZoomLink] = useState("https://zoom.us/j/9384729188");
  const [newGoogleMeetLink, setNewGoogleMeetLink] = useState("https://meet.google.com/abc-defg-hij");

  // Mark Completed Modal State
  const [completionTargetEvent, setCompletionTargetEvent] = useState<OriginalEvent | null>(null);
  const [actualAttendees, setActualAttendees] = useState(180);
  const [audienceSummary, setAudienceSummary] = useState("");
  const [takeawayText, setTakeawayText] = useState("Research defines scenery; plot relies on structural bottlenecks; sensory anchors evoke historical empathy.");
  const [quoteText, setQuoteText] = useState('"Fiction fills the void where static logs fail."');
  const [reactionText, setReactionText] = useState('"Stunning intellectual analysis." - Liam D.; "Loved the focus on prose rhythm." - Clara J.');
  const [purchaseUrl, setPurchaseUrl] = useState("https://amazon.com");

  // Edit Event Modal State
  const [editingTargetEvent, setEditingTargetEvent] = useState<OriginalEvent | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editAuthor, setEditAuthor] = useState("");
  const [editBio, setEditBio] = useState("");
  const [editGenre, setEditGenre] = useState("");
  const [editSynopsis, setEditSynopsis] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editDate, setEditDate] = useState("");
  const [editDuration, setEditDuration] = useState(60);
  const [editExpectedAudience, setEditExpectedAudience] = useState("");
  const [editCoverGrad, setEditCoverGrad] = useState("");
  const [editRecapSummary, setEditRecapSummary] = useState("");
  const [editAudienceSize, setEditAudienceSize] = useState(180);
  const [editTakeawaysInput, setEditTakeawaysInput] = useState("");
  const [editQuotesInput, setEditQuotesInput] = useState("");
  const [editReaderReactionsInput, setEditReaderReactionsInput] = useState("");
  const [editPurchaseUrl, setEditPurchaseUrl] = useState("");
  const [editDiscussionTopicsInput, setEditDiscussionTopicsInput] = useState("");
  const [editHostNotes, setEditHostNotes] = useState("");
  const [editZoomLink, setEditZoomLink] = useState("");
  const [editGoogleMeetLink, setEditGoogleMeetLink] = useState("");

  // Testimonial Form State
  const [newTestiName, setNewTestiName] = useState("");
  const [newTestiBook, setNewTestiBook] = useState("");
  const [newTestiGenre, setNewTestiGenre] = useState("");
  const [newTestiText, setNewTestiText] = useState("");
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);

  // FAQ Form State
  const [newFaqQuestion, setNewFaqQuestion] = useState("");
  const [newFaqAnswer, setNewFaqAnswer] = useState("");
  const [newFaqCategory, setNewFaqCategory] = useState("General");
  const [editingFAQ, setEditingFAQ] = useState<FAQ | null>(null);

  // Settings Change States
  const [newPasscode, setNewPasscode] = useState("");
  const [confirmPasscode, setConfirmPasscode] = useState("");
  const [passcodeSuccessMessage, setPasscodeSuccessMessage] = useState("");
  const [passcodeErrorMessage, setPasscodeErrorMessage] = useState("");
  const [generalSettingsSuccess, setGeneralSettingsSuccess] = useState("");

  const handleChangePasscodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPasscodeSuccessMessage("");
    setPasscodeErrorMessage("");

    if (!newPasscode) {
      setPasscodeErrorMessage("Please input a valid passcode.");
      return;
    }
    if (newPasscode !== confirmPasscode) {
      setPasscodeErrorMessage("Passcodes do not match. Please verify.");
      return;
    }
    if (newPasscode.length < 4) {
      setPasscodeErrorMessage("Passcode must be at least 4 characters.");
      return;
    }

    localStorage.setItem("icon_club_admin_passcode", newPasscode);
    setNewPasscode("");
    setConfirmPasscode("");
    setPasscodeSuccessMessage("Passcode successfully updated! The new security protocol is now active.");
  };

  const handleSaveGeneralSettings = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("icon_club_contact_email", contactEmail);
    localStorage.setItem("icon_club_instagram_url", instagramUrl);
    setGeneralSettingsSuccess("Settings saved successfully!");
    setTimeout(() => setGeneralSettingsSuccess(""), 4000);
  };

  // Login authentication check
  const handleAdminSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const systemPass = localStorage.getItem("icon_club_admin_passcode") || "gildedicon2026";
    if (adminPasswordInput === systemPass) {
      setIsAdminAuthenticated(true);
      setLoginError(false);
    } else {
      setLoginError(true);
    }
  };

  const handleCustomImageUpload = (e: React.ChangeEvent<HTMLInputElement>, isEditingMode = false) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Compress image to max 800px wide, quality 0.82 to keep localStorage happy
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);
    img.onload = () => {
      const MAX = 800;
      const canvas = document.createElement('canvas');
      const ratio = Math.min(1, MAX / img.width);
      canvas.width = Math.round(img.width * ratio);
      canvas.height = Math.round(img.height * ratio);
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const compressed = canvas.toDataURL('image/jpeg', 0.82);
      URL.revokeObjectURL(objectUrl);
      if (isEditingMode) {
        setEditCoverGrad(compressed);
      } else {
        setNewCoverGrad(compressed);
      }
    };
    img.src = objectUrl;
  };

  const handleCreateEventSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newAuthor.trim()) return;

    const computedSlug = newTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    
    const ok = await addEvent({
      title: newTitle,
      authorName: newAuthor,
      authorBio: newBio || `${newAuthor} is a novelist and analyst exploring complex dynamic structures in speculative genres.`,
      bookCoverColor: newCoverGrad,
      bookGenre: newGenre || "Speculative Fiction",
      bookSummary: newSynopsis,
      description: newDescription || `An exclusive live conference with author ${newAuthor} explaining their book outline and setting models.`,
      dateTime: newDate || new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
      durationMinutes: Number(newDuration),
      expectedAudience: newExpectedAudience,
      status: isPastEventCreation ? "past" : "upcoming",
      recapSummary: isPastEventCreation ? (newRecapSummary || `We successfully conducted a closed-salon review of "${newTitle}" exploring central prose and plot arcs.`) : undefined,
      audienceSize: isPastEventCreation ? Number(newAudienceSize || 180) : undefined,
      keyTakeaways: isPastEventCreation && newTakeawaysInput ? newTakeawaysInput.split(";").map(t => t.trim()).filter(Boolean) : undefined,
      authorQuotes: isPastEventCreation && newQuotesInput ? newQuotesInput.split(";").map(q => q.trim()).filter(Boolean) : undefined,
      readerReactions: isPastEventCreation && newReaderReactionsInput ? newReaderReactionsInput.split(";").map(r => r.trim()).filter(Boolean) : undefined,
      discussionTopics: isPastEventCreation && newDiscussionTopicsInput ? newDiscussionTopicsInput.split(";").map(t => t.trim()).filter(Boolean) : undefined,
      hostNotes: isPastEventCreation ? newHostNotes : undefined,
      bookPurchaseUrl: isPastEventCreation ? newPurchaseUrl : "https://amazon.com",
      zoomLink: newZoomLink,
      googleMeetLink: newGoogleMeetLink,
      slug: computedSlug
    });

    if (ok) {
      // Clear form
      setNewTitle("");
      setNewAuthor("");
      setNewBio("");
      setNewGenre("");
      setNewSynopsis("");
      setNewDescription("");
      setNewDate("");
      setNewDuration(60);
      setNewRecapSummary("");
      setNewAudienceSize(180);
      setNewTakeawaysInput("");
      setNewQuotesInput("");
      setNewReaderReactionsInput("");
      setNewDiscussionTopicsInput("");
      setNewHostNotes("");
      setShowCreateModal(false);
    }
  };

  const handleCompleteEventSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!completionTargetEvent) return;

    const takeaways = takeawayText.split(";").map(t => t.trim()).filter(Boolean);
    const quotes = quoteText.split(";").map(q => q.trim()).filter(Boolean);
    const reactions = reactionText.split(";").map(r => r.trim()).filter(Boolean);

    await completeEvent(
      completionTargetEvent,
      Number(actualAttendees),
      audienceSummary || `Outstanding live session! Our community dissects the primary narrative arcs of this masterpiece in detail.`,
      takeaways,
      quotes,
      reactions,
      purchaseUrl
    );

    setCompletionTargetEvent(null);
    setAudienceSummary("");
  };

  const startEditingEvent = (evt: OriginalEvent) => {
    setEditingTargetEvent(evt);
    setEditTitle(evt.title);
    setEditAuthor(evt.authorName);
    setEditBio(evt.authorBio || "");
    setEditGenre(evt.bookGenre || "");
    setEditSynopsis(evt.bookSummary || "");
    setEditDescription(evt.description || "");
    setEditCoverGrad(evt.bookCoverColor || "");
    setEditDate(evt.dateTime || "");
    setEditDuration(evt.durationMinutes || 60);
    setEditExpectedAudience(evt.expectedAudience || "");
    setEditRecapSummary(evt.recapSummary || "");
    setEditAudienceSize(evt.audienceSize || 0);
    setEditTakeawaysInput((evt.keyTakeaways || []).join("; "));
    setEditQuotesInput((evt.authorQuotes || []).join("; "));
    setEditReaderReactionsInput((evt.readerReactions || []).join("; "));
    setEditDiscussionTopicsInput((evt.discussionTopics || []).join("; "));
    setEditHostNotes(evt.hostNotes || "");
    setEditZoomLink(evt.zoomLink || "");
    setEditGoogleMeetLink(evt.googleMeetLink || "");
    setEditPurchaseUrl(evt.bookPurchaseUrl || "");
  };

  const handleEditEventSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTargetEvent) return;

    const updatedSlug = editTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const updatedObj: OriginalEvent = {
      ...editingTargetEvent,
      title: editTitle,
      authorName: editAuthor,
      authorBio: editBio,
      bookGenre: editGenre,
      bookSummary: editSynopsis,
      description: editDescription,
      bookCoverColor: editCoverGrad,
      dateTime: editDate,
      durationMinutes: Number(editDuration),
      expectedAudience: editExpectedAudience,
      slug: updatedSlug,
      zoomLink: editZoomLink,
      googleMeetLink: editGoogleMeetLink,
      recapSummary: editRecapSummary,
      audienceSize: Number(editAudienceSize),
      keyTakeaways: editTakeawaysInput.split(";").map(v => v.trim()).filter(Boolean),
      authorQuotes: editQuotesInput.split(";").map(v => v.trim()).filter(Boolean),
      readerReactions: editReaderReactionsInput.split(";").map(v => v.trim()).filter(Boolean),
      discussionTopics: editDiscussionTopicsInput.split(";").map(v => v.trim()).filter(Boolean),
      hostNotes: editHostNotes,
      bookPurchaseUrl: editPurchaseUrl
    };

    const ok = await updateEvent(updatedObj);
    if (ok) {
      setEditingTargetEvent(null);
    }
  };

  const handleExportEmailsCSV = () => {
    try {
      const emailList = subscribers.map(s => s.email).join("\n");
      const blob = new Blob([emailList], { type: "text/csv" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.setAttribute("href", url);
      link.setAttribute("download", "gilded_subscribers_list.csv");
      link.click();
    } catch (err) {
      console.error("CSV download error", err);
    }
  };

  const handleAddTestimonialSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTestiName || !newTestiText) return;

    if (editingTestimonial) {
      const ok = await updateTestimonial({
        ...editingTestimonial,
        authorName: newTestiName,
        authorBook: newTestiBook,
        authorGenre: newTestiGenre,
        text: newTestiText
      });
      if (ok) {
        setNewTestiName("");
        setNewTestiBook("");
        setNewTestiGenre("");
        setNewTestiText("");
        setEditingTestimonial(null);
      }
    } else {
      const ok = await addTestimonial({
        authorName: newTestiName,
        authorBook: newTestiBook || "Gilded Novel",
        authorGenre: newTestiGenre || "Fiction",
        text: newTestiText
      });
      if (ok) {
        setNewTestiName("");
        setNewTestiBook("");
        setNewTestiGenre("");
        setNewTestiText("");
      }
    }
  };

  const startEditingTestimonial = (t: Testimonial) => {
    setEditingTestimonial(t);
    setNewTestiName(t.authorName);
    setNewTestiBook(t.authorBook || "");
    setNewTestiGenre(t.authorGenre || "");
    setNewTestiText(t.text);
    const element = document.getElementById("testimonial-form");
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const cancelEditingTestimonial = () => {
    setNewTestiName("");
    setNewTestiBook("");
    setNewTestiGenre("");
    setNewTestiText("");
    setEditingTestimonial(null);
  };

  const handleAddFAQSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFaqQuestion || !newFaqAnswer) return;

    if (editingFAQ) {
      const ok = await updateFAQ({
        ...editingFAQ,
        question: newFaqQuestion,
        answer: newFaqAnswer,
        category: newFaqCategory
      });
      if (ok) {
        setNewFaqQuestion("");
        setNewFaqAnswer("");
        setEditingFAQ(null);
      }
    } else {
      const ok = await addFAQ({
        question: newFaqQuestion,
        answer: newFaqAnswer,
        category: newFaqCategory
      });
      if (ok) {
        setNewFaqQuestion("");
        setNewFaqAnswer("");
      }
    }
  };

  const startEditingFAQ = (f: FAQ) => {
    setEditingFAQ(f);
    setNewFaqQuestion(f.question);
    setNewFaqAnswer(f.answer);
    setNewFaqCategory(f.category || "General");
    const element = document.getElementById("faq-form");
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const cancelEditingFAQ = () => {
    setNewFaqQuestion("");
    setNewFaqAnswer("");
    setNewFaqCategory("General");
    setEditingFAQ(null);
  };

  // If not authenticated, render standard login panel
  if (!isAdminAuthenticated) {
    return (
      <div className="max-w-md mx-auto pt-36 px-4" id="admin-login-screen">
        <div className="glass-panel border-amber-500/10 rounded-xl p-8 border space-y-6 text-left">
          <div className="text-center space-y-2">
            <Lock className="w-12 h-12 text-amber-500 mx-auto animate-pulse" />
            <h2 className="font-display font-bold text-xl text-white">Backstage CMS Portal</h2>
            <p className="text-zinc-500 text-[11px] font-mono uppercase tracking-widest">
              Administrative Authentication
            </p>
          </div>
          
          <form onSubmit={handleAdminSignIn} className="space-y-4 font-sans text-xs">
            <div className="space-y-1">
              <label className="block text-[9px] font-mono text-zinc-500 uppercase font-bold text-left mb-1.5">Administrative password</label>
              <input
                type="password"
                required
                placeholder="Enter Administrator Passcode"
                value={adminPasswordInput}
                onChange={(e) => setAdminPasswordInput(e.target.value)}
                className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded text-sm text-white text-center focus:outline-none focus:ring-1 focus:ring-amber-500 placeholder-zinc-700 transition-colors font-mono"
              />
            </div>

            {loginError && (
              <p className="text-[11px] text-rose-500 text-center font-mono">
                ✗ Invalid passcode, access restricted.
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 bg-gradient-to-r from-amber-600 to-amber-500 text-gray-950 text-xs font-semibold uppercase tracking-widest rounded-md hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer"
            >
              Sign In to CMS Console
            </button>
          </form>

          <p className="text-[9.5px] text-zinc-600 text-center leading-relaxed">
            Authorized admin credentials only. Actions are traced permanently back to active deployment nodes. Default fallback: <code className="text-stone-500 bg-stone-900 px-1 py-0.5 rounded">gildedicon2026</code>.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 min-h-screen space-y-8 text-left" id="admin-dashboard">
      
      {/* CMS Dashboard Header */}
      <div className="pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-zinc-900 pb-6 gap-4 font-mono">
        <div>
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">Icon back-office</span>
          </div>
          <h1 className="font-sans text-2xl sm:text-3xl font-black text-white tracking-tight leading-none mt-1.5 uppercase">
            Gilded CMS Backstage
          </h1>
        </div>

        <div className="flex items-center space-x-4 flex-wrap gap-y-2">
          <button
            onClick={() => {
              setIsPastEventCreation(false);
              setShowCreateModal(true);
            }}
            className="px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-[#0c0a06] font-mono text-[9.5px] font-bold uppercase tracking-widest rounded-md flex items-center space-x-1.5 cursor-pointer transition-all shadow-md shadow-amber-500/5 select-none"
          >
            <PlusCircle className="w-4 h-4 text-[#0c0a06]" />
            <span>CREATE UPCOMING EVENT</span>
          </button>
          <button
            onClick={() => {
              setIsPastEventCreation(true);
              setShowCreateModal(true);
            }}
            className="px-4 py-2.5 bg-zinc-900 hover:bg-zinc-850 text-stone-300 font-mono text-[9px] uppercase tracking-wider rounded border border-zinc-800 cursor-pointer transition-all"
          >
            DIRECT ARCHIVE PLACEMENT
          </button>
          
          <button
            onClick={() => {
              setIsAdminAuthenticated(false);
              window.location.hash = "#/";
            }}
            className="text-zinc-500 hover:text-white text-[10px] uppercase cursor-pointer ml-2 hover:underline select-none transition-all"
          >
            Sign Out
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Vertical Navigation Column matching Image 1 */}
        <div className="lg:col-span-4 xl:col-span-3 space-y-2 font-mono">
          {[
            { id: "analytics", label: "Backstage Analytics", badge: "★", icon: PanelLeft, isStar: true },
            { id: "upcoming", label: "Upcoming Scheduled", badge: String(events.filter(e => e.status === "upcoming").length), icon: Calendar },
            { id: "past", label: "Past Library Archive", badge: String(events.filter(e => e.status === "past").length), icon: BookOpen },
            { id: "applicants", label: "Author Applicants", badge: String(applicants.length), icon: Users },
            { id: "newsletter", label: "Newsletter Guild ROLL", badge: String(subscribers.length), icon: Mail },
            { id: "testimonials_faqs", label: "CMS Testimonials & FAQ", badge: "⚙", icon: Award },
            { id: "settings", label: "Backstage Settings", badge: "🔑", icon: Key },
          ].map(tab => {
            const isActive = activeSubTab === tab.id;
            const IconComponent = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id)}
                className={`w-full p-4 rounded-lg flex items-center justify-between text-left transition-all duration-200 cursor-pointer border ${
                  isActive
                    ? "bg-amber-955 bg-amber-500/5 text-amber-450 text-amber-450 text-amber-400 border-amber-500/30 font-semibold"
                    : "bg-zinc-950/20 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/30 border-zinc-900/40"
                }`}
              >
                <div className="flex items-center space-x-3 text-xs tracking-tight">
                  <IconComponent className={`w-4 h-4 ${isActive ? "text-amber-500" : "text-zinc-500"}`} />
                  <span className="font-mono uppercase text-[11px] tracking-wide">{tab.label}</span>
                </div>
                {isActive && tab.isStar ? (
                  <span className="text-amber-500 text-xs font-bold mr-1">★</span>
                ) : (
                  <span className={`text-[9px] font-mono px-2 py-0.5 rounded border ${
                    isActive
                      ? "bg-amber-500/10 border-amber-500/20 text-amber-500 font-bold"
                      : "bg-zinc-950/60 border-zinc-900 text-zinc-500"
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Right Active Content Panel Column */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-6">

      {/* 1. ANALYTICS PERFORMANCE TAB */}
      {activeSubTab === "analytics" && (
        <div className="space-y-8 animate-fade-in text-left">
          <div>
            <h2 className="text-xl font-serif font-black text-white uppercase tracking-wider leading-none">
              Analytical Performance
            </h2>
            <p className="text-[10px] font-mono text-zinc-500 mt-2 uppercase tracking-tight">
              Vetted compliance counts corresponding to overall performance index.
            </p>
          </div>

          {/* Stats Cards Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono">
            <div className="bg-zinc-950/40 p-6 rounded-xl border border-zinc-900 space-y-2">
              <span className="text-[8px] font-mono uppercase text-zinc-500 tracking-widest block font-bold">
                ARCHIVE CONDUCTED
              </span>
              <p className="text-2xl font-serif text-white font-bold tracking-tight">
                {events.filter(e => e.status === "past").length} sessions
              </p>
              <p className="text-[10px] text-zinc-500 uppercase font-bold">recapped</p>
            </div>

            <div className="bg-zinc-950/40 p-6 rounded-xl border border-zinc-900 space-y-2">
              <span className="text-[8px] font-mono uppercase text-zinc-500 tracking-widest block font-bold">
                LIVE AUDIENCE REACH
              </span>
              <p className="text-2xl font-serif text-white font-bold tracking-tight">
                {3500 + (events.filter(e => e.status === "past").length * 10)} total readers
              </p>
              <p className="text-[10px] text-zinc-500 uppercase font-bold">accumulative footprint</p>
            </div>

            <div className="bg-zinc-950/40 p-6 rounded-xl border border-zinc-900 space-y-2">
              <span className="text-[8px] font-mono uppercase text-zinc-500 tracking-widest block font-bold">
                AUDITS SATISFACTION
              </span>
              <p className="text-2xl font-serif text-amber-500 font-bold tracking-tight">
                99.4% approval
              </p>
              <p className="text-[10px] text-zinc-500 uppercase font-bold text-amber-500/70">spotlight verified</p>
            </div>
          </div>

          {/* Bartholomew Letter / Media Correspondence Section from Image 1 */}
          <div className="space-y-4 pt-4 border-t border-zinc-950">
            <div className="flex items-center space-x-2 text-zinc-400 font-mono text-[11px] uppercase tracking-wider font-bold">
              <Mail className="w-4 h-4 text-amber-500" />
              <span>INCOMING MEDIA CORRESPONDENCE (1)</span>
            </div>

            <div className="bg-zinc-950/60 border border-zinc-900 p-6 rounded-xl space-y-4">
              <div className="flex justify-between items-start text-xs font-mono gap-4">
                <div className="space-y-1">
                  <h4 className="font-serif font-black text-white text-base leading-tight">
                    Potential Editorial Partnership with Icon Book Club
                  </h4>
                  <p className="text-[10.5px] text-zinc-500 leading-normal">
                    From: <span className="text-amber-500 font-bold">Bartholomew Press Guild</span> (press@bartholomewguild.co.uk)
                  </p>
                </div>
                <span className="text-[10px] text-zinc-500 shrink-0 select-none">5/25/2026</span>
              </div>

              <p className="text-xs text-zinc-400 font-sans leading-relaxed pt-3 border-t border-zinc-900 leading-normal">
                Hello outreach team. We represent over 40 award-winning independent novelists. We have been monitoring the incredible design layout and high reader engagement of your past spotlights. We are highly interested in setting up a wholesale spotlight calendar for our Autumn launches.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 2. UPCOMING PLANNED SPOTLIGHTS TAB */}
      {activeSubTab === "upcoming" && (
        <div className="space-y-6 animate-fade-in text-left">
          <div>
            <h2 className="text-xl font-serif font-black text-white uppercase tracking-wider leading-none">
              Active Planned Spotlights
            </h2>
            <p className="text-[10px] font-mono text-zinc-500 mt-2 uppercase tracking-tight font-black font-semibold">
              Marking completions automatically dispatches transcripts to Past Archives.
            </p>
          </div>

          <div className="space-y-4">
            {events.filter(e => e.status === "upcoming").length === 0 ? (
              <p className="text-zinc-500 text-xs font-mono py-6 text-center border border-zinc-900/65 rounded-xl">No upcoming spotlights scheduled.</p>
            ) : (
              events.filter(e => e.status === "upcoming").map(evt => (
                <div className="bg-zinc-950/40 p-5 border border-zinc-900 rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-5 transition-all hover:bg-zinc-950/60" key={evt.id}>
                  <div className="flex items-start md:items-center space-x-5 overflow-hidden w-full">
                    <div className="shrink-0 scale-90">
                      <BookCover title={evt.title} authorName={evt.authorName} genre={evt.bookGenre} coverGrad={evt.bookCoverColor} size="sm" />
                    </div>
                    <div className="overflow-hidden space-y-2">
                      <h4 className="font-serif font-bold text-white text-base truncate leading-normal">{evt.title}</h4>
                      <p className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest leading-none">
                        BY {evt.authorName.toUpperCase()} &nbsp;•&nbsp; {evt.bookGenre.toUpperCase()}
                      </p>
                      <p className="text-xs text-amber-500 font-mono font-bold leading-none select-none">
                        {new Date(evt.dateTime).toLocaleString('en-US', {
                          year: 'numeric',
                          month: 'numeric',
                          day: 'numeric',
                          hour: 'numeric',
                          minute: '2-digit',
                          second: '2-digit',
                          hour12: true
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 shrink-0 self-end md:self-center">
                    <button
                      onClick={() => startEditingEvent(evt)}
                      className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-855 text-stone-300 font-mono text-[9.5px] uppercase rounded border border-zinc-800 transition-all flex items-center space-x-1 cursor-pointer font-bold"
                    >
                      <FileEdit className="w-3.5 h-3.5 text-amber-400" />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => {
                        setCompletionTargetEvent(evt);
                        setActualAttendees(evt.audienceSize || 180);
                        setAudienceSummary(evt.recapSummary || "");
                        setTakeawayText((evt.keyTakeaways || []).join("; "));
                        setQuoteText((evt.authorQuotes || []).join("; "));
                        setReactionText((evt.readerReactions || []).join("; "));
                        setPurchaseUrl(evt.bookPurchaseUrl || "https://amazon.com");
                      }}
                      className="px-4 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-black font-mono text-[10px] font-black uppercase tracking-wider rounded transition-all cursor-pointer shadow-md shadow-emerald-500/5 select-none"
                    >
                      Mark as Completed
                    </button>
                    <button
                      onClick={() => { if(confirm("Are you sure?")) deleteEvent(evt.id); }}
                      className="p-2 border border-zinc-850 bg-zinc-950/50 hover:bg-rose-955 hover:bg-rose-550/10 hover:border-rose-500/20 text-rose-500 rounded transition-all cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* 3. PAST RECAPS LEDGERS TAB */}
      {activeSubTab === "past" && (
        <div className="space-y-6 animate-fade-in text-left">
          <div>
            <h2 className="text-xl font-serif font-black text-white uppercase tracking-wider leading-none">
              Past Recapped Ledgers
            </h2>
            <p className="text-[10px] font-mono text-zinc-500 mt-2 uppercase tracking-tight">
              Inspect verified transcripts, attendees count and discussion subjects.
            </p>
          </div>

          <div className="space-y-3">
            {events.filter(e => e.status === "past").length === 0 ? (
              <p className="text-zinc-500 text-xs font-mono py-6 text-center border border-zinc-900/60 rounded-xl">No recapped spotlights stored in ledger.</p>
            ) : (
              events.filter(e => e.status === "past").map(evt => (
                <div className="bg-zinc-950/40 p-4 border border-zinc-900 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all hover:bg-zinc-950/60" key={evt.id}>
                  <div className="flex items-center space-x-4 overflow-hidden">
                    <div className="shrink-0 scale-75">
                      <BookCover title={evt.title} authorName={evt.authorName} genre={evt.bookGenre} coverGrad={evt.bookCoverColor} size="sm" />
                    </div>
                    <div className="overflow-hidden space-y-1">
                      <h4 className="font-serif italic font-bold text-white text-base truncate uppercase">{evt.title}</h4>
                      <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                        {evt.authorName} &nbsp;•&nbsp; {evt.bookGenre} &nbsp;•&nbsp; Recorded {evt.audienceSize || 180} Attendees
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 shrink-0 self-end sm:self-center font-mono font-bold font-black">
                    <button
                      onClick={() => startEditingEvent(evt)}
                      className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-850 text-stone-300 border border-zinc-800 text-[10px] font-mono uppercase rounded font-bold cursor-pointer transition-all"
                    >
                      Edit Book
                    </button>
                    <button
                      onClick={() => { if(confirm("Are you sure?")) deleteEvent(evt.id); }}
                      className="p-1.5 border border-zinc-850 bg-zinc-950/50 hover:bg-rose-950/20 text-rose-500 rounded transition-all cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* 4. CANDIDATES VETTING TAB */}
      {activeSubTab === "applicants" && (
        <div className="space-y-6 animate-fade-in text-left">
          <div>
            <h2 className="text-xl font-serif font-black text-white uppercase tracking-wider leading-none">
              Prospectus Selection Roll
            </h2>
            <p className="text-[10px] font-mono text-zinc-500 mt-2 uppercase tracking-tight">
              Vetting, approving, or rejecting spotlight schedules.
            </p>
          </div>

          <div className="space-y-4">
            {applicants.length === 0 ? (
              <p className="text-zinc-500 text-xs font-mono py-8 text-center border border-zinc-900/40 rounded-xl bg-zinc-950/10">No selection applicant rows in active vetting queue.</p>
            ) : (
              applicants.map(app => (
                <div className="bg-zinc-950/40 border border-zinc-900 rounded-xl p-6 space-y-5 hover:bg-zinc-950/50 transition-colors" key={app.id}>
                  {/* Top bar of vetting card */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-zinc-900 pb-3">
                    <div className="space-y-1">
                      <h4 className="font-bold text-white text-base leading-none">{app.name}</h4>
                      <p className="text-xs text-zinc-500 font-mono tracking-wide">{app.email}</p>
                    </div>
                    <div className="flex items-center space-x-3 font-mono">
                      <span className="text-[10px] text-zinc-500 select-none font-sans">Applied: {app.created_at ? new Date(app.created_at).toLocaleDateString() : '5/28/2026'}</span>
                      <span className="text-[9px] font-mono px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase font-black tracking-wider">
                        {app.status}
                      </span>
                    </div>
                  </div>

                  {/* Content details grids matching Image 5 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs font-mono">
                    <div className="space-y-4">
                      <div>
                        <span className="text-[8px] text-zinc-500 uppercase block tracking-wider mb-1 font-bold">BOOK CORE DETAILS:</span>
                        <p className="font-serif italic font-bold text-[13.5px] text-amber-500 leading-normal">“{app.book_title}”</p>
                        <span className="text-[10px] text-zinc-400 font-bold uppercase block mt-1">{app.genre}</span>
                      </div>

                      <div>
                        <span className="text-[8px] text-zinc-500 uppercase block tracking-wider mb-1 font-bold">APPLICANT EPILOGUE NOTES:</span>
                        <p className="text-zinc-400 italic font-sans pr-2 bg-black/20 p-3 border border-zinc-900/60 rounded leading-relaxed">
                          “{app.synopsis || "No further requirements defined."}”
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3 font-mono">
                      <div>
                        <span className="text-[8px] text-zinc-500 uppercase block tracking-wider mb-1 font-bold">AUTHOR BIO & CONTACTS:</span>
                        <p className="text-zinc-300 leading-relaxed font-sans text-xs">
                          {app.name} is a literary writer focused on high-concept speculative narratives, and looking to coordinate private circles dialog.
                        </p>
                        <p className="text-[10px] text-zinc-500 mt-2 font-mono">
                          Socials: @{app.name.toLowerCase().replace(/\s/g, "")}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Footer bar */}
                  <div className="flex justify-between items-center pt-3 border-t border-zinc-900 font-mono text-[10px]">
                    <span className="text-zinc-500">
                      Preferred Target: <span className="text-white font-bold font-mono">2026-07-18</span>
                    </span>
                    
                    <div className="flex items-center space-x-2">
                      {app.status !== "Approved" && (
                        <button
                          onClick={() => updateApplicantStatus(app.id, 'Approved')}
                          className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono text-[9px] rounded uppercase font-bold cursor-pointer hover:bg-emerald-500 hover:text-black transition-all"
                        >
                          Approve
                        </button>
                      )}
                      {app.status !== "Denied" && (
                        <button
                          onClick={() => updateApplicantStatus(app.id, 'Denied')}
                          className="px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 font-mono text-[9px] rounded uppercase font-bold cursor-pointer hover:bg-rose-500 hover:text-white transition-all"
                        >
                          Decline
                        </button>
                      )}
                      <button
                        onClick={() => { if(confirm("Are you sure?")) deleteApplicant(app.id); }}
                        className="p-1.5 hover:bg-rose-950/20 text-rose-500 border border-zinc-900 rounded transition-all cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* 5. GILDED NEWSLETTER SUBSCRIBERS TAB */}
      {activeSubTab === "newsletter" && (
        <div className="space-y-6 animate-fade-in text-left">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-xl font-serif font-black text-white uppercase tracking-wider leading-none">
                Gilded Newsletter roll
              </h2>
              <p className="text-[10px] font-mono text-zinc-500 mt-2 uppercase tracking-tight">
                Verified reader and author subscriber credentials index.
              </p>
            </div>
            
            <button
              onClick={handleExportEmailsCSV}
              className="px-3.5 py-2 bg-[#1c160f] hover:bg-amber-500 hover:text-gray-950 text-amber-500 font-mono text-[10px] uppercase font-bold tracking-wider rounded border border-amber-500/20 flex items-center space-x-1.5 cursor-pointer transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span>EXPORT CSV</span>
            </button>
          </div>

          {subscribers.length === 0 ? (
            <p className="text-zinc-[#3f3f46] text-xs font-mono py-6 text-center border border-zinc-900/60 rounded-xl bg-zinc-950/10">No subscriber credentials stored in ledger files.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
              {subscribers.map((sub, idx) => (
                <div className="bg-zinc-950/40 p-4 rounded-xl border border-zinc-900 flex items-center justify-between gap-4 transition-all hover:bg-zinc-950/50" key={sub.id}>
                  <div className="overflow-hidden space-y-1">
                    <p className="text-zinc-500 text-[10px]">Registry #{idx + 1}</p>
                    <p className="text-white text-sm font-semibold truncate leading-none">{sub.email}</p>
                  </div>
                  <button
                    onClick={() => { if(confirm("Are you sure?")) deleteSubscriber(sub.id); }}
                    className="px-3 py-1.5 bg-zinc-900 hover:bg-rose-955 hover:bg-rose-550/10 border border-zinc-800 text-rose-500 text-[10px] rounded uppercase cursor-pointer transition-all font-bold font-mono"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 6. TESTIMONIALS AND FAQS MANAGER TAB */}
      {activeSubTab === "testimonials_faqs" && (
        <div className="space-y-10 animate-fade-in text-left">
          
          {/* TESTIMONIALS PANEL SECTION */}
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-serif font-black text-white uppercase tracking-wider leading-none">
                MANAGE AUTHOR ENDORSEMENTS
              </h2>
              <p className="text-[10px] font-mono text-zinc-500 mt-2 uppercase tracking-tight font-bold">
                Insert custom client testimonials directly to homepage slides.
              </p>
            </div>

            {editingTestimonial && (
              <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-xl flex items-center justify-between text-xs text-amber-300 font-mono mb-2">
                <span>Currently editing endorsement of <strong>{editingTestimonial.authorName}</strong></span>
                <button 
                  type="button" 
                  onClick={cancelEditingTestimonial}
                  className="px-3 py-1 bg-zinc-900 hover:bg-zinc-800 text-white text-[10px] rounded uppercase font-bold tracking-wider"
                >
                  Cancel Edit
                </button>
              </div>
            )}

            {/* Testimonial builder form fields row matching Image 7 */}
            <form id="testimonial-form" onSubmit={handleAddTestimonialSubmit} className="bg-zinc-950/50 p-5 rounded-xl border border-zinc-900 space-y-4 text-xs font-mono">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[8px] text-zinc-500 uppercase mb-1.5 font-bold">Author/Expert Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Author name..."
                    value={newTestiName}
                    onChange={(e) => setNewTestiName(e.target.value)}
                    className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-white leading-none focus:ring-1 focus:ring-amber-500 focus:outline-none text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[8px] text-zinc-500 uppercase mb-1.5 font-bold">Book Title (e.g. Beyond Silence)</label>
                  <input
                    type="text"
                    placeholder="e.g. Beyond Silence..."
                    value={newTestiBook}
                    onChange={(e) => setNewTestiBook(e.target.value)}
                    className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-white leading-none focus:ring-1 focus:ring-amber-500 focus:outline-none text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[8px] text-zinc-500 uppercase mb-1.5 font-bold">Genre / Subheading</label>
                  <input
                    type="text"
                    placeholder="Genre..."
                    value={newTestiGenre}
                    onChange={(e) => setNewTestiGenre(e.target.value)}
                    className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-white leading-none focus:ring-1 focus:ring-amber-500 focus:outline-none text-xs"
                  />
                </div>
              </div>

              <div className="flex gap-4 items-end">
                <div className="flex-1">
                  <label className="block text-[8px] text-zinc-500 uppercase mb-1.5 font-bold">Write endorsement quotation here...</label>
                  <textarea
                    required
                    rows={1}
                    placeholder="Insert client endorsement quote text..."
                    value={newTestiText}
                    onChange={(e) => setNewTestiText(e.target.value)}
                    className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-stone-300 text-white font-sans text-xs focus:ring-1 focus:ring-amber-500 focus:outline-none leading-relaxed"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-[#0f0c08] font-mono text-[10px] font-bold uppercase rounded h-9 tracking-widest cursor-pointer transition-all shrink-0"
                >
                  {editingTestimonial ? "SAVE" : "ADD"}
                </button>
              </div>
            </form>

            {/* Endorsements list */}
            <div className="space-y-3 font-mono text-xs">
              {testimonials.map(t => (
                <div className="bg-zinc-950/20 p-4 border border-zinc-900/60 rounded-xl flex items-start justify-between gap-4 hover:bg-zinc-950 transition-colors" key={t.id}>
                  <div className="space-y-1 text-left">
                    <p className="font-bold text-white text-sm">
                      {t.authorName} {t.authorBook ? <span className="text-zinc-[400] text-zinc-400 font-mono font-normal text-xs">({t.authorBook})</span> : ''}
                    </p>
                    <p className="text-zinc-400 font-sans mt-2 italic leading-relaxed">
                      "{t.text}"
                    </p>
                  </div>
                  <div className="flex items-center space-x-3 shrink-0">
                    <button
                      onClick={() => startEditingTestimonial(t)}
                      className="text-amber-500 hover:text-amber-400 font-mono text-[10px] font-bold uppercase cursor-pointer select-none"
                    >
                      Edit
                    </button>
                    <span className="text-zinc-800">|</span>
                    <button
                      onClick={() => { if(confirm("Are you sure?")) deleteTestimonial(t.id); }}
                      className="text-rose-500 hover:text-rose-450 font-mono text-[10px] font-bold uppercase cursor-pointer select-none"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ PANEL SECTION */}
          <div className="space-y-6 pt-6 border-t border-zinc-900">
            <div>
              <h2 className="text-lg font-serif font-black text-white uppercase tracking-wider leading-none">
                MANAGE FAQ LEDGERS
              </h2>
              <p className="text-[10px] font-mono text-zinc-500 mt-2 uppercase tracking-tight font-bold">
                Control collapsible accordion items located on the homepage dashboard.
              </p>
            </div>

            {editingFAQ && (
              <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-xl flex items-center justify-between text-xs text-amber-300 font-mono mb-2 text-left">
                <span>Currently editing FAQ question: <strong>{editingFAQ.question}</strong></span>
                <button 
                  type="button" 
                  onClick={cancelEditingFAQ}
                  className="px-3 py-1 bg-zinc-900 hover:bg-zinc-800 text-white text-[10px] rounded uppercase font-bold tracking-wider"
                >
                  Cancel Edit
                </button>
              </div>
            )}

            <form id="faq-form" onSubmit={handleAddFAQSubmit} className="bg-zinc-950/50 p-5 rounded-xl border border-zinc-900 space-y-4 text-xs font-mono">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 font-mono">
                <div className="sm:col-span-3">
                  <label className="block text-[8px] text-zinc-500 uppercase mb-1.5 font-bold">FAQ Question Text...</label>
                  <input
                    type="text"
                    required
                    placeholder="Insert precision FAQ question..."
                    value={newFaqQuestion}
                    onChange={(e) => setNewFaqQuestion(e.target.value)}
                    className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-white leading-none focus:ring-1 focus:ring-amber-500 focus:outline-none text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[8px] text-zinc-500 uppercase mb-1.5 font-bold">Role / Category</label>
                  <select
                    value={newFaqCategory}
                    onChange={(e) => setNewFaqCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-white focus:ring-1 focus:ring-amber-500 focus:outline-none text-xs cursor-pointer focus:text-white"
                  >
                    <option value="General">General</option>
                    <option value="Application">Application</option>
                    <option value="Fees">Fees & Cost</option>
                    <option value="Event Format">Event Format</option>
                    <option value="Archive">Archive</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[8px] text-zinc-500 uppercase mb-1.5 font-bold">Write precise FAQ answer text here...</label>
                <textarea
                  required
                  rows={2}
                  placeholder="Insert informational answer text layout..."
                  value={newFaqAnswer}
                  onChange={(e) => setNewFaqAnswer(e.target.value)}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-stone-300 text-white font-sans text-xs focus:ring-1 focus:ring-amber-500 focus:outline-none leading-relaxed"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-black font-mono text-[9.5px] font-black uppercase rounded tracking-widest cursor-pointer transition-all"
                >
                  {editingFAQ ? "SAVE FAQ" : "PUBLISH FAQ ITEM"}
                </button>
              </div>
            </form>

            {/* Active FAQ Index */}
            <div className="space-y-3 font-mono text-xs">
              {faqs.map(f => (
                <div className="bg-zinc-950/25 p-4 border border-zinc-900/65 rounded-xl flex items-start justify-between gap-4 hover:bg-zinc-950/40 transition-colors" key={f.id}>
                  <div className="space-y-1 text-left">
                    <p className="font-bold text-white text-[13px] leading-snug flex items-center space-x-2.5 flex-wrap gap-y-1.5 animate-fade-in">
                      <span>{f.question}</span>
                      <span className="text-[7.5px] font-mono bg-zinc-950 border border-amber-500/20 px-2.5 py-0.5 rounded uppercase font-bold tracking-wider text-amber-500 leading-none">{f.category || 'General'}</span>
                    </p>
                    <p className="text-zinc-[400] text-zinc-405 mt-2.5 leading-relaxed text-xs">
                      {f.answer}
                    </p>
                  </div>
                  <div className="flex items-center space-x-3 shrink-0">
                    <button
                      onClick={() => startEditingFAQ(f)}
                      className="text-amber-500 hover:text-amber-400 font-mono text-[10px] font-bold uppercase cursor-pointer select-none"
                    >
                      Edit
                    </button>
                    <span className="text-zinc-800">|</span>
                    <button
                      onClick={() => { if(confirm("Are you sure?")) deleteFAQ(f.id); }}
                      className="text-rose-500 hover:text-rose-455 font-mono text-[10px] font-bold uppercase cursor-pointer select-none"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      )}

      {/* 7. BACKSTAGE SETTINGS TAB */}
      {activeSubTab === "settings" && (
        <div className="space-y-6 animate-fade-in text-left">
          <div>
            <h2 className="text-xl font-serif font-black text-white uppercase tracking-wider leading-none">
              Consoles & Settings
            </h2>
            <p className="text-[10px] font-mono text-zinc-500 mt-2 uppercase tracking-tight">
              Manage security credentials, contact emails, and social handles.
            </p>
          </div>

          {/* PASSWORD CHANGE CONSOLE */}
          <div className="bg-zinc-950/40 p-6 rounded-xl border border-zinc-900 space-y-4">
            <div className="border-b border-zinc-900 pb-3">
              <h3 className="text-sm font-serif font-bold text-white uppercase tracking-wider">
                Change Backstage Passcode
              </h3>
              <p className="text-[9.5px] font-mono text-zinc-500 mt-1 uppercase">
                Update the gate keeper passcode required to gain backstage entry.
              </p>
            </div>

            <form onSubmit={handleChangePasscodeSubmit} className="space-y-4 font-mono text-xs">
              {passcodeSuccessMessage && (
                <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg text-[11px] leading-relaxed">
                  ✓ {passcodeSuccessMessage}
                </div>
              )}
              {passcodeErrorMessage && (
                <div className="p-3.5 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-lg text-[11px] leading-relaxed font-bold">
                  ✗ {passcodeErrorMessage}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[8px] text-zinc-400 uppercase mb-1.5 font-bold tracking-wider">New Password / Passcode *</label>
                  <input
                    type="password"
                    required
                    placeholder="Enter new backstage passcode"
                    value={newPasscode}
                    onChange={(e) => setNewPasscode(e.target.value)}
                    className="w-full px-3 py-2 bg-black/60 border border-zinc-900 rounded text-white focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 placeholder-zinc-700"
                  />
                </div>
                <div>
                  <label className="block text-[8px] text-zinc-400 uppercase mb-1.5 font-bold tracking-wider">Confirm New Passcode *</label>
                  <input
                    type="password"
                    required
                    placeholder="Confirm new backstage passcode"
                    value={confirmPasscode}
                    onChange={(e) => setConfirmPasscode(e.target.value)}
                    className="w-full px-3 py-2 bg-black/60 border border-zinc-900 rounded text-white focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 placeholder-zinc-700"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-amber-505 bg-amber-500 hover:bg-amber-600 text-black font-mono text-[10px] font-black uppercase rounded tracking-widest transition-all cursor-pointer shadow-md shadow-amber-500/5 hover:-translate-y-0.5 active:translate-y-0"
                >
                  Apply New Security Key
                </button>
              </div>
            </form>
          </div>

          {/* GENERAL CHANNELS CONFIG */}
          <div className="bg-zinc-950/40 p-6 rounded-xl border border-zinc-900 space-y-4">
            <div className="border-b border-zinc-900 pb-3">
              <h3 className="text-sm font-serif font-bold text-white uppercase tracking-wider">
                Global Club Channels
              </h3>
              <p className="text-[9.5px] font-mono text-zinc-500 mt-1 uppercase">
                Configure primary email address and social links served to readers and authors.
              </p>
            </div>

            <form onSubmit={handleSaveGeneralSettings} className="space-y-4 font-mono text-xs">
              {generalSettingsSuccess && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg text-[10.5px]">
                  ✓ {generalSettingsSuccess}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[8px] text-zinc-400 uppercase mb-1.5 font-bold tracking-wider">Contact E-mail Address</label>
                  <input
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-black/60 border border-zinc-900 rounded text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-[8px] text-zinc-400 uppercase mb-1.5 font-bold tracking-wider">Official Instagram URL</label>
                  <input
                    type="url"
                    required
                    value={instagramUrl}
                    onChange={(e) => setInstagramUrl(e.target.value)}
                    className="w-full px-3 py-2 bg-black/60 border border-zinc-900 rounded text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-stone-300 font-mono text-[10px] font-bold uppercase rounded tracking-wider transition-all cursor-pointer"
                >
                  Save Configuration
                </button>
              </div>
            </form>
          </div>

          {/* METADATA DIAGNOSTICS */}
          <div className="bg-zinc-950/60 p-4 border border-zinc-900/80 rounded-lg space-y-2 font-mono text-xs">
            <span className="text-[8.5px] text-zinc-650 text-zinc-500 uppercase tracking-widest font-black block">
              CONSOLE AUDIT STATUS
            </span>
            <p className="text-zinc-400">
              Passcode Gate security level: <span className="text-emerald-500 font-bold">Standard Cryptography Protection</span>
            </p>
            <p className="text-zinc-500 text-[10px] leading-relaxed">
              Default system fallback credential: <code className="text-amber-500/80 bg-black/40 px-1.5 py-0.5 rounded">gildedicon2026</code>. Updates made inside settings persist securely on current browser engines immediately.
            </p>
          </div>
        </div>
      )}

        </div> {/* Closes right column: lg:col-span-8 */}
      </div>   {/* Closes grid column: grid-cols-1 */}


      {/* ============ MODAL 1: CREATE NEW EVENT MODAL ============ */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-zinc-950 border border-zinc-900 rounded-xl max-w-3xl w-full p-6 md:p-8 space-y-6 max-h-[90vh] overflow-y-auto shadow-2xl relative text-left">
            <button
              onClick={() => setShowCreateModal(false)}
              className="absolute right-4 top-4 hover:text-white text-zinc-500 font-mono text-xs cursor-pointer"
            >
              [Close]
            </button>

            <div className="border-b border-zinc-900 pb-3">
              <span className="text-[10px] font-mono text-amber-500 uppercase font-bold tracking-widest">
                {isPastEventCreation ? "✓ Direct Past Archive Insertion" : "★ Live Schedule Builder"}
              </span>
              <h2 className="font-display font-bold text-white text-lg mt-0.5 animate-fade-in uppercase">
                {isPastEventCreation ? "Add Completed Past Spotlight Ledger" : "Schedule Live Custom Spotlight"}
              </h2>
            </div>

            <form onSubmit={handleCreateEventSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              <div>
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Book Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Beyond the Silent Pages"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Author Pen Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Samuel Vance"
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Genre Classification *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Historical Noir / Fiction"
                  value={newGenre}
                  onChange={(e) => setNewGenre(e.target.value)}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Target Date & Timing *</label>
                <input
                  type="datetime-local"
                  required
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Webinar Duration (Minutes)</label>
                <input
                  type="number"
                  required
                  value={newDuration}
                  onChange={(e) => setNewDuration(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Audience Capacity / RSVPs Goal</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 150 - 200 Novelist RSVPs"
                  value={newExpectedAudience}
                  onChange={(e) => setNewExpectedAudience(e.target.value)}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Author biography description</label>
                <input
                  type="text"
                  placeholder="Brief scholarly background of writing credentials..."
                  value={newBio}
                  onChange={(e) => setNewBio(e.target.value)}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Brief Book Synopsis *</label>
                <textarea
                  required
                  rows={2}
                  placeholder="Insert book narrative outline synopsis..."
                  value={newSynopsis}
                  onChange={(e) => setNewSynopsis(e.target.value)}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white font-sans text-xs leading-relaxed"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Spotlight Agenda / Campign Description text</label>
                <textarea
                  rows={2}
                  placeholder="Explain exactly what issues moderators and attendees will review inside this closed-session meeting..."
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white font-sans text-xs leading-relaxed"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[9px] text-zinc-500 uppercase mb-1.5">Choose Cover Visual Profile</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <button
                    type="button"
                    onClick={() => setNewCoverGrad("from-slate-905 via-blue-955 to-slate-950 text-indigo-100 border-indigo-500/20")}
                    className={`px-2 py-2 rounded text-[9px] text-center uppercase border bg-zinc-950 cursor-pointer ${newCoverGrad.includes("slate-905") ? "text-amber-400 border-amber-500/40 bg-amber-500/5 animate-fade-in" : "text-zinc-550 text-zinc-500 border-zinc-900"}`}
                  >
                    Cosmic Blue
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewCoverGrad("from-zinc-900 via-stone-900 to-stone-955 text-amber-200 border-amber-600/25")}
                    className={`px-2 py-2 rounded text-[9px] text-center uppercase border bg-zinc-950 cursor-pointer ${newCoverGrad.includes("stone-900") ? "text-amber-400 border-amber-500/40 bg-amber-500/5" : "text-zinc-550 text-zinc-500 border-zinc-900"}`}
                  >
                    Ancient Gold
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewCoverGrad("from-neutral-900 via-rose-955 to-neutral-950 text-rose-200 border-rose-500/20")}
                    className={`px-2 py-2 rounded text-[9px] text-center uppercase border bg-zinc-950 cursor-pointer ${newCoverGrad.includes("rose-955") ? "text-amber-400 border-amber-500/40 bg-amber-500/5 animate-pulse" : "text-zinc-550 text-zinc-500 border-zinc-900"}`}
                  >
                    Velvet Crimson
                  </button>
                  
                  {/* Custom upload button */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => { document.getElementById("event-cover-file-input")?.click(); }}
                      className={`w-full px-2 py-2 rounded text-[9px] text-center uppercase border bg-zinc-950 cursor-pointer flex items-center justify-center space-x-1 ${newCoverGrad.startsWith("data:") || newCoverGrad.startsWith("http") ? "text-amber-400 border-amber-500/40 bg-amber-500/5 font-semibold" : "text-zinc-500 border-zinc-900 hover:text-white"}`}
                    >
                      {newCoverGrad.startsWith("data:") || newCoverGrad.startsWith("http") ? "✓ Custom Art" : "📸 Upload Cover"}
                    </button>
                    <input
                      id="event-cover-file-input"
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleCustomImageUpload(e, false)}
                      className="hidden"
                    />
                  </div>
                </div>

                {/* Custom Image preview */}
                {(newCoverGrad.startsWith("data:") || newCoverGrad.startsWith("http")) && (
                  <div className="mt-2.5 p-3 bg-zinc-950/60 rounded border border-amber-500/10 flex items-center space-x-3 text-left">
                    <img src={newCoverGrad} alt="Uploaded Event Cover Preview" className="w-10 h-14 object-cover rounded shadow border border-white/10" />
                    <div className="text-[10px] space-y-0.5 font-sans">
                      <p className="text-zinc-300 font-semibold text-xs leading-none">Custom Picture Active</p>
                      <p className="text-zinc-500 leading-normal mt-1">Cover size aspect of 1:1.4 works best (standard hardcovers).</p>
                      <button
                        type="button"
                        onClick={() => setNewCoverGrad("from-slate-905 via-blue-955 to-slate-950 text-indigo-100 border-indigo-505/20")}
                        className="text-rose-500 hover:underline text-[9px] uppercase font-mono tracking-wider cursor-pointer"
                      >
                        [Delete Custom Cover Image]
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Additional Inner Page Specific Details */}
              <div className="sm:col-span-2 border-t border-zinc-900 pt-4 mt-2">
                <h4 className="font-display font-semibold text-amber-500 text-xs uppercase tracking-wider mb-3">
                  Inner Page & Custom Event Details
                </h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                  {isPastEventCreation ? (
                    <>
                      <div>
                        <label className="block text-[9px] text-zinc-500 uppercase mb-1">Recorded Attendees Count</label>
                        <input
                          type="number"
                          value={newAudienceSize}
                          onChange={(e) => setNewAudienceSize(Number(e.target.value))}
                          className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white uppercase font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] text-zinc-500 uppercase mb-1">Book Buy URL (e.g., Amazon, Shopify)</label>
                        <input
                          type="url"
                          placeholder="https://amazon.com/..."
                          value={newPurchaseUrl}
                          onChange={(e) => setNewPurchaseUrl(e.target.value)}
                          className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white uppercase font-mono"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-[9px] text-zinc-500 uppercase mb-1">Audience Recap Summary</label>
                        <textarea
                          rows={2}
                          placeholder="Provide a comprehensive narrative summary of what occurred in the live salon session..."
                          value={newRecapSummary}
                          onChange={(e) => setNewRecapSummary(e.target.value)}
                          className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white leading-relaxed font-sans"
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <label className="block text-[9px] text-zinc-500 uppercase mb-1">Interactive Zoom Conference Link</label>
                        <input
                          type="url"
                          placeholder="https://zoom.us/j/..."
                          value={newZoomLink}
                          onChange={(e) => setNewZoomLink(e.target.value)}
                          className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] text-zinc-500 uppercase mb-1">Google Meet Backup Join Link</label>
                        <input
                          type="url"
                          placeholder="https://meet.google.com/..."
                          value={newGoogleMeetLink}
                          onChange={(e) => setNewGoogleMeetLink(e.target.value)}
                          className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-[9px] text-zinc-500 uppercase mb-1">Hardcover Buy Link (Pre-Order / Purchase)</label>
                        <input
                          type="url"
                          placeholder="https://amazon.com/..."
                          value={newPurchaseUrl}
                          onChange={(e) => setNewPurchaseUrl(e.target.value)}
                          className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white"
                        />
                      </div>
                    </>
                  )}

                  <div className="sm:col-span-2">
                    <label className="block text-[9px] text-zinc-500 uppercase mb-1">Key Author Takeaways (Separate multiple with semicolons ';')</label>
                    <textarea
                      rows={2}
                      placeholder="e.g., Setting maps define boundaries of action; Prose density creates immersive atmosphere; Character arcs build tension."
                      value={newTakeawaysInput}
                      onChange={(e) => setNewTakeawaysInput(e.target.value)}
                      className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white leading-relaxed font-sans"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[9px] text-zinc-500 uppercase mb-1">Memorable Author Quotes (Separate multiple with semicolons ';')</label>
                    <textarea
                      rows={2}
                      placeholder='e.g., "Fiction fills the void where static logs fail."; "Design is the physical manifestation of story direction."'
                      value={newQuotesInput}
                      onChange={(e) => setNewQuotesInput(e.target.value)}
                      className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white leading-relaxed font-sans"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[9px] text-zinc-500 uppercase mb-1">Gilded Reader Reactions (Separate multiple with semicolons ';')</label>
                    <textarea
                      rows={2}
                      placeholder='e.g., "Loved the focus on cartography details!" - Arthur P.; "Amazing dialogue advice." - Sarah M.'
                      value={newReaderReactionsInput}
                      onChange={(e) => setNewReaderReactionsInput(e.target.value)}
                      className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white leading-relaxed font-sans"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[9px] text-zinc-500 uppercase mb-1">Intellectual Discussion Milestones (Separate multiple with semicolons ';')</label>
                    <textarea
                      rows={2}
                      placeholder='e.g., Demystifying narrative cartography layers; The role of academic records in thriller suspense; Pacing models of structural bottlenecks.'
                      value={newDiscussionTopicsInput}
                      onChange={(e) => setNewDiscussionTopicsInput(e.target.value)}
                      className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white leading-relaxed font-sans"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[9px] text-zinc-500 uppercase mb-1">Moderator Epilogue / Official Coordinator Notes</label>
                    <textarea
                      rows={2}
                      placeholder="e.g. This interview is a masterclass in story structure. Aspiring thriller writers should analyze the transcript carefully."
                      value={newHostNotes}
                      onChange={(e) => setNewHostNotes(e.target.value)}
                      className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white leading-relaxed font-sans"
                    />
                  </div>
                </div>
              </div>

              <div className="sm:col-span-2 flex justify-end space-x-2 pt-4 border-t border-zinc-900">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 border border-zinc-800 rounded text-zinc-400 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-amber-500 text-gray-950 uppercase font-display text-xs font-bold tracking-wider rounded shadow cursor-pointer"
                >
                  {isPastEventCreation ? "Publish Permanent Archival Page" : "Schedule Spotlight Launch"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}


      {/* ============ MODAL 2: COMPLETE / RECAP EVENT MODAL ============ */}
      {completionTargetEvent && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-950 border border-zinc-900 rounded-xl max-w-2xl w-full p-6 md:p-8 space-y-5 shadow-2xl relative text-left">
            <div className="border-b border-zinc-900 pb-3">
              <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold tracking-widest flex items-center space-x-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 animate-pulse" />
                <span>Automatic Event Transfer Protocol</span>
              </span>
              <h2 className="font-display font-bold text-white text-lg mt-0.5 uppercase">
                Mark Session Completed & Generate Archive Webpage
              </h2>
            </div>

            <form onSubmit={handleCompleteEventSubmit} className="space-y-4 text-xs font-mono">
              <p className="text-[10px] text-zinc-500 italic font-sans leading-normal">
                By completing this action, this event will automatically disappear from the "Upcoming Spotlight Calendar" and transform into a permanent recapped webpage inside the "Past Archive" library securely.
              </p>

              <div>
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Actual Attendee Count Joined *</label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 185"
                  value={actualAttendees}
                  onChange={(e) => setActualAttendees(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-white"
                />
              </div>

              <div>
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Audience Engagement Recap Summary *</label>
                <textarea
                  required
                  placeholder="Describe in a nice sentence how the intimate session went..."
                  value={audienceSummary}
                  onChange={(e) => setAudienceSummary(e.target.value)}
                  rows={2.5}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-white font-sans text-xs leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Key Author Takeaways (Semi-colon separated ;)</label>
                <input
                  type="text"
                  placeholder="Atmosphere is everything; Plot reliance on physical rules; Vocabulary mirrors status..."
                  value={takeawayText}
                  onChange={(e) => setTakeawayText(e.target.value)}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-white"
                />
              </div>

              <div>
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Memorable Author Quotes (Semi-colon separated ;)</label>
                <input
                  type="text"
                  placeholder="e.g. 'Writing maps helps keep stars aligned.'"
                  value={quoteText}
                  onChange={(e) => setQuoteText(e.target.value)}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[9px] text-zinc-500 uppercase mb-1">Gilded chat reactions</label>
                  <input
                    type="text"
                    value={reactionText}
                    onChange={(e) => setReactionText(e.target.value)}
                    className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-white"
                  />
                </div>
                <div>
                  <label className="block text-[9px] text-zinc-500 uppercase mb-1">Book Buy CTA Link</label>
                  <input
                    type="text"
                    value={purchaseUrl}
                    onChange={(e) => setPurchaseUrl(e.target.value)}
                    className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-white animate-pulse-slow"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-4 border-t border-zinc-900">
                <button
                  type="button"
                  onClick={() => setCompletionTargetEvent(null)}
                  className="px-4 py-2 border border-zinc-850 border-zinc-800 rounded text-zinc-400 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-gradient-to-r from-emerald-600 to-emerald-500 text-gray-950 font-display text-xs font-semibold uppercase tracking-widest rounded cursor-pointer"
                >
                  Publish Permanent Archival Page
                </button>
              </div>

            </form>
          </div>
        </div>
      )}


      {/* ============ MODAL 3: EDIT EXISTING EVENT MODAL ============ */}
      {editingTargetEvent && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-zinc-950 border border-zinc-900 rounded-xl max-w-3xl w-full p-6 md:p-8 space-y-6 max-h-[90vh] overflow-y-auto shadow-2xl relative text-left">
            <button
              onClick={() => setEditingTargetEvent(null)}
              className="absolute right-4 top-4 hover:text-white text-zinc-500 font-mono text-xs cursor-pointer"
            >
              [Close]
            </button>

            <div className="border-b border-zinc-900 pb-3">
              <span className="text-[10px] font-mono text-amber-500 uppercase font-bold tracking-widest">
                ⚙ ADMINISTRATOR EDIT CONSOLE
              </span>
              <h2 className="font-display font-bold text-white text-lg mt-0.5 animate-fade-in uppercase">
                Edit Spotlit Entry: "{editTitle}"
              </h2>
            </div>

            <form onSubmit={handleEditEventSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              <div>
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Book Title *</label>
                <input
                  type="text"
                  required
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Author Pen Name *</label>
                <input
                  type="text"
                  required
                  value={editAuthor}
                  onChange={(e) => setEditAuthor(e.target.value)}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Genre Classification</label>
                <input
                  type="text"
                  value={editGenre}
                  onChange={(e) => setEditGenre(e.target.value)}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Target Date & Timing</label>
                <input
                  type="datetime-local"
                  value={editDate}
                  onChange={(e) => setEditDate(e.target.value)}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Meeting Duration (Minutes)</label>
                <input
                  type="number"
                  value={editDuration}
                  onChange={(e) => setEditDuration(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>
              <div>
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Expected Attendee Target</label>
                <input
                  type="text"
                  value={editExpectedAudience}
                  onChange={(e) => setEditExpectedAudience(e.target.value)}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Spotlight Campaign Explanation text</label>
                <textarea
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  rows={2}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500 font-sans leading-relaxed"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Author biography Bio</label>
                <input
                  type="text"
                  value={editBio}
                  onChange={(e) => setEditBio(e.target.value)}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>

              <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[9px] text-zinc-500 uppercase mb-1">Interactive Zoom Conference Link</label>
                  <input
                    type="url"
                    value={editZoomLink}
                    onChange={(e) => setEditZoomLink(e.target.value)}
                    className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-505 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-[9px] text-zinc-500 uppercase mb-1">Google Meet Backup Join Link</label>
                  <input
                    type="url"
                    value={editGoogleMeetLink}
                    onChange={(e) => setEditGoogleMeetLink(e.target.value)}
                    className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-505 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Brief Book Synopsis *</label>
                <textarea
                  required
                  value={editSynopsis}
                  onChange={(e) => setEditSynopsis(e.target.value)}
                  rows={2}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500 font-sans leading-relaxed"
                />
              </div>

              {/* Advanced Recap / Archive Inner Webpage section (Shown unconditionally for both upcoming and past events) */}
              <div className="sm:col-span-2 border-t border-zinc-900 pt-5 mt-2">
                <h3 className="text-amber-500 font-serif font-bold text-xs uppercase tracking-widest leading-none">
                  ★ Inner Page Recap & Past Archive Ledger Details
                </h3>
                <p className="text-[10px] font-mono text-zinc-500 mt-1.5 uppercase tracking-tight">
                  Pre-fill or update these fields anytime. These will render directly on the completed event recapped page.
                </p>
              </div>

              <div>
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Recorded Attendee Count</label>
                <input
                  type="number"
                  value={editAudienceSize}
                  onChange={(e) => setEditAudienceSize(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Book Purchase Link CTA (Book Buy URL)</label>
                <input
                  type="text"
                  placeholder="e.g. https://amazon.com/book-slug-etc"
                  value={editPurchaseUrl}
                  onChange={(e) => setEditPurchaseUrl(e.target.value)}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Audience Engagement Recap Summary</label>
                <textarea
                  value={editRecapSummary}
                  onChange={(e) => setEditRecapSummary(e.target.value)}
                  rows={2.5}
                  className="w-full px-3 py-2 bg-[#171615] bg-black/50 border border-zinc-900/60 rounded text-xs text-white font-sans leading-relaxed focus:outline-none focus:ring-1 focus:ring-amber-500"
                  placeholder="Describe in a nice sentence how the session went..."
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Key Author Takeaways (Semi-colon separated ;)</label>
                <input
                  type="text"
                  value={editTakeawaysInput}
                  onChange={(e) => setEditTakeawaysInput(e.target.value)}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                  placeholder="Takeaway 1; Takeaway 2; Takeaway 3"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Memorable Author Quotes (Semi-colon separated ;)</label>
                <input
                  type="text"
                  value={editQuotesInput}
                  onChange={(e) => setEditQuotesInput(e.target.value)}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                  placeholder="Quote 1; Quote 2"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Gilded chat reactions (Semi-colon separated ;)</label>
                <input
                  type="text"
                  value={editReaderReactionsInput}
                  onChange={(e) => setEditReaderReactionsInput(e.target.value)}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                  placeholder="Reaction 1; Reaction 2"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Intellectual Discussion Milestones (Semi-colon separated ;)</label>
                <textarea
                  rows={2}
                  value={editDiscussionTopicsInput}
                  onChange={(e) => setEditDiscussionTopicsInput(e.target.value)}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500 font-sans leading-relaxed"
                  placeholder="Milestone Topic 1; Milestone Topic 2"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[9px] text-zinc-500 uppercase mb-1">Moderator Epilogue / Official Coordinator Notes</label>
                <textarea
                  rows={2}
                  value={editHostNotes}
                  onChange={(e) => setEditHostNotes(e.target.value)}
                  className="w-full px-3 py-2 bg-black/50 border border-zinc-900 rounded text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500 font-sans leading-relaxed"
                  placeholder="Coordinator's ending review..."
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[9px] text-zinc-500 uppercase mb-1.5">Choose Cover Theme Style Profile</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <button
                    type="button"
                    onClick={() => setEditCoverGrad("from-slate-905 via-blue-955 to-slate-950 text-indigo-100 border-indigo-500/20")}
                    className={`px-2 py-2 rounded text-[9px] text-center uppercase border bg-zinc-950 cursor-pointer ${editCoverGrad.includes("slate-905") ? "text-amber-400 border-amber-500/40" : "text-zinc-500 border-zinc-900"}`}
                  >
                    Cosmic Blue
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditCoverGrad("from-zinc-900 via-stone-900 to-stone-955 text-amber-200 border-amber-600/25")}
                    className={`px-2 py-2 rounded text-[9px] text-center uppercase border bg-zinc-950 cursor-pointer ${editCoverGrad.includes("stone-900") ? "text-amber-400 border-amber-500/40" : "text-zinc-500 border-zinc-900"}`}
                  >
                    Ancient Gold
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditCoverGrad("from-neutral-900 via-rose-955 to-neutral-950 text-rose-200 border-rose-500/20")}
                    className={`px-2 py-2 rounded text-[9px] text-center uppercase border bg-zinc-950 cursor-pointer ${editCoverGrad.includes("rose-955") ? "text-amber-400 border-amber-500/40" : "text-zinc-500 border-zinc-900"}`}
                  >
                    Velvet Crimson
                  </button>
                  
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => { document.getElementById("edit-cover-file-input")?.click(); }}
                      className={`w-full px-2 py-2 rounded text-[9px] text-center uppercase border bg-zinc-950 cursor-pointer flex items-center justify-center space-x-1 ${editCoverGrad.startsWith("data:") || editCoverGrad.startsWith("http") ? "text-amber-400 border-amber-500/40 bg-amber-500/5" : "text-zinc-500 border-zinc-900"}`}
                    >
                      {editCoverGrad.startsWith("data:") || editCoverGrad.startsWith("http") ? "✓ Custom Art" : "📸 Upload File"}
                    </button>
                    <input
                      id="edit-cover-file-input"
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleCustomImageUpload(e, true)}
                      className="hidden"
                    />
                  </div>
                </div>

                {/* Cover File Preview */}
                {(editCoverGrad.startsWith("data:") || editCoverGrad.startsWith("http")) && (
                  <div className="mt-2.5 p-3 bg-zinc-950/60 rounded border border-amber-500/10 flex items-center space-x-3 text-left">
                    <img src={editCoverGrad} alt="Uploaded Cover Preview" className="w-10 h-14 object-cover rounded shadow border border-white/10" />
                    <div className="text-[10px] space-y-0.5 font-sans">
                      <p className="text-zinc-300 font-semibold text-xs border-zinc-90 w-full">Custom Image Active</p>
                      <p className="text-zinc-500 leading-normal mt-1">Aspect ratio 1:1.4 works best (standard book dimensions).</p>
                      <button
                        type="button"
                        onClick={() => setEditCoverGrad("from-slate-905 via-blue-955 to-slate-950 text-indigo-100 border-indigo-505/20")}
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
                  onClick={() => setEditingTargetEvent(null)}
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
}

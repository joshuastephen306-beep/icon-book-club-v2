import React, { useState } from 'react';
import { ArrowLeft, Clock, Calendar, Users, Star, Award, BookOpen, ExternalLink, Sparkles, Check, ChevronRight } from 'lucide-react';
import { Ja } from '../context/AppContext';
import BookCover from './BookCover';
import CountdownTimer from './CountdownTimer';
import confetti from 'canvas-confetti';

interface EventDetailViewProps {
  slug: string;
  onNavigate: (hash: string) => void;
}

export default function EventDetailView({ slug, onNavigate }: EventDetailViewProps) {
  const { events } = Ja();
  const [rsvpName, setRsvpName] = useState("");
  const [rsvpEmail, setRsvpEmail] = useState("");
  const [rsvpSuccess, setRsvpSuccess] = useState(false);
  const [submittingRsvp, setSubmittingRsvp] = useState(false);

  // Find active event
  const currentEvent = events.find(e => e.slug === slug);

  if (!currentEvent) {
    return (
      <div className="max-w-md mx-auto py-32 px-4 text-center space-y-4">
        <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-500 rounded-full inline-block">
          <BookOpen className="w-10 h-10" />
        </div>
        <h2 className="font-serif text-xl font-bold text-[var(--navy)]">Spotlight Ledger Not Found</h2>
        <p className="text-[var(--text-3)] text-xs font-mono">
          We could not trace any active, completed, or scheduled ledger corresponding to "/events/{slug}".
        </p>
        <button
          onClick={() => onNavigate("#/events")}
          className="px-6 py-2 bg-amber-500 text-stone-950 text-xs font-mono font-bold uppercase rounded cursor-pointer"
        >
          Return to Calendar
        </button>
      </div>
    );
  }

  // Related events (excluding current)
  const relatedEvents = events.filter(e => e.id !== currentEvent.id).slice(0, 2);

  // Formatted date and times
  const dt = new Date(currentEvent.dateTime);
  const dateFormatted = dt.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
  const timeFormatted = dt.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZoneName: "short" });

  const isPast = currentEvent.status === 'past';

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvpName || !rsvpEmail) return;
    
    setSubmittingRsvp(true);
    setTimeout(() => {
      setSubmittingRsvp(false);
      setRsvpSuccess(true);
      confetti({
        particleCount: 120,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#f59e0b', '#fbbf24', '#000000', '#ffffff']
      });
      setRsvpName("");
      setRsvpEmail("");
    }, 850);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 min-h-screen text-left" id="event-detail-view">
      
      {/* Back Button and Status Badge header line matching Image 3’s aesthetic */}
      <div className="flex justify-between items-center border-b border-[var(--border)]/60 pb-6 mb-10 text-xs font-mono">
        <button
          onClick={() => onNavigate(isPast ? "#/archive" : "#/events")}
          className="inline-flex items-center space-x-2 text-[var(--text-2)] hover:text-[var(--navy)] transition-colors cursor-pointer"
        >
          <span>← {isPast ? "Back to Recaps" : "Back to Lineup"}</span>
        </button>

        {isPast ? (
          <div className="text-[10px] tracking-widest text-[#a1a1aa] bg-[var(--bg-section)] px-3 py-1.5 border border-[var(--border)] rounded font-bold uppercase flex items-center space-x-1.5 font-mono select-none">
            <Check className="w-3.5 h-3.5 text-emerald-500" />
            <span>✓ COMPLETED HISTORICAL LEDGER</span>
          </div>
        ) : (
          <div className="text-[10px] tracking-widest text-[var(--gold)] bg-amber-500/5 px-3 py-1.5 border border-amber-500/10 rounded font-bold uppercase flex items-center space-x-1.5 font-mono select-none">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            <span>★ ESTABLISHED EVENT AGENDA</span>
          </div>
        )}
      </div>

      {/* Hero layout block */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Cover Mockup and Metadata */}
        <div className="lg:col-span-4 flex flex-col items-center">
          <div className="sticky top-28 space-y-6 flex flex-col items-center w-full">
            
            <div className="relative group">
              <div className="absolute inset-x-2 inset-y-2 rounded-lg bg-amber-500/10 blur-2xl z-0" />
              <div className="relative z-10 transform hover:rotate-y-[-5deg] hover:scale-[1.01] transition-all duration-300">
                <BookCover
                  title={currentEvent.title}
                  authorName={currentEvent.authorName}
                  genre={currentEvent.bookGenre}
                  coverGrad={currentEvent.bookCoverColor}
                  size="lg"
                />
              </div>
            </div>

            {/* Quick stats / Countdown Timer */}
            {!isPast && (
              <div className="w-full">
                <CountdownTimer targetDate={currentEvent.dateTime} />
              </div>
            )}

            {/* Auditor Audit Record Card matching Image 3 */}
            <div className="w-full bg-[var(--bg-section)]/45 p-5 rounded-xl border border-[var(--border)]/80 flex flex-col space-y-3.5 font-mono text-xs">
              <p className="text-[9px] text-[var(--text-3)] uppercase tracking-widest font-bold border-b border-[var(--border)] pb-2">
                {isPast ? "AUDITOR AUDIT RECORD" : "CAMPAIGN REGISTRY RECORD"}
              </p>
              <div className="space-y-2.5 pt-1">
                <div className="flex justify-between items-center border-b border-[var(--border)]/30 pb-2">
                  <span className="text-[9.5px] text-[var(--text-3)]">Archid Genre:</span>
                  <span className="text-[var(--navy)] text-[10.5px] font-medium">{currentEvent.bookGenre}</span>
                </div>
                <div className="flex justify-between items-center border-b border-[var(--border)]/30 pb-2">
                  <span className="text-[9.5px] text-[var(--text-3)]">Host:</span>
                  <span className="text-amber-550 text-amber-550 text-amber-550 text-[var(--gold)] text-[10.5px] font-medium">Icon Salon Coordinator</span>
                </div>
                <div className="flex justify-between items-center border-b border-[var(--border)]/30 pb-2">
                  <span className="text-[9.5px] text-[var(--text-3)]">Methodology:</span>
                  <span className="text-[var(--navy)] text-[10.5px] font-medium">Structured Q&A Interview</span>
                </div>
                <div className="flex justify-between items-center border-b border-[var(--border)]/30 pb-2">
                  <span className="text-[9.5px] text-[var(--text-3)]">{isPast ? "Recorded RSVP:" : "Expected RSVP:"}</span>
                  <span className="text-[var(--text-2)] text-[10.5px] font-medium">
                    {isPast 
                      ? `${currentEvent.audienceSize ? Math.floor(currentEvent.audienceSize * 0.9) : 180} RSVPs` 
                      : (currentEvent.expectedAudience || "180 RSVPs")}
                  </span>
                </div>
                {isPast && (
                  <div className="flex justify-between items-center pt-1 text-emerald-400 font-bold">
                    <span className="text-[9.5px] uppercase tracking-wider">Actual Attendees:</span>
                    <span className="text-[11px] font-semibold">{currentEvent.audienceSize || 247} Readers</span>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>

        {/* Right Column: Narrative Summary & Technical Takeaways matching Image 3 */}
        <div className="lg:col-span-8 space-y-8">
          
          <div className="space-y-3.5">
            <p className="text-[var(--gold)] font-mono text-[9.5px] uppercase tracking-widest font-bold">
              {isPast ? "SPOTLIGHT HIGHLIGHT SUMMARY" : "SPOTLIGHT CAMPAIGN REGISTER"}
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--navy)] leading-tight mt-1 uppercase select-none">
              {currentEvent.title}
            </h1>
            <p className="text-zinc-[400] text-[var(--text-2)] font-mono text-xs tracking-wider uppercase">
              AUTHOR: {currentEvent.authorName.toUpperCase()}
            </p>

            <div className="flex flex-wrap items-center text-[var(--text-2)] gap-x-6 gap-y-2 text-xs font-mono border-t border-[var(--border)]/60 pb-2 pt-4">
              <div className="flex items-center space-x-2">
                <Calendar className="w-3.5 h-3.5 text-[var(--gold)]" />
                <span>{isPast ? "Hosted on:" : "Seminar Date:"} {dateFormatted} at {timeFormatted}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-3.5 h-3.5 text-[var(--gold)]" />
                <span>Duration: {currentEvent.durationMinutes} minutes</span>
              </div>
            </div>
          </div>

          <div className="space-y-6 pt-4 border-t border-[var(--border)]/60">
            <div>
              <h4 className="font-mono text-[9.5px] text-[var(--text-3)] uppercase tracking-widest mb-2 font-bold select-none">THE STORY IN SUMMARY</h4>
              <blockquote className="border-l-2 border-amber-500 pl-4 py-1.5 italic text-zinc-200 text-sm sm:text-[14.5px] font-serif leading-relaxed bg-[var(--bg-section)]/20 max-w-none">
                "{currentEvent.bookSummary}"
              </blockquote>
            </div>

            {currentEvent.description && currentEvent.description !== currentEvent.bookSummary && (
              <div className="pt-2">
                <h4 className="font-mono text-[9.5px] text-[var(--text-3)] uppercase tracking-widest mb-1.5 font-bold select-none">SESSION DISCOURSE SUMMARY</h4>
                <p className="text-[13px] leading-relaxed text-[var(--text-2)] font-sans">
                  {currentEvent.description}
                </p>
              </div>
            )}

            <div className="bg-[var(--bg-section)]/45 p-5 rounded-xl border border-[var(--border)]/80 space-y-2.5">
              <h4 className="font-mono text-[9.5px] text-[var(--text-3)] uppercase tracking-widest font-bold select-none">LIT-PROFILE: {currentEvent.authorName.toUpperCase()}</h4>
              <p className="text-[var(--text-2)] text-xs sm:text-[12.5px] leading-relaxed font-sans">
                {currentEvent.authorBio}
              </p>
            </div>
          </div>

          {/* Conditional Layout for Past Recaps vs. Upcoming RSVP */}
          {isPast ? (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4">
              
              {/* Takeaways & Discussion Points */}
              <div className="md:col-span-8 space-y-6">
                <div>
                  <h4 className="font-mono text-[10px] text-[var(--text-3)] uppercase tracking-widest mb-4 font-bold flex items-center space-x-1.5 select-none">
                    <Award className="w-4 h-4 text-[var(--gold)]" />
                    <span>Intellectual Discussion Milestones</span>
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {currentEvent.discussionTopics && currentEvent.discussionTopics.length > 0 ? (
                      currentEvent.discussionTopics.map((topic: string, index: number) => (
                        <div key={index} className="bg-[var(--bg-section)]/45 p-4 rounded-xl border border-[var(--border)]/80 space-y-2">
                          <p className="text-[var(--gold)] font-mono text-[9px] uppercase tracking-wider font-bold">Discussion Topic #{String(index + 1).padStart(2, '0')}</p>
                          <p className="text-[var(--navy)] text-xs sm:text-sm font-serif italic font-medium leading-relaxed">
                            "{topic}"
                          </p>
                        </div>
                      ))
                    ) : (
                      <>
                        <div className="bg-[var(--bg-section)]/45 p-4 rounded-xl border border-[var(--border)]/80 space-y-2">
                          <p className="text-[var(--gold)] font-mono text-[9px] uppercase tracking-wider font-bold">Discussion Topic #01</p>
                          <p className="text-[var(--navy)] text-xs sm:text-sm font-serif italic font-medium leading-relaxed">
                            "Establishing atmosphere through climate restrictions and geological stakes."
                          </p>
                        </div>

                        <div className="bg-[var(--bg-section)]/45 p-4 rounded-xl border border-[var(--border)]/80 space-y-2">
                          <p className="text-[var(--gold)] font-mono text-[9px] uppercase tracking-wider font-bold">Discussion Topic #02</p>
                          <p className="text-[var(--navy)] text-xs sm:text-sm font-serif italic font-medium leading-relaxed">
                            "Building unlikable protagonists with deep mathematical expertise that command viewer empathy."
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div className="space-y-4 pt-4">
                  <h4 className="text-xs uppercase tracking-widest font-mono text-[var(--text-3)] font-bold flex items-center space-x-1.5 select-none">
                    <Award className="w-4 h-4 text-[var(--gold)]" />
                    <span>Key Literary Takeaways for Authors</span>
                  </h4>

                  {currentEvent.keyTakeaways && currentEvent.keyTakeaways.length > 0 ? (
                    <ul className="space-y-2.5">
                      {currentEvent.keyTakeaways.map((take: string, idx: number) => (
                        <li className="text-xs sm:text-sm text-[var(--text-2)] leading-relaxed flex items-baseline" key={idx}>
                          <span className="w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0 mr-3 mt-1.5 animate-pulse" />
                          <span>{take}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <ul className="space-y-2.5">
                      <li className="text-xs sm:text-sm text-[var(--text-2)] leading-relaxed flex items-baseline">
                        <span className="w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0 mr-3 mt-1.5" />
                        <span>Primary academic research must perfume the fictional environment, never dictate the narrative dump.</span>
                      </li>
                      <li className="text-xs sm:text-sm text-[var(--text-2)] leading-relaxed flex items-baseline">
                        <span className="w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0 mr-3 mt-1.5" />
                        <span>Suspense is generated by the prolonged anticipation of character failure rather than the action beats themselves.</span>
                      </li>
                      <li className="text-xs sm:text-sm text-[var(--text-2)] leading-relaxed flex items-baseline">
                        <span className="w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0 mr-3 mt-1.5" />
                        <span>A character's vocabulary must mirror their socio-economic standing, keeping character voices distinctly isolated.</span>
                      </li>
                    </ul>
                  )}
                </div>
              </div>

              {/* Hardcover Shop Link & Coordinator Notes */}
              <div className="md:col-span-4 space-y-6">
                <div className="bg-[var(--bg-section)]/20 border border-[var(--gold-border)] p-5 rounded-xl space-y-4 text-center">
                  <h4 className="font-mono text-[10px] text-[var(--text-3)] uppercase tracking-widest font-bold border-b border-[var(--border)] pb-2">Support the Author</h4>
                  <p className="text-xs text-[var(--text-2)] leading-relaxed font-sans">
                    Having witnessed this detailed spotlight analysis of "{currentEvent.title}", you can support {currentEvent.authorName}'s ongoing work by purchasing a hardcover copy.
                  </p>
                  
                  <a
                    href={currentEvent.bookPurchaseUrl || "https://amazon.com"}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3 btn-gold-inline bg-[var(--navy)] text-white text-xs font-semibold uppercase tracking-widest rounded-md text-center inline-block hover:shadow-lg hover:shadow-amber-505/10 active:scale-[0.98] transition-all"
                  >
                    Purchase Hardcover Edition
                  </a>
                </div>

                <div className="p-5 bg-[var(--bg-section)]/45 border-zinc-90 w-full border border-[var(--border)] rounded-xl space-y-2.5">
                  <h4 className="font-mono text-[10px] text-[var(--text-3)] uppercase tracking-widest font-bold select-none border-b border-[var(--border)] pb-2">Moderator's Epilogue</h4>
                  <p className="text-xs text-[var(--text-2)] leading-relaxed italic font-sans">
                    "{currentEvent.recapSummary || `${currentEvent.authorName} was an outstanding speaker who brought incredible academic and cartography details to our platform. Aspiring writers should analyze this interview's transcript closely.`}"
                  </p>
                  <p className="text-[10px] font-mono text-[var(--text-3)] uppercase font-semibold select-none">
                    — Icon Book Salon Coordinator
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="font-mono text-[10px] text-[var(--text-3)] uppercase tracking-widest font-bold">Gilded Reader Reactions</h4>
                  {currentEvent.readerReactions && currentEvent.readerReactions.length > 0 ? (
                    <div className="space-y-2.5">
                      {currentEvent.readerReactions.map((react: string, idx: number) => (
                        <p className="text-[11px] text-[var(--text-2)] italic bg-[var(--bg-section)]/40 p-2.5 rounded border border-[var(--border)]/50 pl-3 font-sans leading-relaxed" key={idx}>
                          {react}
                        </p>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      <p className="text-[11px] text-[var(--text-2)] italic bg-[var(--bg-section)]/40 p-2.5 rounded border border-[var(--border)] pl-3 font-sans">
                        "I was totally stunned by the research. The book's atmosphere makes complete physical sense now!" - Amanda K.
                      </p>
                      <p className="text-[11px] text-[var(--text-2)] italic bg-[var(--bg-section)]/40 p-2.5 rounded border border-[var(--border)] pl-3 font-sans">
                        "One of the best modern design author Q&As I have listened to. Thank you Icon team." - Arthur P.
                      </p>
                    </div>
                  )}
                </div>
              </div>

            </div>
          ) : (
            /* Upcoming Spotlight Booking and Schedule Details */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
              
              <div className="bg-[var(--bg-section)]/40 p-6 rounded-xl border border-[var(--border)] space-y-6 text-left h-full">
                <h3 id="anatomy-title" className="font-display text-lg font-bold text-[var(--navy)] tracking-tight">Anatomy of this Spotlight Session</h3>
                
                <ul className="space-y-4">
                  <li className="flex items-start space-x-4 text-left">
                    <span className="p-1 rounded-full bg-emerald-500/10 text-emerald-400 shrink-0 mt-0.5 border border-emerald-500/25">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <div>
                      <h5 className="text-xs font-mono font-bold text-[var(--navy)] uppercase tracking-wider">Pragmatic Setting & Context Building Analysis</h5>
                      <p className="text-[11px] text-[var(--text-2)] mt-0.5 leading-relaxed font-sans">We review how geographic models, maps, or real-life history served as base layers for this manuscript.</p>
                    </div>
                  </li>
                  <li className="flex items-start space-x-4 text-left">
                    <span className="p-1 rounded-full bg-emerald-500/10 text-emerald-400 shrink-0 mt-0.5 border border-emerald-500/25">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <div>
                      <h5 className="text-xs font-mono font-bold text-[var(--navy)] uppercase tracking-wider">Intact Q&A with Fellow Authors</h5>
                      <p className="text-[11px] text-[var(--text-2)] mt-0.5 leading-relaxed font-sans">Participating writers in attendance get to submit detailed prose construction questions to {currentEvent.authorName}.</p>
                    </div>
                  </li>
                  <li className="flex items-start space-x-4 text-left">
                    <span className="p-1 rounded-full bg-emerald-500/10 text-emerald-400 shrink-0 mt-0.5 border border-emerald-500/25">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <div>
                      <h5 className="text-xs font-mono font-bold text-[var(--navy)] uppercase tracking-wider">Structured Takeaway Cataloging</h5>
                      <p className="text-[11px] text-[var(--text-2)] mt-0.5 leading-relaxed font-sans">After completion, our editors synthesize the transcript into an elite recap page serving as lifelong media proof.</p>
                    </div>
                  </li>
                </ul>

                {/* Event Moderator card */}
                <div className="p-4 bg-[var(--bg-section)]/60 rounded-xl border border-[var(--border)] flex items-start space-x-4 text-left">
                  <div className="w-10 h-10 border border-[var(--gold-border)] bg-amber-500/5 rounded-lg flex items-center justify-center text-[var(--gold)] shrink-0 shadow-md">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h6 className="text-[10px] font-mono text-[var(--text-3)] uppercase font-bold tracking-wider">Event Moderator</h6>
                    <p className="text-[11px] text-[var(--text-2)] mt-1 leading-relaxed font-sans">The Icon Book Club chief salon planner conducts these conversations, guaranteeing structured pace and elite decorum.</p>
                  </div>
                </div>
              </div>

              {/* RSVP Form Card */}
              <div className="card" style={{padding:24,position:"relative",overflow:"hidden",height:"100%"}}>
                {rsvpSuccess ? (
                  <div className="text-center py-10 space-y-4">
                    <div className="inline-flex p-3 bg-emerald-500/10 border border-emerald-500/35 text-emerald-400 rounded-full">
                      <Check className="w-8 h-8" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-emerald-400">RSVP Confirmed Successfully</h3>
                    <p className="text-[var(--text-2)] text-xs leading-relaxed max-w-sm mx-auto font-sans">
                      Excellent choice! Your live conference seat has been registered under "{rsvpEmail}". We have sent a calendar event draft containing direct secure links. Welcome aboard!
                    </p>
                    <button
                      onClick={() => setRsvpSuccess(false)}
                      className="px-5 py-2.5 bg-[var(--bg-section)] hover:bg-zinc-850 text-[var(--navy)] font-mono text-[10px] uppercase rounded border border-[var(--border)] transition-colors cursor-pointer"
                    >
                      Reserve another seat
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleRsvpSubmit} className="space-y-4">
                    <div className="border-b border-[var(--border)] pb-3 mb-1">
                      <h4 className="font-mono text-[10.5px] text-emerald-400 uppercase tracking-widest font-bold flex items-center">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block mr-2" />
                        Gilded Admissions Active
                      </h4>
                      <h3 className="font-display font-medium text-[var(--navy)] text-sm mt-1">Reserve Live Admission Spot</h3>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[9px] font-mono text-[var(--text-3)] uppercase font-bold tracking-wider">Attendee Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Samuel Vance"
                        value={rsvpName}
                        onChange={(e) => setRsvpName(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-[var(--bg-section)] border border-[var(--border)] text-xs rounded text-[var(--navy)] focus:outline-none focus:ring-1 focus:ring-amber-500"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[9px] font-mono text-[var(--text-3)] uppercase font-bold tracking-wider">Official Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="reader@guild.com"
                        value={rsvpEmail}
                        onChange={(e) => setRsvpEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-[var(--bg-section)] border border-[var(--border)] text-xs rounded text-[var(--navy)] focus:outline-none focus:ring-1 focus:ring-amber-500"
                      />
                    </div>

                    <div className="pt-3">
                      <button
                        type="submit"
                        disabled={submittingRsvp}
                        className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-emerald-500 text-gray-950 font-display text-xs font-semibold uppercase tracking-widest rounded shadow-xl hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer"
                      >
                        {submittingRsvp ? "Processing seat..." : "Generate Gilded Ticket RSVP"}
                      </button>
                    </div>
                  </form>
                )}
              </div>

            </div>
          )}

          {/* Related Spotlights list */}
          {relatedEvents.length > 0 && (
          <section className="border-t border-[var(--border)] pt-16 text-left">
            <div className="max-w-3xl mx-auto">
              {/* Heading */}
              <div className="mb-10">
                <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-[var(--gold)]/70 block mb-2">
                  Discover More
                </span>
                <h3 className="font-display text-xl font-bold text-[var(--navy)] tracking-tight">
                  Related Author Spotlights
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {relatedEvents.map(evt => (
                  <div
                    key={evt.id}
                    onClick={() => {
                      onNavigate(`#/events/${evt.slug}`);
                      window.scrollTo(0, 0);
                    }}
                    className="gilded-card rounded-xl flex items-stretch cursor-pointer overflow-hidden group"
                  >
                    {/* Book cover thumbnail */}
                    <div className="shrink-0 overflow-hidden" style={{ width: 90 }}>
                      <div className="w-full h-full transform transition-transform duration-500 group-hover:scale-105">
                        <BookCover
                          title={evt.title}
                          authorName={evt.authorName}
                          genre={evt.bookGenre}
                          coverGrad={evt.bookCoverColor}
                          size="sm"
                        />
                      </div>
                    </div>

                    {/* Text content */}
                    <div className="flex-1 px-4 py-4 min-w-0">
                      <p className="text-[9px] font-mono uppercase tracking-[0.2em] text-[var(--gold)] mb-1.5 flex items-center gap-1">
                        <span>★</span>
                        <span>{evt.status === 'upcoming' ? 'Upcoming' : 'Completed'}</span>
                      </p>
                      <h4 className="font-serif text-sm font-semibold text-[var(--navy)] tracking-tight line-clamp-2 leading-snug group-hover:text-amber-100 transition-colors duration-300">
                        {evt.title}
                      </h4>
                      <p className="text-[11px] text-[var(--text-3)] mt-1">{evt.authorName}</p>
                      <p className="text-[var(--text-3)] text-[10px] mt-1.5 line-clamp-2 leading-relaxed">
                        {evt.bookSummary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
          )}

        </div>

      </div>

    </div>
  );
}

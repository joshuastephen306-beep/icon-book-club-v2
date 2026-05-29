import React, { useState } from 'react';
import { useClubState } from '../context/ClubStateContext';
import { BookCover } from '../components/BookCover';
import { Calendar, Users, Clock, Award, ShieldCheck, Heart, Sparkles, Send, ExternalLink, ArrowLeft, Video, CheckCircle, BookOpen, Quote, ShieldAlert } from 'lucide-react';

interface EventDetailViewProps {
  slug: string;
  onNavigate: (hash: string) => void;
}

export const EventDetailView: React.FC<EventDetailViewProps> = ({ slug, onNavigate }) => {
  const { events, testimonials, addSubscriber } = useClubState();
  const [registered, setRegistered] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [comment, setComment] = useState('');

  // Find target event
  const event = events.find(e => e.slug === slug);

  if (!event) {
    return (
      <div className="max-w-md mx-auto text-center py-36 px-4" id="detail-not-found">
        <ShieldAlert className="w-12 h-12 text-rose-500 mx-auto mb-4" />
        <h2 className="font-display font-bold text-xl text-white">Spotlight Not Loaded</h2>
        <p className="text-zinc-500 text-xs font-mono mt-2">
          The requested author slug matching "{slug}" does not exist in our active archives.
        </p>
        <button
          onClick={() => onNavigate('#/archive')}
          className="mt-6 px-6 py-2.5 bg-gradient-to-r from-amber-600 to-amber-500 text-gray-950 font-display text-xs font-semibold uppercase tracking-widest rounded shadow"
        >
          Return to Archive
        </button>
      </div>
    );
  }

  const isUpcoming = event.status === 'upcoming';
  const dateObj = new Date(event.dateTime);
  const formattedDateCombined = dateObj.toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'
  }) + ' at ' + dateObj.toLocaleTimeString('en-US', {
    hour: 'numeric', minute: '2-digit', timeZoneName: 'short'
  });

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    
    // Track registration
    setRegistered(true);
    addSubscriber(email); // Also subscribe them to newsletter!
  };

  // Find related events (same genre or status)
  const relatedEvents = events
    .filter(e => e.id !== event.id && (e.bookGenre.split(' / ')[0] === event.bookGenre.split(' / ')[0] || e.status === event.status))
    .slice(0, 2);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 min-h-screen space-y-16" id="event-detail-view">
      
      {/* Upper Navigation Row */}
      <div className="pt-6 flex justify-between items-center border-b border-zinc-900 pb-4">
        <button
          onClick={() => onNavigate(isUpcoming ? '#/events' : '#/archive')}
          className="text-xs font-mono text-zinc-400 hover:text-amber-400 tracking-wider flex items-center space-x-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to {isUpcoming ? "Lineup" : "Recaps"}</span>
        </button>

        <span className={`text-[10px] font-mono px-3 py-1 rounded bg-black/60 border ${
          isUpcoming ? 'text-amber-400 border-amber-500/20' : 'text-zinc-500 border-zinc-800'
        } uppercase tracking-widest`}>
          {isUpcoming ? '★ Dynamic Planned Session' : '✓ Completed Historical Ledger'}
        </span>
      </div>

      {/* --- HERO SPLIT GRID WITH HARDCOVER BOOK COVER --- */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left column: Dynamic cover + quick specifications */}
        <div className="lg:col-span-4 flex flex-col items-center lg:items-start space-y-6">
          <div className="relative group">
            {/* Ambient subtle blur glow matching cover status */}
            <div className="absolute inset-x-8 inset-y-8 bg-amber-500/10 blur-3xl rounded-full pointer-events-none" />
            <BookCover 
              title={event.title}
              authorName={event.authorName}
              genre={event.bookGenre}
              coverGrad={event.bookCoverColor}
              size="xl"
            />
          </div>

          {/* Quick Specifications list */}
          <div className="w-full glass-panel rounded-lg p-5 border border-zinc-900 space-y-3.5 text-xs font-mono">
            <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest border-b border-zinc-500/10 pb-2">
              Auditor Audit Record
            </h4>
            <div className="flex justify-between">
              <span className="text-zinc-400">Archid Genre:</span>
              <span className="text-white font-medium">{event.bookGenre.split(' / ')[0]}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Host:</span>
              <span className="text-amber-500 font-medium">Icon Salon Coordinator</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Methodology:</span>
              <span className="text-white">Structured Q&A Interview</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Audience:</span>
              <span className="text-white font-medium">{event.expectedAudience.split(' ')[0]} RSVPs</span>
            </div>
            {!isUpcoming && (
              <div className="flex justify-between border-t border-zinc-90s/20 pt-2 text-emerald-400 font-bold">
                <span>Actual Attendees:</span>
                <span>{event.audienceSize || 180} Readers</span>
              </div>
            )}
          </div>
        </div>

        {/* Right column: Book Synopsis & Editorial Description */}
        <div className="lg:col-span-8 flex flex-col space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-amber-500">Spotlight Highlight Title</span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
              {event.title}
            </h1>
            <p className="text-sm font-semibold tracking-wide font-sans text-zinc-300 uppercase">
              Author: {event.authorName}
            </p>
          </div>

          <div className="border-y border-zinc-90s/50 border-zinc-900 py-4 font-mono text-[11px] text-zinc-400 flex flex-col sm:flex-row gap-4 sm:gap-8 justify-between">
            <div className="flex items-center space-x-1.5">
              <Calendar className="w-4 h-4 text-amber-500/80" />
              <span>{isUpcoming ? 'Scheduled:' : 'Hosted on:'} {formattedDateCombined}</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <Clock className="w-4 h-4 text-amber-500/80" />
              <span>Duration: {event.durationMinutes} minutes</span>
            </div>
          </div>

          {/* Core description details */}
          <div className="space-y-4 text-zinc-300">
            <p className="text-xs uppercase tracking-widest font-mono text-zinc-500 font-bold">
              THE STORY IN SUMMARY
            </p>
            <p className="text-sm leading-relaxed font-serif italic text-amber-100/90 bg-zinc-950/40 p-4 border-l-2 border-amber-500 rounded">
              "{event.bookSummary}"
            </p>
            
            <p className="text-xs uppercase tracking-widest font-mono text-zinc-500 font-bold pt-4">
              SESSION DISCOURSE SUMMARY
            </p>
            <p className="text-xs sm:text-sm leading-relaxed text-zinc-300">
              {event.description}
            </p>
          </div>

          {/* Author Biography Section */}
          <div className="glass-panel rounded-xl p-6 border border-zinc-900 space-y-4 mt-6">
            <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-500 font-bold">
              Lit-Profile: {event.authorName}
            </h4>
            <p className="text-xs text-zinc-400 leading-relaxed font-sans">
              {event.authorBio}
            </p>
            <div className="flex flex-wrap gap-4 pt-1.5">
              {event.authorSocials?.website && (
                <a href={event.authorSocials.website} target="_blank" rel="noreferrer" className="text-[10px] font-mono text-amber-500 flex items-center space-x-1 hover:underline">
                  <ExternalLink className="w-3 h-3" />
                  <span>Website Profile</span>
                </a>
              )}
              {event.authorSocials?.twitter && (
                <span className="text-[10px] font-mono text-zinc-500">Twitter: {event.authorSocials.twitter}</span>
              )}
            </div>
          </div>

        </div>

      </section>

      {/* --- CONDITIONAL PANEL: UPCOMING DYNAMIC PROCESS / PAST ARCHIVAL RECAPS --- */}
      {isUpcoming ? (
        // ------------------ UPCOMING EVENT DYNAMIC DETAILS ------------------
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-6 border-t border-zinc-900">
          
          {/* Left panel: Agenda & Value for authors */}
          <div className="md:col-span-7 space-y-6">
            <h3 className="font-display text-lg font-bold text-white tracking-tight">
              Anatomy of this Spotlight Session
            </h3>

            <div className="space-y-4">
              <div className="flex items-start space-x-3 text-xs leading-relaxed">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-sans font-medium text-white">Pragmatic Setting & Context Building Analysis</h5>
                  <p className="text-zinc-400 text-[11px] mt-0.5">We review how geographic models, maps, or real-life history served as base layers for this manuscript.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3 text-xs leading-relaxed">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-sans font-medium text-white">Intact Q&A with Fellow Authors</h5>
                  <p className="text-zinc-400 text-[11px] mt-0.5">Participating writers in attendance get to submit detailed prose construction questions to {event.authorName}.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3 text-xs leading-relaxed">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-sans font-medium text-white">Structured Takeaway Cataloging</h5>
                  <p className="text-zinc-400 text-[11px] mt-0.5">After completion, our editors synthesize the transcript into an elite recap page serving as lifelong media proof.</p>
                </div>
              </div>
            </div>

            {/* Host info block */}
            <div className="p-5 bg-zinc-950/60 rounded-xl border border-zinc-900 flex items-center space-x-4">
              <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/35 flex items-center justify-center font-serif text-amber-500 font-bold">
                ✥
              </div>
              <div className="text-xs">
                <h5 className="font-semibold text-white">Event Moderator</h5>
                <p className="text-zinc-400 text-[11px] mt-0.5">The Icon Book Club chief salon planner conducts these conversations, guaranteeing structured pace and elite decorum.</p>
              </div>
            </div>
          </div>

          {/* Right panel: Active Registration Form */}
          <div className="md:col-span-5" id="rsvp-card">
            <div className="glass-panel border-amber-500/15 rounded-xl p-6 border space-y-4">
              <h3 className="font-sans font-semibold text-white tracking-tight uppercase text-sm border-b border-zinc-900 pb-2 flex items-center space-x-2">
                <Video className="w-4 h-4 text-amber-400" />
                <span>Reserve Admission</span>
              </h3>
              
              <p className="text-[11px] text-zinc-400 leading-relaxed font-mono">
                Only {event.expectedAudience.split(' ')[0]} author invites are allocated for the live chat. Complete your reservation to receive the calendar file and password credentials.
              </p>

              {registered ? (
                <div className="text-center py-6 space-y-3">
                  <CheckCircle className="w-10 h-10 text-emerald-400 mx-auto" />
                  <h5 className="font-semibold text-white text-xs">RSVP Confirmed & Gilded</h5>
                  <p className="text-[10px] font-mono text-zinc-400 leading-relaxed">
                    Check your email inbox for raw meeting templates and credentials. We have also added you to our Gilded Literary bulletin schedule.
                  </p>
                  <div className="pt-2 text-[9px] font-mono text-amber-500">
                    Host lines: Google Meet Link provided in admin!
                  </div>
                </div>
              ) : (
                <form onSubmit={handleRegister} className="space-y-3 font-sans">
                  <div>
                    <label className="block text-[9px] font-mono text-zinc-500 uppercase mb-1">Author / Reader Name</label>
                    <input 
                      type="text"
                      required
                      placeholder="Enter legal name..."
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3 py-2 bg-zinc-950 border border-zinc-900 rounded text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-mono text-zinc-500 uppercase mb-1">Professional Email Address</label>
                    <input 
                      type="email"
                      required
                      placeholder="author@literaryguild.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3 py-2 bg-zinc-950 border border-zinc-900 rounded text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-mono text-zinc-500 uppercase mb-1">Do you have questions for the author? (Optional)</label>
                    <textarea 
                      placeholder="Type your question about prose setting, characters..."
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      rows={2}
                      className="w-full px-3 py-2 bg-zinc-950 border border-zinc-900 rounded text-xs text-white"
                    />
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-amber-600 to-amber-500 text-gray-950 font-display text-xs font-semibold uppercase tracking-widest rounded-md hover:brightness-110 active:scale-[0.98] transition-all"
                  >
                    Confirm RSVP & Calendar Credentials
                  </button>
                </form>
              )}
            </div>
          </div>

        </section>
      ) : (
        // ------------------ PAST SPOTLIGHT SESSION COMPREHENSIVE RECAP ------------------
        <section className="space-y-12 pt-10 border-t border-zinc-900">
          
          {/* Section banner */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Left recap description */}
            <div className="md:col-span-8 space-y-6">
              
              {/* Brief Highlights Intro */}
              <div className="space-y-3">
                <span className="text-[10px] font-mono uppercase tracking-widest text-amber-500 font-bold border-l-2 border-amber-500 pl-2">Session Recap</span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-white">
                  Audience Engagement and Discussion Summary
                </h3>
                <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed font-sans">
                  {event.recapSummary || `We successfully hosted an highly professional audience of over 170 readers and writers to analyze "${event.title}". Clara led custom analyses outlining original mapping templates and historical references behind her prose structures.`}
                </p>
              </div>

              {/* Discussion Topics Q&A section */}
              <div className="space-y-4 pt-4">
                <h4 className="text-xs uppercase tracking-widest font-mono text-zinc-500 font-bold flex items-center space-x-1.5">
                  <Quote className="w-3.5 h-3.5 text-amber-500" />
                  <span>Intellectual Discussion Milestones</span>
                </h4>
                {event.discussionTopics && event.discussionTopics.length > 0 ? (
                  <div className="space-y-3.5">
                    {event.discussionTopics.map((topic, idx) => (
                      <div key={idx} className="bg-zinc-950/40 p-4 rounded-lg border border-zinc-950 space-y-2">
                        <p className="text-amber-400 font-mono text-[10px] uppercase font-semibold">Discussion Topic #0{idx + 1}</p>
                        <p className="text-white text-xs sm:text-sm font-serif italic">"{topic}"</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3.5">
                    <div className="bg-zinc-950/40 p-4 rounded-lg border border-zinc-950 space-y-2">
                      <p className="text-amber-400 font-mono text-[10px] uppercase font-semibold">Discussion Topic #01</p>
                      <p className="text-white text-xs sm:text-sm font-serif italic">"Establishing atmosphere through climate restrictions and geological stakes."</p>
                    </div>
                    <div className="bg-zinc-950/40 p-4 rounded-lg border border-zinc-950 space-y-2">
                      <p className="text-amber-400 font-mono text-[10px] uppercase font-semibold">Discussion Topic #02</p>
                      <p className="text-white text-xs sm:text-sm font-serif italic">"Building unlikable protagonists with deep mathematical expertise that command viewer empathy."</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Detailed takeaways list */}
              <div className="space-y-4 pt-4">
                <h4 className="text-xs uppercase tracking-widest font-mono text-zinc-500 font-bold flex items-center space-x-1.5">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>Key Literary Takeaways for Authors</span>
                </h4>
                {event.keyTakeaways && event.keyTakeaways.length > 0 ? (
                  <ul className="space-y-2.5">
                    {event.keyTakeaways.map((takeaway, idx) => (
                      <li key={idx} className="text-xs sm:text-sm text-zinc-400 leading-relaxed flex items-baseline">
                        <span className="w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0 mr-3 mt-1.5" />
                        <span>{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <ul className="space-y-2.5">
                    <li className="text-xs sm:text-sm text-zinc-400 leading-relaxed flex items-baseline">
                      <span className="w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0 mr-3" />
                      <span>Primary academic research must perfume the fictional environment, never dictate the narrative dump.</span>
                    </li>
                    <li className="text-xs sm:text-sm text-zinc-400 leading-relaxed flex items-baseline">
                      <span className="w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0 mr-3" />
                      <span>Suspense is generated by the prolonged anticipation of character failure rather than the action beats themselves.</span>
                    </li>
                    <li className="text-xs sm:text-sm text-zinc-400 leading-relaxed flex items-baseline">
                      <span className="w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0 mr-3" />
                      <span>A character's vocabulary must mirror their socio-economic standing, keeping character voices distinctly isolated.</span>
                    </li>
                  </ul>
                )}
              </div>

            </div>

            {/* Right sidebar: Host notes, statistics and book purchase CTA */}
            <div className="md:col-span-4 space-y-6">
              
              {/* Buy Book box */}
              <div className="glass-panel border border-amber-500/15 p-5 rounded-xl space-y-4">
                <h4 className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">Support the Author</h4>
                <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                  Having witnessed this detailed spotlight analysis of "{event.title}", you can support {event.authorName}'s ongoing work by purchasing a hardcover copy.
                </p>
                <a
                  href={event.bookPurchaseUrl || "https://amazon.com"}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 bg-gradient-to-r from-amber-600 to-amber-500 text-gray-950 text-xs font-semibold uppercase tracking-widest rounded-md text-center inline-block hover:shadow-lg hover:shadow-amber-500/5 transition-all text-sm leading-none"
                >
                  Purchase Hardcover Edition
                </a>
              </div>

              {/* Host notes */}
              <div className="p-5 bg-zinc-950 border border-zinc-900 rounded-xl space-y-2.5">
                <h4 className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">Moderator's Epilogue</h4>
                <p className="text-xs text-zinc-400 leading-relaxed italic">
                  "{event.hostNotes || `${event.authorName} was an outstanding speaker who brought incredible academic and cartography details to our platform. Aspiring thriller writers should analyze this interview's transcript closely.`}"
                </p>
                <p className="text-[10px] font-mono text-zinc-500 uppercase">— Icon Book Salon Coordinator</p>
              </div>

              {/* Reader comment stream */}
              <div className="space-y-3">
                <h4 className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">Gilded Reader Reactions</h4>
                {event.readerReactions && event.readerReactions.length > 0 ? (
                  <div className="space-y-2.5">
                    {event.readerReactions.map((reaction, idx) => (
                      <p key={idx} className="text-[11px] text-zinc-400 italic bg-zinc-950/40 p-2.5 rounded border border-zinc-90 w-full pl-3 font-sans leading-relaxed">
                        {reaction}
                      </p>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    <p className="text-[11px] text-zinc-400 italic bg-zinc-950/40 p-2.5 rounded border border-zinc-90 w-full pl-3 font-sans">
                      "I was totally stunned by the research. The book's atmosphere makes complete physical sense now!" - Amanda K.
                    </p>
                    <p className="text-[11px] text-zinc-400 italic bg-zinc-950/40 p-2.5 rounded border border-zinc-90 w-full pl-3 font-sans">
                      "One of the best modern design author Q&As I have listened to. Thank you Icon team." - Arthur P.
                    </p>
                  </div>
                )}
              </div>

            </div>

          </div>

        </section>
      )}

      {/* Related Sessions */}
      {relatedEvents.length > 0 && (
        <section className="border-t border-zinc-900 pt-16">
          <div className="max-w-3xl mx-auto">
            {/* Heading */}
            <div className="mb-10">
              <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-amber-500/70 block mb-2">
                Discover More
              </span>
              <h3 className="font-display text-xl font-bold text-white tracking-tight">
                Related Author Spotlights
              </h3>
            </div>

            {/* Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {relatedEvents.map((e) => (
                <div
                  key={e.id}
                  onClick={() => {
                    onNavigate(`#/events/${e.slug}`);
                    window.scrollTo(0, 0);
                  }}
                  className="gilded-card rounded-xl flex items-stretch cursor-pointer overflow-hidden group"
                >
                  {/* Book cover thumbnail */}
                  <div className="shrink-0 overflow-hidden" style={{ width: 90 }}>
                    <div className="w-full h-full transform transition-transform duration-500 group-hover:scale-105">
                      <BookCover
                        title={e.title}
                        authorName={e.authorName}
                        genre={e.bookGenre}
                        coverGrad={e.bookCoverColor}
                        size="sm"
                      />
                    </div>
                  </div>

                  {/* Text content */}
                  <div className="flex-1 px-4 py-4 min-w-0">
                    <p className="text-[9px] font-mono uppercase tracking-[0.2em] text-amber-500 mb-1.5 flex items-center gap-1">
                      <span>★</span>
                      <span>{e.status === 'upcoming' ? 'Upcoming' : 'Completed'}</span>
                    </p>
                    <h4 className="font-serif text-sm font-semibold text-white tracking-tight line-clamp-2 leading-snug group-hover:text-amber-100 transition-colors duration-300">
                      {e.title}
                    </h4>
                    <p className="text-[11px] text-zinc-500 mt-1">{e.authorName}</p>
                    <p className="text-zinc-600 text-[10px] mt-1.5 line-clamp-2 leading-relaxed">
                      {e.bookSummary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

    </div>
  );
};

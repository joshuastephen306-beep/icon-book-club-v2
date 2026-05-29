import React, { useState, useEffect } from 'react';
import { useClubState } from '../context/ClubStateContext';
import { BookCover } from '../components/BookCover';
import { partnerLogos, literaryQuotes } from '../data';
import { Calendar, Users, Award, Shield, ChevronRight, CheckCircle, ArrowUpRight, BookOpen, Clock, Heart, Volume2 } from 'lucide-react';

interface HomeViewProps {
  onNavigate: (hash: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  const { events, testimonials, faqs, stats } = useClubState();
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [activeQuote, setActiveQuote] = useState(0);

  // Filter events
  const upcomingEvents = events.filter(e => e.status === 'upcoming').slice(0, 3);
  const pastEvents = events.filter(e => e.status === 'past').slice(0, 3);
  const featuredTestimonials = testimonials.filter(t => t.featured);

  // Quote rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveQuote((prev) => (prev + 1) % literaryQuotes.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-24 pb-16 pt-24" id="home-view">
      
      {/* 1. HERO SECTION: Trust-Building, Elegant, Converting */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-8 md:pt-16 pb-6 overflow-hidden">
        
        {/* Ambient subtle light blobs in background */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/10 blur-[130px] rounded-full pointer-events-none z-0" />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Hero Copy */}
          <div className="lg:col-span-7 flex flex-col space-y-6 text-center lg:text-left self-center">
            
            {/* Outreach Safe Badge */}
            <div className="inline-flex self-center lg:self-start items-center space-x-2 px-3/5 py-1.5 bg-amber-500/10 border border-amber-500/35 rounded text-[10px] font-mono tracking-widest text-amber-300 uppercase">
              <Shield className="w-3.5 h-3.5 text-amber-500" />
              <span>INVITATION SALON • HIGH DIALOGUE FOR AUTHORS</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]">
              Where Elite Storytelling <br />
              <span className="font-serif italic font-normal text-amber-500 gold-text-shimmer">
                Finds its Spotlight.
              </span>
            </h1>

            <p className="text-zinc-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              We coordinate highly respected virtual spotlight events and author interviews sponsored by literary guilds. We pair your creative prose research with an audience of avid, design-appreciating readers.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-3.5 sm:space-y-0 sm:space-x-4 pt-4">
              <button
                onClick={() => onNavigate('#/apply')}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-amber-600 to-amber-500 text-gray-950 font-display text-xs font-semibold uppercase tracking-widest rounded-md hover:shadow-xl hover:shadow-amber-500/10 active:scale-[0.98] transition-all flex items-center justify-center space-x-2"
              >
                <span>Apply for Spotlight</span>
                <ChevronRight className="w-4 h-4 ml-1" />
              </button>
              
              <button
                onClick={() => onNavigate('#/archive')}
                className="w-full sm:w-auto px-8 py-4 bg-zinc-900 border border-zinc-800 text-zinc-100 font-display text-xs font-semibold uppercase tracking-widest rounded-md hover:bg-zinc-850 hover:border-zinc-700 transition-all flex items-center justify-center space-x-2"
              >
                <span>Browse Past 24 Spotlights</span>
                <BookOpen className="w-4 h-4" />
              </button>
            </div>

            {/* Micro Trust Indicators */}
            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-zinc-900 mt-6 max-w-lg mx-auto lg:mx-0">
              <div>
                <p className="font-display text-xl font-bold text-white leading-none">99.4%</p>
                <p className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 mt-1.5">Author Rating</p>
              </div>
              <div className="border-l border-zinc-900 pl-4">
                <p className="font-display text-xl font-bold text-white leading-none">170+</p>
                <p className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 mt-1.5">Avg Attendees</p>
              </div>
              <div className="border-l border-zinc-900 pl-4">
                <p className="font-display text-xl font-bold text-white leading-none">Accredited</p>
                <p className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 mt-1.5">Intellectual Guild</p>
              </div>
            </div>

          </div>

          {/* Hero Featured Book Canvas Cover */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative group perspective">
              
              {/* Backlight glow */}
              <div className="absolute inset-x-4 inset-y-4 rounded-xl bg-amber-500/20 blur-3xl group-hover:bg-amber-500/30 transition-all z-0" />
              
              {/* Primary Book Hover stack */}
              <div className="relative z-10 transform hover:rotate-y-[-10deg] transition-all duration-500 flex items-center space-x-3">
                <BookCover 
                  title="The Last Horizon"
                  authorName="Dr. Evelyn Sterling"
                  genre="Hard Sci-Fi"
                  coverGrad="from-slate-900 via-indigo-950 to-slate-950 text-indigo-200 border-indigo-500/20"
                  size="xl"
                />
                
                {/* Secondary partial books stacked behind */}
                <div className="hidden sm:flex flex-col space-y-4 transform translate-x-[-20px] scale-[0.9] opacity-40 z-0">
                  <BookCover 
                    title="Echoes of Midnight"
                    authorName="Sarah K. Larsson"
                    genre="Nordic Noir"
                    coverGrad="from-zinc-900 via-rose-955 to-neutral-950 text-rose-200 border-rose-500/20"
                    size="md"
                  />
                  <BookCover 
                    title="Whispers Between Worlds"
                    authorName="Marcus Vance"
                    genre="Dark Fantasy"
                    coverGrad="from-stone-900 via-amber-955 to-neutral-950 text-amber-200 border-amber-500/20"
                    size="md"
                  />
                </div>
              </div>

              {/* Floating review card over cover */}
              <div className="absolute -bottom-6 -left-6 z-20 glass-panel border border-amber-500/20 p-4 rounded-lg shadow-2xl max-w-[240px] animate-bounce-slow">
                <div className="flex items-center space-x-1.5 text-amber-500 mb-1">
                  <p className="text-xs font-mono font-bold">5.0 Rating</p>
                  <p className="text-[10px]">★★★★★</p>
                </div>
                <p className="text-[11px] font-sans text-zinc-200 italic leading-snug">
                  "A pristine media entity. Their post-spotlight page is a gold standard for my author portfolio."
                </p>
                <p className="text-[9px] font-mono uppercase tracking-widest text-zinc-500 mt-2">
                  — Clara Oswald, Historian
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 2. CORPORATE SPONSORS & PARTNERSHIP BADGES */}
      <section className="border-y border-zinc-900/50 bg-zinc-950/30 py-8 relative" id="partnerships">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-[10px] font-mono tracking-widest text-zinc-500 uppercase mb-5">
            Endorsed & Trusted by Renowned Literary Entities
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 opacity-40 hover:opacity-75 transition-all">
            {partnerLogos.map((p, idx) => (
              <div key={idx} className="flex items-center space-x-1.5 text-zinc-400">
                <Award className="w-5 h-5 text-amber-500/80" />
                <span className="font-display font-bold text-xs uppercase tracking-widest">{p.name}</span>
                <span className="text-[10px] font-mono bg-zinc-800 text-zinc-400 py-0.5 px-1 rounded">{p.logo}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. LITERARY QUOTES CAROUSEL */}
      <section className="max-w-4xl mx-auto text-center px-4" id="literary-quotes">
        <div className="relative py-10 rounded-2xl glass-panel border border-zinc-90s/20 bg-zinc-950/50 px-8">
          <div className="absolute top-4 left-6 text-6xl text-amber-500/10 font-serif">“</div>
          <p className="text-lg sm:text-xl font-serif text-amber-100 italic tracking-wide max-w-2.5xl mx-auto leading-relaxed">
            {literaryQuotes[activeQuote].text}
          </p>
          <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mt-4">
            — {literaryQuotes[activeQuote].author}
          </p>
          {/* Pagination Indicators */}
          <div className="flex justify-center space-x-1.5 mt-6">
            {literaryQuotes.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveQuote(idx)}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  activeQuote === idx ? 'bg-amber-500 w-4' : 'bg-zinc-700'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. UPCOMING SPOTLIGHT LINEUP CONTAINER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="upcoming-showcase">
        
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-12 border-b border-zinc-900/60 pb-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-amber-500 font-medium">Spotlight Schedule</span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1">
              Upcoming Spotlight Events
            </h2>
          </div>
          <button 
            onClick={() => onNavigate('#/events')} 
            className="text-xs font-mono uppercase text-amber-500 hover:text-amber-400 tracking-wider flex items-center space-x-1 mt-2 md:mt-0"
          >
            <span>View Full Lineup</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {upcomingEvents.length === 0 ? (
          <div className="text-center py-12 glass-panel rounded-xl border border-dashed border-zinc-800">
            <Calendar className="w-12 h-12 text-zinc-650 mx-auto mb-3" />
            <p className="text-sm font-mono text-zinc-500">No upcoming spotlights on this cycle.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingEvents.map((event) => {
              // Standard UTC formatter
              const dateObj = new Date(event.dateTime);
              const formattedDate = dateObj.toLocaleDateString('en-US', {
                month: 'short', day: 'numeric', year: 'numeric'
              });
              const formattedTime = dateObj.toLocaleTimeString('en-US', {
                hour: 'numeric', minute: '2-digit', timeZoneName: 'short'
              });

              return (
                <div 
                  key={event.id}
                  onClick={() => onNavigate(`#/events/${event.slug}`)}
                  className="glass-panel glass-panel-hover rounded-xl p-5 flex flex-col justify-between cursor-pointer border border-zinc-800"
                >
                  <div>
                    {/* Cover Display */}
                    <div className="flex justify-center mb-6 transform group-hover:scale-105 transition-transform">
                      <BookCover 
                        title={event.title}
                        authorName={event.authorName}
                        genre={event.bookGenre}
                        coverGrad={event.bookCoverColor}
                        size="md"
                      />
                    </div>

                    {/* Metadata indicators */}
                    <div className="flex items-center space-x-2 mb-3.5">
                      <span className="text-[9px] font-mono px-2 py-0.5 bg-amber-500/10 text-amber-300 rounded border border-amber-500/20 uppercase tracking-wider">
                        ★ LIVE INTERVIEW
                      </span>
                      <span className="text-[10px] font-mono text-zinc-500">{event.bookGenre.split(' / ')[0]}</span>
                    </div>

                    {/* Book & Author Title */}
                    <h3 className="font-serif text-lg font-semibold text-white tracking-tight line-clamp-1 group-hover:text-amber-400 transition-colors">
                      {event.title}
                    </h3>
                    <p className="text-xs font-mono text-zinc-400 mt-1 uppercase tracking-widest">{event.authorName}</p>
                    
                    {/* Event Description snippet */}
                    <p className="text-zinc-400 text-xs mt-3 line-clamp-2 leading-relaxed">
                      {event.bookSummary}
                    </p>
                  </div>

                  {/* Booking details Footer */}
                  <div className="border-t border-zinc-900 pt-4 mt-6 flex flex-col space-y-3">
                    <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500">
                      <span className="flex items-center space-x-1 text-zinc-400">
                        <Clock className="w-3.5 h-3.5 text-amber-500/60" />
                        <span>{formattedDate}</span>
                      </span>
                      <span className="text-amber-500">{formattedTime}</span>
                    </div>

                    <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 pt-1">
                      <span>Expected: {event.expectedAudience.split(' ')[0]} attending</span>
                      <span className="text-emerald-400 flex items-center space-x-0.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping inline-block mr-1" />
                        <span>Open RSVP</span>
                      </span>
                    </div>

                    <div className="w-full text-center py-2 bg-zinc-900 border border-zinc-800 text-white font-mono text-[10px] uppercase tracking-wider rounded group-hover:border-amber-500/30 transition-all">
                      Spotlight Reservation
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 5. ARCHIVE HIGHLIGHTS: High-end past results */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 bg-gradient-to-b from-transparent via-zinc-950/20 to-transparent py-4" id="recent-recap">
        
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-12 border-b border-zinc-900/60 pb-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-amber-500 font-medium">Verified Historical Record</span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1">
              Past Spotlight Sagas
            </h2>
          </div>
          <button 
            onClick={() => onNavigate('#/archive')} 
            className="text-xs font-mono uppercase text-amber-500 hover:text-amber-400 tracking-wider flex items-center space-x-1 mt-2 md:mt-0"
          >
            <span>View Full Archive (20+ Books)</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pastEvents.map((event) => (
            <div 
              key={event.id}
              onClick={() => onNavigate(`#/events/${event.slug}`)}
              className="glass-panel glass-panel-hover rounded-xl p-5 flex flex-col justify-between cursor-pointer border border-zinc-900"
            >
              <div>
                {/* Book cover in past style (slightly gray scaled or framed beautifully) */}
                <div className="flex justify-center mb-6 relative group">
                  <BookCover 
                    title={event.title}
                    authorName={event.authorName}
                    genre={event.bookGenre}
                    coverGrad={event.bookCoverColor}
                    size="md"
                  />
                  {/* Backdrop seal */}
                  <div className="absolute inset-0 bg-transparent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20">
                    <span className="px-3 py-1.5 bg-black/85 text-[10px] font-mono uppercase text-amber-400 rounded tracking-widest border border-amber-500/25">
                      View Event Recap
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-2 mb-3">
                  <span className="text-[9px] font-mono px-2 py-0.5 bg-zinc-900 text-zinc-400 rounded uppercase tracking-wider">
                    ✓ COMPLETED SESSION
                  </span>
                  <span className="text-[10px] font-mono text-zinc-550 text-zinc-500 font-medium">
                    {event.audienceSize} Readers RSVPd
                  </span>
                </div>

                <h3 className="font-serif text-lg font-semibold text-white tracking-tight line-clamp-1 uppercase">
                  {event.title}
                </h3>
                <p className="text-xs font-mono text-zinc-450 text-zinc-400 mt-1 uppercase tracking-widest">{event.authorName}</p>

                <p className="text-zinc-400 text-xs mt-3 line-clamp-2 leading-relaxed italic">
                  "{event.recapSummary || event.bookSummary}"
                </p>
              </div>

              {/* Event analytics */}
              <div className="border-t border-zinc-900 pt-4 mt-6">
                <div className="grid grid-cols-2 gap-2 text-center text-[10px] font-mono pb-2 border-b border-zinc-950/20">
                  <div className="bg-zinc-950/40 p-2 rounded border border-zinc-900">
                    <p className="text-zinc-500 font-mono uppercase text-[8px] tracking-wide">Attendees</p>
                    <p className="text-zinc-300 font-semibold mt-0.5">{event.audienceSize || 180}</p>
                  </div>
                  <div className="bg-zinc-950/40 p-2 rounded border border-zinc-900">
                    <p className="text-zinc-500 font-mono uppercase text-[8px] tracking-wide">Duration</p>
                    <p className="text-zinc-300 font-semibold mt-0.5">{event.durationMinutes} Min</p>
                  </div>
                </div>

                <div className="text-center mt-3 text-[10px] font-mono text-amber-500 uppercase tracking-wider">
                  Read Author Interview & Takeaways
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. STATISTICS BANNER BENTO */}
      <section className="bg-zinc-950 border-y border-zinc-900/50 py-16 text-center" id="metrics-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-mono uppercase tracking-widest text-amber-500 mb-2">Metrics of Literary Merit</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight mb-12">
            Why Successful Authors Trust Icon Book Club
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            
            <div className="flex flex-col items-center p-3">
              <div className="w-12 h-12 rounded bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-4">
                <Volume2 className="w-6 h-6 text-amber-500" />
              </div>
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                {stats.totalEvents}
              </p>
              <p className="text-[11px] font-mono uppercase tracking-widest text-zinc-550 text-zinc-500 mt-2">
                Conducted Spotlights
              </p>
            </div>

            <div className="flex flex-col items-center p-3 border-l border-zinc-900">
              <div className="w-12 h-12 rounded bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-amber-500" />
              </div>
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                {stats.totalAttendees}+
              </p>
              <p className="text-[11px] font-mono uppercase tracking-widest text-zinc-550 text-zinc-500 mt-2">
                Readers Engaged
              </p>
            </div>

            <div className="flex flex-col items-center p-3 border-l border-zinc-900">
              <div className="w-12 h-12 rounded bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-amber-500" />
              </div>
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                {stats.satisfactionRate}%
              </p>
              <p className="text-[11px] font-mono uppercase tracking-widest text-zinc-550 text-zinc-500 mt-2">
                Author Approval Rate
              </p>
            </div>

            <div className="flex flex-col items-center p-3 border-l border-zinc-900">
              <div className="w-12 h-12 rounded bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-amber-500" />
              </div>
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                8,450+
              </p>
              <p className="text-[11px] font-mono uppercase tracking-widest text-zinc-550 text-zinc-500 mt-2">
                Gilded Subscribers
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 7. PREMIUM AUTHOR TESTIMONIAL CAROUSEL */}
      <section className="max-w-5xl mx-auto px-4" id="testimonials">
        <div className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-amber-500">Endorsements</span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
            Endorsed by Spotlight Scholars
          </h2>
        </div>

        {featuredTestimonials.length > 0 && (
          <div className="glass-panel rounded-xl border border-zinc-900 p-8 md:p-12 relative">
            <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
              
              {/* Avatar details */}
              <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-3 shrink-0">
                <img 
                  src={featuredTestimonials[activeTestimonial].avatar} 
                  alt={featuredTestimonials[activeTestimonial].authorName}
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 rounded-full border border-amber-500/20 object-cover"
                />
                <div>
                  <h4 className="font-sans font-semibold text-white tracking-tight uppercase">
                    {featuredTestimonials[activeTestimonial].authorName}
                  </h4>
                  <p className="text-[11px] font-mono text-amber-550 text-amber-500 uppercase tracking-wider">
                    {featuredTestimonials[activeTestimonial].authorGenre}
                  </p>
                  <p className="text-[10px] font-mono text-zinc-500 leading-tight">
                    Book: "{featuredTestimonials[activeTestimonial].authorBook}"
                  </p>
                </div>
              </div>

              {/* Speech */}
              <div className="flex flex-col space-y-4">
                <p className="text-zinc-500 text-5xl font-serif leading-none mt-[-10px]">“</p>
                <p className="text-zinc-300 font-serif italic text-base leading-relaxed tracking-wide">
                  {featuredTestimonials[activeTestimonial].text}
                </p>
                <div className="flex text-amber-500 text-xs">
                  {Array.from({ length: featuredTestimonials[activeTestimonial].rating }).map((_, idx) => (
                    <span key={idx}>★</span>
                  ))}
                </div>
              </div>

            </div>

            {/* Carousel navigation */}
            <div className="flex justify-center md:justify-end space-x-2 mt-8 md:mt-2">
              {featuredTestimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`px-3 py-1 rounded text-xs font-mono border transition-all ${
                    activeTestimonial === idx 
                      ? 'bg-amber-500/20 text-amber-400 border-amber-500/40' 
                      : 'bg-zinc-950 text-zinc-500 border-zinc-900 hover:text-zinc-300'
                  }`}
                >
                  0{idx + 1}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 8. DETAILED FAQ SYSTEM */}
      <section className="max-w-4xl mx-auto px-4" id="faq">
        <div className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-amber-500">FAQ</span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
            Answers for Featured Authors
          </h2>
        </div>

        {faqs.length > 0 && (
          <div className="space-y-4">
            {faqs.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div 
                  key={faq.id}
                  className="glass-panel rounded-lg border border-zinc-900 overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                    className="w-full text-left px-6 py-4 flex justify-between items-center bg-zinc-950/20 hover:bg-zinc-950/40 transition-colors"
                  >
                    <span className="font-sans font-medium text-white tracking-tight sm:text-sm text-xs">
                      {faq.question}
                    </span>
                    <span className="text-amber-500 text-lg ml-2 font-mono">
                      {isOpen ? '—' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-2 text-zinc-400 text-xs sm:text-sm leading-relaxed border-t border-zinc-900/40 bg-zinc-950/10">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

    </div>
  );
};

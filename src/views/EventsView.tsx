import React, { useState, useEffect } from 'react';
import { useClubState } from '../context/ClubStateContext';
import { BookCover } from '../components/BookCover';
import { Search, SlidersHorizontal, Calendar, Clock, AlertTriangle, Users } from 'lucide-react';

interface EventsViewProps {
  onNavigate: (hash: string) => void;
}

// ⏳ Tiny high-fidelity countdown timer subcomponent
export const CountdownTimer: React.FC<{ targetDate: string }> = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0, finished: false });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(targetDate) - +new Date();
      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, finished: true });
        return;
      }
      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
        finished: false
      });
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  if (timeLeft.finished) {
    return <span className="text-zinc-500 font-mono text-[10px]">Session Completed</span>;
  }

  return (
    <div className="flex items-center space-x-2.5 font-mono text-zinc-300">
      <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0" />
      <span className="text-amber-500 text-[10px] uppercase font-bold tracking-widest mr-1">Starts in:</span>
      <div className="flex space-x-1 text-xs font-semibold">
        <span>{String(timeLeft.days).padStart(2, '0')}d</span>
        <span className="text-zinc-650 text-zinc-500">:</span>
        <span>{String(timeLeft.hours).padStart(2, '0')}h</span>
        <span className="text-zinc-650 text-zinc-500">:</span>
        <span>{String(timeLeft.minutes).padStart(2, '0')}m</span>
        <span className="text-zinc-650 text-zinc-500">:</span>
        <span className="text-amber-500/80">{String(timeLeft.seconds).padStart(2, '0')}s</span>
      </div>
    </div>
  );
};

export const EventsView: React.FC<EventsViewProps> = ({ onNavigate }) => {
  const { events } = useClubState();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');

  const upcomingEvents = events.filter(e => e.status === 'upcoming');

  // Gather unique genres
  const genres = ['all', ...Array.from(new Set(upcomingEvents.map(e => e.bookGenre.split(' / ')[0].trim())))];

  // Perform filtering
  const filteredEvents = upcomingEvents.filter(e => {
    const matchesSearch = 
      e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.authorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.bookSummary.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesGenre = selectedGenre === 'all' || e.bookGenre.toLowerCase().includes(selectedGenre.toLowerCase());

    return matchesSearch && matchesGenre;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 min-h-screen" id="events-view">
      
      {/* Search Header Banner */}
      <div className="text-center max-w-3xl mx-auto mb-16 pt-8">
        <span className="text-xs font-mono uppercase tracking-widest text-amber-500">Intimate virtual salons</span>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight mt-1">
          The Upcoming Spotlight Calendar
        </h1>
        <p className="text-zinc-400 text-sm mt-4 leading-relaxed max-w-2xl mx-auto">
          Attend exclusive live video conferences hosted on private webinar lines. Dive into setting anatomy, historical models, magic architectures, and real writing methodologies alongside prestigious thinkers.
        </p>
      </div>

      {/* Control Board */}
      <div className="glass-panel rounded-xl border border-zinc-900 p-4 mb-12 flex flex-col md:flex-row gap-4 items-center justify-between">
        
        {/* Search input */}
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input 
            type="text"
            placeholder="Search by book title, author, key term..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-zinc-950 border border-zinc-900 rounded text-xs text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-amber-500/35 focus:border-amber-500/35"
          />
        </div>

        {/* Genre filtering list */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <span className="text-xs font-mono text-zinc-500 mr-2 flex items-center space-x-1">
            <SlidersHorizontal className="w-3 text-amber-500" />
            <span>Genre Filter:</span>
          </span>
          {genres.map((g) => (
            <button
              key={g}
              onClick={() => setSelectedGenre(g)}
              className={`px-3 py-1.5 rounded text-[10px] font-mono uppercase tracking-wider border transition-all ${
                selectedGenre === g
                  ? 'bg-amber-500/10 text-amber-300 border-amber-500/40'
                  : 'bg-zinc-950 text-zinc-400 border-zinc-900 hover:text-zinc-200 hover:border-zinc-800'
              }`}
            >
              {g}
            </button>
          ))}
        </div>

      </div>

      {/* Events loop layout */}
      {filteredEvents.length === 0 ? (
        <div className="text-center py-24 glass-panel border border-dashed border-zinc-900 rounded-xl max-w-2xl mx-auto">
          <AlertTriangle className="w-12 h-12 text-amber-500/60 mx-auto mb-4" />
          <h3 className="font-display font-medium text-white text-base">Filters Yielded Empty State</h3>
          <p className="text-zinc-500 text-xs mt-2 font-mono">
            No dynamic spotlight matching "{searchQuery}" could be found on this track. Try another filter.
          </p>
        </div>
      ) : (
        <div className="space-y-10">
          {filteredEvents.map((event) => {
            const dateObj = new Date(event.dateTime);
            const dateStr = dateObj.toLocaleDateString('en-US', {
              weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'
            });
            const timeStr = dateObj.toLocaleTimeString('en-US', {
              hour: 'numeric', minute: '2-digit', timeZoneName: 'short'
            });

            return (
              <div 
                key={event.id}
                onClick={() => onNavigate(`#/events/${event.slug}`)}
                className="glass-panel glass-panel-hover rounded-xl border border-zinc-90 w-full p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center cursor-pointer relative overflow-hidden"
              >
                
                {/* 1. Spine Book Highlight Cover col */}
                <div className="md:col-span-3 flex justify-center shrink-0">
                  <div className="transform hover:scale-[1.03] transition-transform duration-300">
                    <BookCover 
                      title={event.title}
                      authorName={event.authorName}
                      genre={event.bookGenre}
                      coverGrad={event.bookCoverColor}
                      size="lg"
                    />
                  </div>
                </div>

                {/* 2. Core textual description */}
                <div className="md:col-span-6 flex flex-col space-y-4">
                  
                  {/* Category, tags & Expected audience badge */}
                  <div className="flex flex-wrap gap-2 items-center">
                    <span className="text-[10px] font-mono px-2.5 py-0.5 bg-amber-500/10 text-amber-400 border border-amber-500/25 rounded-full uppercase tracking-wider">
                      {event.bookGenre.split(' / ')[0]}
                    </span>
                    <span className="text-[10px] font-mono px-2.5 py-0.5 bg-zinc-900 text-zinc-400 border border-zinc-800 rounded-full flex items-center space-x-1">
                      <Users className="w-3 h-3 text-amber-500/70 mr-1" />
                      <span>{event.expectedAudience.split(' ')[0]} Gilded RSVPs</span>
                    </span>
                  </div>

                  <div>
                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white tracking-tight hover:text-amber-400 transition-colors">
                      {event.title}
                    </h2>
                    <p className="text-xs font-mono uppercase tracking-widest text-amber-500 mt-1">
                      by {event.authorName}
                    </p>
                  </div>

                  {/* Summary & Mini Bio */}
                  <div className="space-y-2">
                    <p className="text-zinc-300 text-xs leading-relaxed line-clamp-2">
                      <strong className="text-white">Synopsis:</strong> {event.bookSummary}
                    </p>
                    <p className="text-zinc-400 text-[11px] leading-relaxed line-clamp-2 border-l border-zinc-800 pl-3">
                      <strong className="text-zinc-300">Author Profile:</strong> {event.authorBio}
                    </p>
                  </div>

                  {/* Dynamic countdown element */}
                  <div className="pt-2">
                    <CountdownTimer targetDate={event.dateTime} />
                  </div>

                </div>

                {/* 3. Date actions right bar */}
                <div className="md:col-span-3 border-t md:border-t-0 md:border-l border-zinc-900 pt-6 md:pt-0 md:pl-8 flex flex-col justify-center space-y-4 text-center md:text-left h-full">
                  
                  <div className="space-y-1.5">
                    <span className="text-[9px] uppercase font-mono tracking-widest text-zinc-500">Live Date Session</span>
                    <p className="text-xs font-semibold text-white tracking-tight flex items-center justify-center md:justify-start space-x-1">
                      <Calendar className="w-3.5 h-3.5 text-amber-500 inline mr-1" />
                      <span>{dateStr.split(',')[1]}</span>
                    </p>
                    <p className="text-[10px] font-mono text-zinc-400">
                      {timeStr} ({event.durationMinutes} Minutes discussion)
                    </p>
                  </div>

                  {/* Interactive Buttons */}
                  <div className="space-y-2 pt-2">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate(`#/events/${event.slug}`);
                      }}
                      className="w-full text-center py-2.5 bg-gradient-to-r from-amber-600 to-amber-500 text-gray-950 font-display text-xs font-semibold uppercase tracking-wider rounded border border-transparent hover:shadow-lg transition-all"
                    >
                      Spotlight Details
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate(`#/events/${event.slug}`);
                      }}
                      className="w-full text-center py-2.5 bg-zinc-950 hover:bg-zinc-900 border border-zinc-850 text-zinc-300 hover:text-white font-mono text-[10px] uppercase tracking-wider rounded transition-all"
                    >
                      Reserve Spotlight RSVP
                    </button>
                  </div>

                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};

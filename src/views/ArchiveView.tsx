import React, { useState } from 'react';
import { useClubState } from '../context/ClubStateContext';
import { BookCover } from '../components/BookCover';
import { Search, Flame, Users, Calendar, Award, ShieldCheck, HelpCircle } from 'lucide-react';

interface ArchiveViewProps {
  onNavigate: (hash: string) => void;
}

export const ArchiveView: React.FC<ArchiveViewProps> = ({ onNavigate }) => {
  const { events } = useClubState();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');

  const pastEvents = events.filter(e => e.status === 'past');

  // Collect unique genres
  const genres = ['all', ...Array.from(new Set(pastEvents.map(e => e.bookGenre.split(' / ')[0].trim())))];

  // Perform multi-filter search
  const filteredArchive = pastEvents.filter(e => {
    const matchesSearch = 
      e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.authorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (e.recapSummary && e.recapSummary.toLowerCase().includes(searchQuery.toLowerCase())) ||
      e.bookGenre.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesGenre = selectedGenre === 'all' || e.bookGenre.toLowerCase().includes(selectedGenre.toLowerCase());

    return matchesSearch && matchesGenre;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 min-h-screen" id="archive-view">
      
      {/* Dynamic Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 pt-8">
        <span className="text-xs font-mono uppercase tracking-widest text-amber-500">Unrestricted Press Record</span>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight mt-1">
          The Gilded Spotlight Archive
        </h1>
        <p className="text-zinc-400 text-sm mt-4 leading-relaxed max-w-2xl mx-auto">
          We maintain an uneditable ledger of previous author events. Authors can browse these recaps to inspect our standard reader audience reach, question styling, and structural media quality of past completed sessions.
        </p>
      </div>

      {/* Trust Badging Metric Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        <div className="bg-zinc-950/40 p-4 rounded-lg border border-zinc-900 text-center flex flex-col items-center">
          <Users className="w-5 h-5 text-amber-500 mb-1" />
          <span className="text-xl font-bold text-white leading-none">20+ Spotlights</span>
          <span className="text-[9px] uppercase tracking-widest font-mono text-zinc-500 mt-1">Permanently Archived</span>
        </div>
        <div className="bg-zinc-950/40 p-4 rounded-lg border border-zinc-900 text-center flex flex-col items-center">
          <Award className="w-5 h-5 text-amber-500 mb-1" />
          <span className="text-xl font-bold text-white leading-none">170+ Attendees</span>
          <span className="text-[9px] uppercase tracking-widest font-mono text-zinc-500 mt-1">Average per event</span>
        </div>
        <div className="bg-zinc-950/40 p-4 rounded-lg border border-zinc-900 text-center flex flex-col items-center">
          <Flame className="w-5 h-5 text-amber-500 mb-1" />
          <span className="text-xl font-bold text-white leading-none">99.4% Rating</span>
          <span className="text-[9px] uppercase tracking-widest font-mono text-zinc-500 mt-1">Author Satisfaction</span>
        </div>
        <div className="bg-zinc-950/40 p-4 rounded-lg border border-zinc-900 text-center flex flex-col items-center">
          <ShieldCheck className="w-5 h-5 text-amber-500 mb-1" />
          <span className="text-xl font-bold text-white leading-none">Verified Recaps</span>
          <span className="text-[9px] uppercase tracking-widest font-mono text-zinc-500 mt-1">Literary Credibility</span>
        </div>
      </div>

      {/* Control board filters */}
      <div className="glass-panel rounded-xl border border-zinc-950 p-4 mb-10 flex flex-col md:flex-row gap-4 items-center justify-between">
        
        {/* Search input */}
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input 
            type="text"
            placeholder="Search archival book recaps, authors, topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-zinc-950 border border-zinc-900 rounded text-xs text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-amber-500/35 focus:border-amber-500/35"
          />
        </div>

        {/* Genre filters */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {genres.map((g) => (
            <button
              key={g}
              onClick={() => setSelectedGenre(g)}
              className={`px-3 py-1.5 rounded text-[10px] font-mono uppercase tracking-wider border transition-all ${
                selectedGenre === g
                  ? 'bg-amber-500/10 text-amber-300 border-amber-500/40'
                  : 'bg-zinc-950 text-zinc-400 border-zinc-900 hover:text-zinc-200'
              }`}
            >
              {g}
            </button>
          ))}
        </div>

      </div>

      {/* Archive Grid Grid layout (Minimum 20 initially) */}
      {filteredArchive.length === 0 ? (
        <div className="text-center py-20 bg-zinc-950/20 border border-dashed border-zinc-900 rounded-xl max-w-xl mx-auto p-8">
          <HelpCircle className="w-10 h-10 text-amber-500/50 mx-auto mb-3" />
          <p className="text-sm font-mono text-zinc-400">No archival events correspond to your query.</p>
          <button 
            onClick={() => { setSearchQuery(''); setSelectedGenre('all'); }}
            className="mt-4 px-4 py-2 bg-zinc-900 border border-zinc-805 text-zinc-300 text-xs font-mono rounded hover:text-white"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredArchive.map((event) => {
            const dateObj = new Date(event.dateTime);
            const dateOptions: Intl.DateTimeFormatOptions = { month: 'short', year: 'numeric' };
            const formattedDate = dateObj.toLocaleDateString('en-US', dateOptions);

            return (
              <div
                key={event.id}
                onClick={() => onNavigate(`#/events/${event.slug}`)}
                className="glass-panel glass-panel-hover rounded-xl p-4 flex flex-col justify-between border border-zinc-900 cursor-pointer text-left relative group overflow-hidden"
              >
                
                {/* Book cover visual block */}
                <div>
                  <div className="flex justify-center mb-4 transition-transform duration-300 transform group-hover:scale-[1.02]">
                    <BookCover 
                      title={event.title}
                      authorName={event.authorName}
                      genre={event.bookGenre}
                      coverGrad={event.bookCoverColor}
                      size="md"
                    />
                  </div>

                  {/* Metadata labels */}
                  <div className="flex items-center justify-between text-[9px] font-mono text-zinc-500 mb-2">
                    <span className="uppercase tracking-wider text-amber-505 font-medium">{event.bookGenre.split(' / ')[0]}</span>
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3 text-zinc-650" />
                      <span>{formattedDate}</span>
                    </span>
                  </div>

                  {/* Title & Author */}
                  <h3 className="font-serif text-sm font-semibold text-white tracking-tight leading-snug line-clamp-1">
                    {event.title}
                  </h3>
                  <p className="text-[10px] font-mono text-zinc-400 tracking-wider uppercase mt-0.5 truncate">
                    {event.authorName}
                  </p>

                  <p className="text-zinc-400 text-[11px] leading-relaxed mt-2.5 line-clamp-2 italic">
                    "{event.recapSummary || event.bookSummary}"
                  </p>
                </div>

                {/* Card footer details */}
                <div className="border-t border-zinc-900 pt-3 mt-4 flex items-center justify-between">
                  <div className="text-[10px] font-mono text-zinc-505 text-zinc-400">
                    <strong className="text-white">{event.audienceSize || 180}</strong> attending
                  </div>
                  <span className="text-[10px] font-mono text-amber-500 uppercase tracking-widest flex items-center space-x-0.5 hover:text-amber-400">
                    <span>Recap Details</span>
                    <span>→</span>
                  </span>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};

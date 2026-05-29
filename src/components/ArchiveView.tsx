import React, { useState } from 'react';
import { Search, Users, Award, Star, BookOpen, AlertCircle, Calendar } from 'lucide-react';
import { Ja } from '../context/AppContext';
import BookCover from './BookCover';

interface ArchiveViewProps { onNavigate: (hash: string) => void; }

export default function ArchiveView({ onNavigate }: ArchiveViewProps) {
  const { events } = Ja();
  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("all");

  const pastEvents = events.filter(e => e.status === "past");
  const genres = ["all", ...Array.from(new Set(pastEvents.map(e => e.bookGenre.split(" / ")[0].trim())))];
  const filtered = pastEvents.filter(e => {
    const matchesSearch = e.title.toLowerCase().includes(search.toLowerCase()) || e.authorName.toLowerCase().includes(search.toLowerCase()) || (e.recapSummary && e.recapSummary.toLowerCase().includes(search.toLowerCase())) || e.bookGenre.toLowerCase().includes(search.toLowerCase());
    const matchesGenre = selectedGenre === "all" || e.bookGenre.toLowerCase().includes(selectedGenre.toLowerCase());
    return matchesSearch && matchesGenre;
  });

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8" style={{ paddingTop: 112, paddingBottom: 80, minHeight: '100vh' }} id="archive-view">

      {/* Header */}
      <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 48px' }}>
        <span className="eyebrow">Unrestricted Press Record</span>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(28px,4vw,44px)', fontWeight: 700, color: 'var(--text)', margin: '8px 0 16px', lineHeight: 1.2 }}>The Gilded Spotlight Archive</h1>
        <p style={{ fontSize: 14, color: 'var(--text-2)', lineHeight: 1.75, margin: 0 }}>
          We maintain an uneditable ledger of previous author events. Authors can browse these recaps to inspect our standard reader audience reach, question styling, and structural media quality of past completed sessions.
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4" style={{ gap: 12, marginBottom: 36 }}>
        {[
          { icon: BookOpen, val: '20+ Spotlights', label: 'Permanently Archived' },
          { icon: Users, val: '170+ Attendees', label: 'Average per event' },
          { icon: Star, val: '99.4% Rating', label: 'Author Satisfaction' },
          { icon: Award, val: 'Verified Recaps', label: 'Literary Credibility' },
        ].map(({ icon: Icon, val, label }, i) => (
          <div key={i} className="card" style={{ padding: '18px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, textAlign: 'center' }}>
            <Icon style={{ width: 18, height: 18, color: 'var(--gold)' }} />
            <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)', fontFamily: 'var(--font-serif)' }}>{val}</span>
            <span style={{ fontSize: 9, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>{label}</span>
          </div>
        ))}
      </div>

      {/* Filter bar */}
      <div className="card" style={{ padding: '16px 20px', marginBottom: 32, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div className="flex flex-col md:flex-row" style={{ gap: 12, alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ position: 'relative', width: '100%', maxWidth: 400 }}>
            <Search style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', width: 15, height: 15, color: 'var(--text-3)' }} />
            <input type="text" placeholder="Search archival book recaps, authors, topics..." value={search} onChange={e => setSearch(e.target.value)} className="field" style={{ paddingLeft: 38, fontSize: 12 }} />
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
            {genres.map(g => (
              <button key={g} onClick={() => setSelectedGenre(g)}
                style={{ padding: '5px 12px', borderRadius: 20, fontSize: 10, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.06em', cursor: 'pointer', transition: 'all 0.18s', background: selectedGenre === g ? 'var(--gold-dim)' : 'var(--bg-raised)', color: selectedGenre === g ? 'var(--gold-lt)' : 'var(--text-2)', border: `1px solid ${selectedGenre === g ? 'var(--border-gold)' : 'var(--border)'}` }}>
                {g}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '64px 24px', border: '1px dashed var(--border-md)', borderRadius: 12, maxWidth: 440, margin: '0 auto' }}>
          <AlertCircle style={{ width: 36, height: 36, color: 'var(--text-3)', margin: '0 auto 12px' }} />
          <p style={{ fontSize: 13, color: 'var(--text-2)', margin: '0 0 16px' }}>No archival events correspond to your query.</p>
          <button onClick={() => { setSearch(""); setSelectedGenre("all"); }} className="btn-secondary" style={{ fontSize: 12, padding: '8px 18px' }}>Clear Filters</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" style={{ gap: 16 }}>
          {filtered.map(evt => {
            const dt = new Date(evt.dateTime);
            const formattedDate = dt.toLocaleDateString("en-US", { month: "short", year: "numeric" });
            return (
              <div key={evt.id} onClick={() => onNavigate(`#/events/${evt.slug}`)} className="card card-hover" style={{ padding: 16, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', cursor: 'pointer' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
                    <BookCover title={evt.title} authorName={evt.authorName} genre={evt.bookGenre} coverGrad={evt.bookCoverColor} size="md" />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <span style={{ fontSize: 10, color: 'var(--gold)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.07em', fontWeight: 500 }}>{evt.bookGenre.split(" / ")[0]}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 10, color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>
                      <Calendar style={{ width: 10, height: 10 }} />{formattedDate}
                    </span>
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 15, fontWeight: 600, color: 'var(--text)', margin: '0 0 3px', lineHeight: 1.3 }}>{evt.title}</h3>
                  <p style={{ fontSize: 11, color: 'var(--text-2)', fontFamily: 'var(--font-mono)', margin: '0 0 10px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{evt.authorName}</p>
                  <p style={{ fontSize: 12, color: 'var(--text-2)', lineHeight: 1.65, fontStyle: 'italic', margin: 0, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>"{evt.recapSummary || evt.bookSummary}"</p>
                </div>
                <div style={{ borderTop: '1px solid var(--border)', marginTop: 14, paddingTop: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 12, color: 'var(--text-2)', fontFamily: 'var(--font-mono)' }}><strong style={{ color: 'var(--text)' }}>{evt.audienceSize || 180}</strong> attending</span>
                  <span style={{ fontSize: 10, color: 'var(--gold)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.07em', fontWeight: 600 }}>Recap Details →</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

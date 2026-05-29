import React, { useState } from 'react';
import { Search, Tag, Users, Calendar, Clock, AlertCircle } from 'lucide-react';
import { Ja } from '../context/AppContext';
import BookCover from './BookCover';
import CountdownTimer from './CountdownTimer';

interface EventsViewProps { onNavigate: (hash: string) => void; }

export default function EventsView({ onNavigate }: EventsViewProps) {
  const { events } = Ja();
  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("all");

  const upcoming = events.filter(e => e.status === "upcoming");
  const genres = ["all", ...Array.from(new Set(upcoming.map(e => e.bookGenre.split(" / ")[0].trim())))];
  const filtered = upcoming.filter(e => {
    const matchesSearch = e.title.toLowerCase().includes(search.toLowerCase()) || e.authorName.toLowerCase().includes(search.toLowerCase()) || e.bookSummary.toLowerCase().includes(search.toLowerCase());
    const matchesGenre = selectedGenre === "all" || e.bookGenre.toLowerCase().includes(selectedGenre.toLowerCase());
    return matchesSearch && matchesGenre;
  });

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8" style={{ paddingTop: 112, paddingBottom: 80, minHeight: '100vh' }} id="events-view">

      {/* Header */}
      <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 56px' }}>
        <span className="eyebrow">Intimate virtual salons</span>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(28px,4vw,44px)', fontWeight: 700, color: 'var(--text)', margin: '8px 0 16px', lineHeight: 1.2 }}>The Upcoming Spotlight Calendar</h1>
        <p style={{ fontSize: 14, color: 'var(--text-2)', lineHeight: 1.75, margin: 0 }}>
          Attend exclusive live video conferences hosted on private webinar lines. Dive into setting anatomy, historical models, magic architectures, and real writing methodologies alongside prestigious thinkers.
        </p>
      </div>

      {/* Filter bar */}
      <div className="card" style={{ padding: '16px 20px', marginBottom: 36, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div className="flex flex-col md:flex-row" style={{ gap: 12, alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ position: 'relative', width: '100%', maxWidth: 400 }}>
            <Search style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', width: 15, height: 15, color: 'var(--text-3)' }} />
            <input type="text" placeholder="Search by book title, author, key term..." value={search} onChange={e => setSearch(e.target.value)}
              className="field" style={{ paddingLeft: 38, fontSize: 12 }} />
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, alignItems: 'center' }}>
            <span style={{ fontSize: 11, color: 'var(--text-3)', fontFamily: 'var(--font-mono)', display: 'flex', alignItems: 'center', gap: 5 }}>
              <Tag style={{ width: 12, height: 12, color: 'var(--gold)' }} /> Genre Filter:
            </span>
            {genres.map(g => (
              <button key={g} onClick={() => setSelectedGenre(g)}
                style={{ padding: '5px 12px', borderRadius: 20, fontSize: 10, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.06em', cursor: 'pointer', transition: 'all 0.18s', background: selectedGenre === g ? 'var(--gold-dim)' : 'var(--bg-raised)', color: selectedGenre === g ? 'var(--gold-lt)' : 'var(--text-2)', border: `1px solid ${selectedGenre === g ? 'var(--border-gold)' : 'var(--border)'}` }}>
                {g}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Event list */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '64px 24px', border: '1px dashed var(--border-md)', borderRadius: 12, maxWidth: 520, margin: '0 auto' }}>
          <AlertCircle style={{ width: 40, height: 40, color: 'var(--text-3)', margin: '0 auto 16px' }} />
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 18, fontWeight: 600, color: 'var(--text)', margin: '0 0 8px' }}>Filters Yielded Empty State</h3>
          <p style={{ fontSize: 12, color: 'var(--text-2)', fontFamily: 'var(--font-mono)', margin: 0 }}>No dynamic spotlight matching "{search}" could be found on this track. Try another filter.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {filtered.map(evt => {
            const dt = new Date(evt.dateTime);
            const dateFull = dt.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
            const timeZoneStr = dt.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZoneName: "short" });
            return (
              <div key={evt.id} onClick={() => onNavigate(`#/events/${evt.slug}`)} className="card card-hover" style={{ padding: '28px 32px', cursor: 'pointer', position: 'relative', overflow: 'hidden' }}>
                <div className="grid grid-cols-1 md:grid-cols-12" style={{ gap: 28, alignItems: 'center' }}>

                  {/* Book cover */}
                  <div className="md:col-span-2" style={{ display: 'flex', justifyContent: 'center', flexShrink: 0 }}>
                    <BookCover title={evt.title} authorName={evt.authorName} genre={evt.bookGenre} coverGrad={evt.bookCoverColor} size="lg" />
                  </div>

                  {/* Info */}
                  <div className="md:col-span-7" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                      <span className="badge badge-gold">{evt.bookGenre.split(" / ")[0]}</span>
                      <span className="badge badge-neutral"><Users style={{ width: 10, height: 10 }} />{evt.expectedAudience.split(" ")[0]} Gilded RSVPs</span>
                    </div>
                    <div>
                      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 24, fontWeight: 700, color: 'var(--text)', margin: '0 0 6px', lineHeight: 1.25 }}>{evt.title}</h2>
                      <p style={{ fontSize: 11, color: 'var(--gold)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.08em', margin: 0 }}>by {evt.authorName}</p>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      <p style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.65, margin: 0, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        <strong style={{ color: 'var(--text)', fontWeight: 500 }}>Synopsis:</strong> {evt.bookSummary}
                      </p>
                      <p style={{ fontSize: 12, color: 'var(--text-3)', lineHeight: 1.65, margin: 0, paddingLeft: 12, borderLeft: '2px solid var(--border-md)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        <strong style={{ color: 'var(--text-2)', fontWeight: 500 }}>Author Profile:</strong> {evt.authorBio}
                      </p>
                    </div>
                    <div><CountdownTimer targetDate={evt.dateTime} /></div>
                  </div>

                  {/* RSVP panel */}
                  <div className="md:col-span-3" style={{ borderLeft: '1px solid var(--border)', paddingLeft: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                      <span style={{ fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>Live Date Session</span>
                      <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', margin: 0, display: 'flex', alignItems: 'center', gap: 6 }}>
                        <Calendar style={{ width: 13, height: 13, color: 'var(--gold)' }} />
                        {dateFull.split(",")[1]?.trim()}
                      </p>
                      <p style={{ fontSize: 11, color: 'var(--text-2)', fontFamily: 'var(--font-mono)', margin: 0 }}>{timeZoneStr} ({evt.durationMinutes} Minutes discussion)</p>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      <button onClick={e => { e.stopPropagation(); onNavigate(`#/events/${evt.slug}`); }} className="btn-primary" style={{ width: '100%', fontSize: 12, padding: '10px 16px' }}>
                        Spotlight Details
                      </button>
                      <button onClick={e => { e.stopPropagation(); onNavigate(`#/events/${evt.slug}`); }} className="btn-secondary" style={{ width: '100%', fontSize: 12, padding: '10px 16px' }}>
                        Reserve Spotlight RSVP
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

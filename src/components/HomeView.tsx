import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, BookOpen, Clock, Users, Star, Award, Search, HelpCircle, ChevronRight, ChevronDown } from 'lucide-react';
import { Ja } from '../context/AppContext';
import BookCover from './BookCover';
import CountdownTimer from './CountdownTimer';

interface HomeViewProps { onNavigate: (hash: string) => void; }

const PARTNERSHIPS = [
  { name: "The Paris Reviewers", logo: "⚜" },
  { name: "Hugo Guild", logo: "★" },
  { name: "Nebula Society", logo: "✦" },
  { name: "Speculative Union", logo: "◈" },
];

const LITERARY_QUOTES = [
  { text: "Great books are not written to answer questions; they are written to expose the silence which precedes them.", author: "Clara Oswald" },
  { text: "The magic system of a novel represents the rules of its cosmos. Violate them, and the stars will fade.", author: "Marcus Vance" },
  { text: "To write is to create an empty room, then wait with a candle until a ghost enters.", author: "Sarah K. Larsson" },
  { text: "Memory is a coin we barter with. Authors spend it to buy their protagonists eternal shape.", author: "Julian C. Alvarez" }
];

export default function HomeView({ onNavigate }: HomeViewProps) {
  const { events, testimonials, faqs, stats } = Ja();
  const [activeTestiIdx, setActiveTestiIdx] = useState(0);
  const [activeFaqId, setActiveFaqId] = useState<string | null>(null);
  const [currentQuoteIdx, setCurrentQuoteIdx] = useState(0);

  const upcomingEvents = events.filter(e => e.status === "upcoming").slice(0, 3);
  const pastEvents = events.filter(e => e.status === "past").slice(0, 3);
  const featuredTestimonials = testimonials.filter(t => t.featured);

  useEffect(() => {
    const timer = setInterval(() => setCurrentQuoteIdx(prev => (prev + 1) % LITERARY_QUOTES.length), 8000);
    return () => clearInterval(timer);
  }, []);

  const S: React.CSSProperties = {};

  return (
    <div style={{ paddingTop: 68 }} id="home-view">

      {/* ── HERO ────────────────────────────────────────────────── */}
      <section style={{ padding: '72px 0 64px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '30%', left: '55%', width: 600, height: 600, background: 'rgba(194,150,54,0.07)', borderRadius: '50%', filter: 'blur(100px)', pointerEvents: 'none', zIndex: 0 }} />
        <div className="max-w-7xl mx-auto px-5 sm:px-8" style={{ position: 'relative', zIndex: 1 }}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Left: Text */}
            <div className="lg:col-span-7 flex flex-col" style={{ gap: 24 }}>
              <div style={{ alignSelf: 'flex-start' }}>
                <span className="badge badge-gold">
                  <Sparkles style={{ width: 11, height: 11 }} />
                  INVITATION SALON • HIGH DIALOGUE FOR AUTHORS
                </span>
              </div>

              <div>
                <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(36px, 5vw, 60px)', fontWeight: 700, color: 'var(--text)', lineHeight: 1.12, margin: 0 }}>
                  Where Elite Storytelling{' '}
                  <br className="hidden sm:block" />
                  <em className="gold-text-shimmer" style={{ fontWeight: 400, fontStyle: 'italic' }}>Finds its Spotlight.</em>
                </h1>
              </div>

              <p style={{ fontSize: 16, color: 'var(--text-2)', lineHeight: 1.75, maxWidth: 520, margin: 0 }}>
                We coordinate highly respected virtual spotlight events and author interviews sponsored by literary guilds. We pair your creative prose research with an audience of avid, design-appreciating readers.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <button onClick={() => onNavigate("#/apply")} className="btn-primary">
                  Apply for Spotlight <ArrowRight style={{ width: 15, height: 15 }} />
                </button>
                <button onClick={() => onNavigate("#/archive")} className="btn-secondary">
                  Browse Past 24 Spotlights <BookOpen style={{ width: 15, height: 15 }} />
                </button>
              </div>

              {/* Metrics */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0, borderTop: '1px solid var(--border)', paddingTop: 24, maxWidth: 480 }}>
                {[
                  { val: "99.4%", label: "Author Rating" },
                  { val: "170+", label: "Avg Attendees" },
                  { val: "Accredited", label: "Intellectual Guild" },
                ].map((m, i) => (
                  <div key={i} style={{ paddingLeft: i > 0 ? 20 : 0, borderLeft: i > 0 ? '1px solid var(--border)' : 'none' }}>
                    <p style={{ fontSize: 22, fontWeight: 700, color: 'var(--text)', margin: 0, fontFamily: 'var(--font-serif)' }}>{m.val}</p>
                    <p style={{ fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-3)', marginTop: 5, fontFamily: 'var(--font-mono)' }}>{m.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Books */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', inset: 16, background: 'rgba(194,150,54,0.15)', borderRadius: 16, filter: 'blur(32px)', zIndex: 0 }} />
                <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: 12 }}>
                  <BookCover title="The Last Horizon" authorName="Dr. Evelyn Sterling" genre="Hard Sci-Fi / Space" coverGrad="from-slate-900 via-indigo-950 to-slate-950 text-indigo-200 border-indigo-500/20" size="xl" />
                  <div className="hidden sm:flex flex-col" style={{ gap: 14, transform: 'translateX(-20px) scale(0.88)', opacity: 0.38 }}>
                    <BookCover title="Echoes of Midnight" authorName="Sarah K. Larsson" genre="Nordic Noir" coverGrad="from-zinc-900 via-rose-955 to-neutral-950 text-rose-200 border-rose-500/20" size="md" />
                    <BookCover title="Whispers Between Worlds" authorName="Marcus Vance" genre="Dark Fantasy" coverGrad="from-stone-900 via-amber-955 to-neutral-950 text-amber-200 border-amber-500/25" size="md" />
                  </div>
                </div>

                {/* Floating mini review */}
                <div className="animate-bounce-slow" style={{ position: 'absolute', bottom: -20, left: -20, zIndex: 20, background: 'var(--bg-card)', border: '1px solid var(--border-gold)', borderRadius: 10, padding: '14px 16px', maxWidth: 230, boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                    <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--gold)', fontFamily: 'var(--font-mono)' }}>5.0 Rating</span>
                    <span style={{ fontSize: 10, color: 'var(--gold)' }}>★★★★★</span>
                  </div>
                  <p style={{ fontSize: 11, color: 'var(--text-2)', fontStyle: 'italic', lineHeight: 1.6, margin: 0 }}>
                    "A pristine media entity. Their post-spotlight page is a gold standard for my author portfolio."
                  </p>
                  <p style={{ fontSize: 9, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-3)', marginTop: 8, fontFamily: 'var(--font-mono)' }}>— Clara Oswald, Historian</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PARTNERSHIPS ──────────────────────────────────────── */}
      <section style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', background: 'var(--bg-card)', padding: '28px 0' }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <p style={{ textAlign: 'center', fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--text-3)', fontFamily: 'var(--font-mono)', marginBottom: 18 }}>Endorsed & Trusted by Renowned Literary Entities</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px 40px', opacity: 0.5 }}>
            {PARTNERSHIPS.map((p, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Award style={{ width: 14, height: 14, color: 'var(--gold)' }} />
                <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-2)', fontFamily: 'var(--font-sans)' }}>{p.name}</span>
                <span style={{ fontSize: 9, background: 'var(--bg-raised)', color: 'var(--text-2)', padding: '2px 6px', borderRadius: 4 }}>{p.logo}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUOTE ─────────────────────────────────────────────── */}
      <section style={{ padding: '64px 20px' }}>
        <div style={{ maxWidth: 760, margin: '0 auto', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 14, padding: '40px 48px', position: 'relative' }}>
          <div style={{ position: 'absolute', top: 16, left: 24, fontSize: 64, color: 'rgba(194,150,54,0.12)', fontFamily: 'var(--font-serif)', lineHeight: 1 }}>"</div>
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: 18, fontStyle: 'italic', color: 'var(--text)', lineHeight: 1.75, margin: 0, textAlign: 'center' }}>
            {LITERARY_QUOTES[currentQuoteIdx].text}
          </p>
          <p style={{ fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-3)', fontFamily: 'var(--font-mono)', textAlign: 'center', marginTop: 20 }}>
            — {LITERARY_QUOTES[currentQuoteIdx].author}
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginTop: 24 }}>
            {LITERARY_QUOTES.map((_, idx) => (
              <button key={idx} onClick={() => setCurrentQuoteIdx(idx)} style={{ width: idx === currentQuoteIdx ? 20 : 6, height: 6, borderRadius: 3, background: idx === currentQuoteIdx ? 'var(--gold)' : 'var(--bg-raised)', border: 'none', cursor: 'pointer', transition: 'all 0.25s ease', padding: 0 }} />
            ))}
          </div>
        </div>
      </section>

      {/* ── UPCOMING EVENTS ───────────────────────────────────── */}
      <section style={{ padding: '0 0 72px' }} id="upcoming-showcase">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderBottom: '1px solid var(--border)', paddingBottom: 20, marginBottom: 36 }}>
            <div>
              <span className="eyebrow">Spotlight Schedule</span>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 28, fontWeight: 700, color: 'var(--text)', margin: '6px 0 0' }}>Upcoming Spotlight Events</h2>
            </div>
            <button onClick={() => onNavigate("#/events")} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: 'var(--gold)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500 }}>
              View Full Lineup <ArrowRight style={{ width: 13, height: 13 }} />
            </button>
          </div>

          {upcomingEvents.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px 24px', border: '1px dashed var(--border-md)', borderRadius: 12 }}>
              <Clock style={{ width: 40, height: 40, color: 'var(--text-3)', margin: '0 auto 12px' }} />
              <p style={{ fontSize: 13, color: 'var(--text-2)', fontFamily: 'var(--font-mono)' }}>No upcoming spotlights on this cycle.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3" style={{ gap: 20 }}>
              {upcomingEvents.map(evt => {
                const dt = new Date(evt.dateTime);
                const dateStr = dt.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
                const timeStr = dt.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZoneName: "short" });
                return (
                  <div key={evt.id} onClick={() => onNavigate(`#/events/${evt.slug}`)} className="card card-hover" style={{ padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', textAlign: 'left', cursor: 'pointer' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
                        <BookCover title={evt.title} authorName={evt.authorName} genre={evt.bookGenre} coverGrad={evt.bookCoverColor} size="md" />
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                        <span className="badge badge-gold">★ LIVE INTERVIEW</span>
                        <span style={{ fontSize: 11, color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>{evt.bookGenre.split(" / ")[0]}</span>
                      </div>
                      <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 17, fontWeight: 600, color: 'var(--text)', margin: '0 0 4px', lineHeight: 1.3 }}>{evt.title}</h3>
                      <p style={{ fontSize: 11, color: 'var(--gold)', fontFamily: 'var(--font-mono)', margin: '0 0 10px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{evt.authorName}</p>
                      <p style={{ fontSize: 12, color: 'var(--text-2)', lineHeight: 1.65, margin: 0, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{evt.bookSummary}</p>
                    </div>
                    <div style={{ borderTop: '1px solid var(--border)', marginTop: 16, paddingTop: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-2)', fontFamily: 'var(--font-mono)' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><Clock style={{ width: 12, height: 12, color: 'var(--gold)' }} />{dateStr}</span>
                        <span style={{ color: 'var(--gold)', fontWeight: 600 }}>{timeStr}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-3)' }}>
                        <span>Expected: {evt.expectedAudience.split(" ")[0]} attending</span>
                        <span style={{ color: '#4ade80', display: 'flex', alignItems: 'center', gap: 5 }}><span style={{ width: 6, height: 6, borderRadius: '50%', background: '#4ade80', display: 'inline-block' }} />Open RSVP</span>
                      </div>
                      <div style={{ textAlign: 'center', padding: '9px', background: 'var(--bg-raised)', border: '1px solid var(--border)', borderRadius: 7, fontSize: 11, fontWeight: 600, color: 'var(--text-2)', fontFamily: 'var(--font-mono)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                        Spotlight Reservation
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ── PAST RECAPS ───────────────────────────────────────── */}
      <section style={{ padding: '0 0 72px', background: 'var(--bg-card)' }} id="recent-recap">
        <div className="max-w-7xl mx-auto px-5 sm:px-8" style={{ paddingTop: 48 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderBottom: '1px solid var(--border)', paddingBottom: 20, marginBottom: 36 }}>
            <div>
              <span className="eyebrow">Verified Historical Record</span>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 28, fontWeight: 700, color: 'var(--text)', margin: '6px 0 0' }}>Past Spotlight Sagas</h2>
            </div>
            <button onClick={() => onNavigate("#/archive")} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: 'var(--gold)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500 }}>
              View Full Archive (20+ Books) <ArrowRight style={{ width: 13, height: 13 }} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3" style={{ gap: 20 }}>
            {pastEvents.map(evt => (
              <div key={evt.id} onClick={() => onNavigate(`#/events/${evt.slug}`)} className="card card-hover" style={{ padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', textAlign: 'left', cursor: 'pointer' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20, position: 'relative' }}>
                    <BookCover title={evt.title} authorName={evt.authorName} genre={evt.bookGenre} coverGrad={evt.bookCoverColor} size="md" />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                    <span className="badge badge-neutral">✓ COMPLETED SESSION</span>
                    <span style={{ fontSize: 11, color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>{evt.audienceSize || 180} Readers</span>
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 17, fontWeight: 600, color: 'var(--text)', margin: '0 0 4px', lineHeight: 1.3 }}>{evt.title}</h3>
                  <p style={{ fontSize: 11, color: 'var(--gold)', fontFamily: 'var(--font-mono)', margin: '0 0 10px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{evt.authorName}</p>
                  <p style={{ fontSize: 12, color: 'var(--text-2)', lineHeight: 1.65, fontStyle: 'italic', margin: 0, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>"{evt.recapSummary || evt.bookSummary}"</p>
                </div>
                <div style={{ borderTop: '1px solid var(--border)', marginTop: 16, paddingTop: 14 }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 12 }}>
                    {[{ label: 'Attendees', val: String(evt.audienceSize || 180) }, { label: 'Duration', val: `${evt.durationMinutes || 60} Min` }].map(s => (
                      <div key={s.label} style={{ background: 'var(--bg-raised)', borderRadius: 7, padding: '8px', textAlign: 'center', border: '1px solid var(--border)' }}>
                        <p style={{ fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-3)', fontFamily: 'var(--font-mono)', margin: '0 0 3px' }}>{s.label}</p>
                        <p style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', margin: 0 }}>{s.val}</p>
                      </div>
                    ))}
                  </div>
                  <div style={{ textAlign: 'center', fontSize: 11, fontWeight: 600, color: 'var(--gold)', fontFamily: 'var(--font-mono)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                    Read Author Interview & Takeaways
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── METRICS ───────────────────────────────────────────── */}
      <section style={{ padding: '64px 0', background: 'var(--bg)' }} id="metrics-center">
        <div className="max-w-7xl mx-auto px-5 sm:px-8" style={{ textAlign: 'center' }}>
          <span className="eyebrow">Metrics of Literary Merit</span>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 28, fontWeight: 700, color: 'var(--text)', margin: '8px 0 48px' }}>Why Successful Authors Trust Icon Book Club</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4" style={{ gap: 0 }}>
            {[
              { icon: BookOpen, val: stats.totalEvents, label: 'Conducted Spotlights' },
              { icon: Users, val: `${stats.totalAttendees}+`, label: 'Readers Engaged' },
              { icon: Star, val: `${stats.satisfactionRate}%`, label: 'Author Approval Rate' },
              { icon: Sparkles, val: '8,450+', label: 'Gilded Subscribers' },
            ].map(({ icon: Icon, val, label }, i) => (
              <div key={i} style={{ padding: '24px 16px', borderLeft: i > 0 ? '1px solid var(--border)' : 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 44, height: 44, borderRadius: 10, background: 'var(--gold-dim)', border: '1px solid var(--border-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon style={{ width: 20, height: 20, color: 'var(--gold)' }} />
                </div>
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: 36, fontWeight: 700, color: 'var(--text)', margin: 0, lineHeight: 1 }}>{val}</p>
                <p style={{ fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-3)', fontFamily: 'var(--font-mono)', margin: 0 }}>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────────────── */}
      <section style={{ padding: '64px 20px', background: 'var(--bg-card)' }} id="testimonials">
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <span className="eyebrow">Endorsements</span>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 28, fontWeight: 700, color: 'var(--text)', margin: '8px 0 0' }}>Endorsed by Spotlight Scholars</h2>
          </div>
          {featuredTestimonials.length > 0 && (
            <div className="card" style={{ padding: '40px 48px' }}>
              <div className="flex flex-col md:flex-row" style={{ gap: 32, alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, flexShrink: 0 }}>
                  <img src={featuredTestimonials[activeTestiIdx].avatar} alt={featuredTestimonials[activeTestiIdx].authorName} referrerPolicy="no-referrer" style={{ width: 72, height: 72, borderRadius: '50%', border: '2px solid var(--border-gold)', objectFit: 'cover' }} />
                  <div style={{ textAlign: 'center' }}>
                    <h4 style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', margin: '0 0 3px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{featuredTestimonials[activeTestiIdx].authorName}</h4>
                    <p style={{ fontSize: 10, color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: 'var(--font-mono)', margin: '0 0 3px' }}>{featuredTestimonials[activeTestiIdx].authorGenre}</p>
                    <p style={{ fontSize: 10, color: 'var(--text-3)', fontFamily: 'var(--font-mono)', margin: 0 }}>Book: "{featuredTestimonials[activeTestiIdx].authorBook}"</p>
                  </div>
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 48, color: 'rgba(194,150,54,0.2)', fontFamily: 'var(--font-serif)', lineHeight: 1, marginBottom: 8 }}>"</p>
                  <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 15, color: 'var(--text-2)', lineHeight: 1.8, margin: '0 0 16px' }}>{featuredTestimonials[activeTestiIdx].text}</p>
                  <div style={{ color: 'var(--gold)', fontSize: 13 }}>
                    {Array.from({ length: featuredTestimonials[activeTestiIdx].rating }).map((_, i) => <span key={i}>★</span>)}
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 24 }}>
                {featuredTestimonials.map((_, idx) => (
                  <button key={idx} onClick={() => setActiveTestiIdx(idx)} style={{ padding: '5px 12px', borderRadius: 6, fontSize: 11, fontFamily: 'var(--font-mono)', cursor: 'pointer', transition: 'all 0.18s', background: activeTestiIdx === idx ? 'var(--gold-dim)' : 'var(--bg-raised)', color: activeTestiIdx === idx ? 'var(--gold-lt)' : 'var(--text-3)', border: `1px solid ${activeTestiIdx === idx ? 'var(--border-gold)' : 'var(--border)'}` }}>
                    0{idx + 1}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────── */}
      <section style={{ padding: '64px 20px 80px' }} id="faq">
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <span className="eyebrow">FAQ</span>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 28, fontWeight: 700, color: 'var(--text)', margin: '8px 0 0' }}>Answers for Featured Authors</h2>
          </div>
          {faqs.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {faqs.map(faq => {
                const isOpen = activeFaqId === faq.id;
                return (
                  <div key={faq.id} className="card" style={{ overflow: 'hidden', transition: 'all 0.3s ease' }}>
                    <button onClick={() => setActiveFaqId(isOpen ? null : faq.id)} style={{ width: '100%', textAlign: 'left', padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'none', border: 'none', cursor: 'pointer' }}>
                      <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--text)', fontFamily: 'var(--font-sans)' }}>{faq.question}</span>
                      <span style={{ fontSize: 18, color: 'var(--gold)', fontFamily: 'var(--font-mono)', marginLeft: 16, flexShrink: 0 }}>{isOpen ? "−" : "+"}</span>
                    </button>
                    {isOpen && (
                      <div style={{ padding: '0 20px 16px', fontSize: 13, color: 'var(--text-2)', lineHeight: 1.75, borderTop: '1px solid var(--border)' }}>
                        <div style={{ paddingTop: 14 }}>{faq.answer}</div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

    </div>
  );
}

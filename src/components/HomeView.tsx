import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, BookOpen, Clock, Users, Star, Award, ChevronRight } from 'lucide-react';
import { Ja } from '../context/AppContext';
import BookCover from './BookCover';
import CountdownTimer from './CountdownTimer';

interface HomeViewProps { onNavigate: (hash: string) => void; }

const PARTNERSHIPS = [
  { name: "The Paris Reviewers" }, { name: "Hugo Guild" }, { name: "Nebula Society" }, { name: "Speculative Union" },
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
  const pastEvents = events.filter(e => e.status === "past").slice(0, 4);
  const featuredTestimonials = testimonials.filter(t => t.featured);

  useEffect(() => {
    const t = setInterval(() => setCurrentQuoteIdx(p => (p + 1) % LITERARY_QUOTES.length), 8000);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ paddingTop: 68 }} id="home-view">

      {/* ── HERO ── */}
      <section style={{ background: 'var(--navy)', position: 'relative', overflow: 'hidden', padding: '80px 0 72px' }}>
        {/* Background pattern */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 70% 40%, rgba(201,164,64,0.12) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 20% 80%, rgba(45,53,97,0.8) 0%, transparent 50%)', pointerEvents: 'none' }} />
        
        <div className="max-w-7xl mx-auto px-5 sm:px-8" style={{ position: 'relative', zIndex: 1 }}>
          <div className="grid grid-cols-1 lg:grid-cols-12" style={{ gap: 48, alignItems: 'center' }}>
            
            {/* Text */}
            <div className="lg:col-span-6" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 10, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--gold)', fontFamily: 'var(--font-mono)', background: 'rgba(201,164,64,0.12)', border: '1px solid rgba(201,164,64,0.3)', borderRadius: 20, padding: '5px 14px' }}>
                  <Sparkles style={{ width: 11, height: 11 }} />
                  INVITATION SALON • HIGH DIALOGUE FOR AUTHORS
                </span>
              </div>
              <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(34px,5vw,58px)', fontWeight: 700, color: '#fff', lineHeight: 1.12, margin: 0 }}>
                Where Elite Storytelling{' '}
                <em style={{ fontStyle: 'italic', fontWeight: 400 }} className="gold-text-shimmer">Finds its Spotlight.</em>
              </h1>
              <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, margin: 0, maxWidth: 500 }}>
                We coordinate highly respected virtual spotlight events and author interviews sponsored by literary guilds. We pair your creative prose research with an audience of avid, design-appreciating readers.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <button onClick={() => onNavigate("#/apply")} className="btn-gold" style={{ fontSize: 14, padding: '12px 28px' }}>
                  Apply for Spotlight <ArrowRight style={{ width: 16, height: 16 }} />
                </button>
                <button onClick={() => onNavigate("#/archive")} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.1)', border: '1.5px solid rgba(255,255,255,0.25)', color: '#fff', fontSize: 13, fontWeight: 500, padding: '12px 24px', borderRadius: 8, cursor: 'pointer', transition: 'all 0.18s' }}>
                  Browse Past 24 Spotlights <BookOpen style={{ width: 15, height: 15 }} />
                </button>
              </div>
              {/* Stats */}
              <div style={{ display: 'flex', gap: 32, borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 24, flexWrap: 'wrap' }}>
                {[{ val: "99.4%", label: "Author Rating" }, { val: "170+", label: "Avg Attendees" }, { val: "Accredited", label: "Intellectual Guild" }].map((m, i) => (
                  <div key={i}>
                    <p style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 700, color: '#fff', margin: 0 }}>{m.val}</p>
                    <p style={{ fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginTop: 4, fontFamily: 'var(--font-mono)' }}>{m.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Books display */}
            <div className="lg:col-span-6" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16, position: 'relative' }}>
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ position: 'absolute', inset: -20, background: 'rgba(201,164,64,0.1)', borderRadius: '50%', filter: 'blur(40px)', zIndex: 0 }} />
                <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: 14 }}>
                  <BookCover title="The Last Horizon" authorName="Dr. Evelyn Sterling" genre="Hard Sci-Fi / Space" coverGrad="from-slate-900 via-indigo-950 to-slate-950 text-indigo-200 border-indigo-500/20" size="xl" />
                  <div className="hidden sm:flex flex-col" style={{ gap: 14, opacity: 0.5, transform: 'scale(0.85)' }}>
                    <BookCover title="Echoes of Midnight" authorName="Sarah K. Larsson" genre="Nordic Noir" coverGrad="from-zinc-900 via-rose-955 to-neutral-950 text-rose-200 border-rose-500/20" size="md" />
                    <BookCover title="Whispers Between Worlds" authorName="Marcus Vance" genre="Dark Fantasy" coverGrad="from-stone-900 via-amber-955 to-neutral-950 text-amber-200 border-amber-500/25" size="md" />
                  </div>
                </div>
              </div>
              {/* Floating review */}
              <div className="animate-bounce-slow" style={{ position: 'absolute', bottom: -10, left: 10, zIndex: 20, background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '14px 18px', maxWidth: 220, boxShadow: '0 8px 32px rgba(26,31,61,0.2)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 7 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--navy)', fontFamily: 'var(--font-mono)' }}>5.0 Rating</span>
                  <span style={{ fontSize: 10, color: 'var(--gold)' }}>★★★★★</span>
                </div>
                <p style={{ fontSize: 11, color: 'var(--text-2)', fontStyle: 'italic', lineHeight: 1.6, margin: 0 }}>
                  "A pristine media entity. Their post-spotlight page is a gold standard for my author portfolio."
                </p>
                <p style={{ fontSize: 9, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-3)', marginTop: 8, fontFamily: 'var(--font-mono)' }}>— Clara Oswald, Historian</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PARTNERSHIPS ── */}
      <section style={{ background: 'var(--bg-white)', borderBottom: '1px solid var(--border)', padding: '24px 0' }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <p style={{ textAlign: 'center', fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--text-3)', fontFamily: 'var(--font-mono)', marginBottom: 14 }}>Endorsed & Trusted by Renowned Literary Entities</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px 36px', opacity: 0.5 }}>
            {PARTNERSHIPS.map((p, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <Award style={{ width: 13, height: 13, color: 'var(--gold)' }} />
                <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text)', fontFamily: 'var(--font-sans)' }}>{p.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── UPCOMING EVENTS ── */}
      <section style={{ padding: '72px 0', background: 'var(--bg)' }} id="upcoming-showcase">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderBottom: '2px solid var(--navy)', paddingBottom: 16, marginBottom: 36 }}>
            <div>
              <span className="eyebrow">Spotlight Schedule</span>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 30, fontWeight: 700, color: 'var(--navy)', margin: '6px 0 0' }}>Upcoming Spotlight Events</h2>
            </div>
            <button onClick={() => onNavigate("#/events")} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: 'var(--navy)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}>
              View Full Lineup <ArrowRight style={{ width: 14, height: 14 }} />
            </button>
          </div>

          {upcomingEvents.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '56px 24px', border: '2px dashed var(--border)', borderRadius: 12 }}>
              <Clock style={{ width: 40, height: 40, color: 'var(--text-3)', margin: '0 auto 12px' }} />
              <p style={{ fontSize: 14, color: 'var(--text-2)' }}>No upcoming spotlights on this cycle.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3" style={{ gap: 24 }}>
              {upcomingEvents.map(evt => {
                const dt = new Date(evt.dateTime);
                const dateStr = dt.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
                const timeStr = dt.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZoneName: "short" });
                return (
                  <div key={evt.id} onClick={() => onNavigate(`#/events/${evt.slug}`)} className="card card-hover" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                    {/* Big book cover */}
                    <div style={{ background: 'var(--bg-section)', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '32px 24px', minHeight: 280 }}>
                      <BookCover title={evt.title} authorName={evt.authorName} genre={evt.bookGenre} coverGrad={evt.bookCoverColor} size="lg" />
                    </div>
                    <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span className="badge badge-gold">★ LIVE INTERVIEW</span>
                        <span style={{ fontSize: 10, color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>{evt.bookGenre.split(" / ")[0]}</span>
                      </div>
                      <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 18, fontWeight: 700, color: 'var(--navy)', margin: 0, lineHeight: 1.3 }}>{evt.title}</h3>
                      <p style={{ fontSize: 12, color: 'var(--gold)', fontFamily: 'var(--font-mono)', margin: 0, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{evt.authorName}</p>
                      <p style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.65, margin: 0, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{evt.bookSummary}</p>
                      <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12, marginTop: 4, display: 'flex', flexDirection: 'column', gap: 8 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-2)', fontFamily: 'var(--font-mono)' }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><Clock style={{ width: 12, height: 12, color: 'var(--gold)' }} />{dateStr}</span>
                          <span style={{ color: 'var(--navy)', fontWeight: 600 }}>{timeStr}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-3)' }}>
                          <span>Expected: {evt.expectedAudience.split(" ")[0]} attending</span>
                          <span style={{ color: '#166534', display: 'flex', alignItems: 'center', gap: 4 }}><span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} />Open RSVP</span>
                        </div>
                        <div style={{ textAlign: 'center', padding: '10px', background: 'var(--navy)', borderRadius: 7, fontSize: 12, fontWeight: 700, color: '#fff', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                          Spotlight Reservation
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ── QUOTE ── */}
      <section style={{ background: 'var(--navy)', padding: '56px 20px' }}>
        <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ fontSize: 64, color: 'rgba(201,164,64,0.25)', fontFamily: 'var(--font-serif)', lineHeight: 1, marginBottom: 8 }}>"</div>
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: 18, fontStyle: 'italic', color: 'rgba(255,255,255,0.85)', lineHeight: 1.8, margin: 0 }}>{LITERARY_QUOTES[currentQuoteIdx].text}</p>
          <p style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', fontFamily: 'var(--font-mono)', marginTop: 20 }}>— {LITERARY_QUOTES[currentQuoteIdx].author}</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginTop: 24 }}>
            {LITERARY_QUOTES.map((_, i) => (
              <button key={i} onClick={() => setCurrentQuoteIdx(i)} style={{ width: i === currentQuoteIdx ? 24 : 6, height: 6, borderRadius: 3, background: i === currentQuoteIdx ? 'var(--gold)' : 'rgba(255,255,255,0.2)', border: 'none', cursor: 'pointer', transition: 'all 0.25s', padding: 0 }} />
            ))}
          </div>
        </div>
      </section>

      {/* ── PAST EVENTS ── */}
      <section style={{ padding: '72px 0', background: 'var(--bg-white)' }} id="recent-recap">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderBottom: '2px solid var(--navy)', paddingBottom: 16, marginBottom: 36 }}>
            <div>
              <span className="eyebrow">Verified Historical Record</span>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 30, fontWeight: 700, color: 'var(--navy)', margin: '6px 0 0' }}>Past Spotlight Sagas</h2>
            </div>
            <button onClick={() => onNavigate("#/archive")} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: 'var(--navy)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}>
              View Full Archive (20+ Books) <ArrowRight style={{ width: 14, height: 14 }} />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4" style={{ gap: 20 }}>
            {pastEvents.map(evt => (
              <div key={evt.id} onClick={() => onNavigate(`#/events/${evt.slug}`)} className="card card-hover" style={{ overflow: 'hidden' }}>
                <div style={{ background: 'var(--bg-section)', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '24px 16px', minHeight: 220 }}>
                  <BookCover title={evt.title} authorName={evt.authorName} genre={evt.bookGenre} coverGrad={evt.bookCoverColor} size="md" />
                </div>
                <div style={{ padding: '14px 16px' }}>
                  <span className="badge badge-neutral" style={{ marginBottom: 8, display: 'inline-block' }}>✓ Completed</span>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 14, fontWeight: 700, color: 'var(--navy)', margin: '0 0 3px', lineHeight: 1.3 }}>{evt.title}</h3>
                  <p style={{ fontSize: 11, color: 'var(--gold)', fontFamily: 'var(--font-mono)', margin: '0 0 8px', fontWeight: 600 }}>{evt.authorName}</p>
                  <p style={{ fontSize: 11, color: 'var(--text-2)', lineHeight: 1.6, fontStyle: 'italic', margin: 0, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>"{evt.recapSummary || evt.bookSummary}"</p>
                  <div style={{ marginTop: 10, display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>
                    <span><strong style={{ color: 'var(--text)' }}>{evt.audienceSize || 180}</strong> attended</span>
                    <span style={{ color: 'var(--navy)', fontWeight: 600 }}>Recap →</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── METRICS ── */}
      <section style={{ padding: '64px 0', background: 'var(--bg-section)' }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8" style={{ textAlign: 'center' }}>
          <span className="eyebrow">Metrics of Literary Merit</span>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 30, fontWeight: 700, color: 'var(--navy)', margin: '8px 0 48px' }}>Why Successful Authors Trust Icon Book Club</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4" style={{ gap: 2 }}>
            {[{ icon: BookOpen, val: String(stats.totalEvents), label: 'Conducted Spotlights' }, { icon: Users, val: `${stats.totalAttendees}+`, label: 'Readers Engaged' }, { icon: Star, val: `${stats.satisfactionRate}%`, label: 'Author Approval Rate' }, { icon: Sparkles, val: '8,450+', label: 'Gilded Subscribers' }].map(({ icon: Icon, val, label }, i) => (
              <div key={i} style={{ background: 'var(--bg-white)', border: '1px solid var(--border)', padding: '32px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: 'var(--navy)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon style={{ width: 22, height: 22, color: 'var(--gold)' }} />
                </div>
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: 38, fontWeight: 700, color: 'var(--navy)', margin: 0, lineHeight: 1 }}>{val}</p>
                <p style={{ fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-3)', fontFamily: 'var(--font-mono)', margin: 0 }}>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ padding: '72px 20px', background: 'var(--bg)' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <span className="eyebrow">Endorsements</span>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 30, fontWeight: 700, color: 'var(--navy)', margin: '8px 0 0' }}>Endorsed by Spotlight Scholars</h2>
          </div>
          {featuredTestimonials.length > 0 && (
            <div className="card" style={{ padding: '40px 48px' }}>
              <div className="flex flex-col md:flex-row" style={{ gap: 32, alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, flexShrink: 0 }}>
                  <img src={featuredTestimonials[activeTestiIdx].avatar} alt={featuredTestimonials[activeTestiIdx].authorName} referrerPolicy="no-referrer" style={{ width: 72, height: 72, borderRadius: '50%', border: '3px solid var(--gold)', objectFit: 'cover' }} />
                  <div style={{ textAlign: 'center' }}>
                    <h4 style={{ fontSize: 13, fontWeight: 700, color: 'var(--navy)', margin: '0 0 3px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{featuredTestimonials[activeTestiIdx].authorName}</h4>
                    <p style={{ fontSize: 10, color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: 'var(--font-mono)', margin: '0 0 3px', fontWeight: 600 }}>{featuredTestimonials[activeTestiIdx].authorGenre}</p>
                    <p style={{ fontSize: 10, color: 'var(--text-3)', fontFamily: 'var(--font-mono)', margin: 0 }}>Book: "{featuredTestimonials[activeTestiIdx].authorBook}"</p>
                  </div>
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 56, color: 'rgba(201,164,64,0.2)', fontFamily: 'var(--font-serif)', lineHeight: 1, marginBottom: 4 }}>"</p>
                  <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 15, color: 'var(--text-2)', lineHeight: 1.8, margin: '0 0 16px' }}>{featuredTestimonials[activeTestiIdx].text}</p>
                  <div style={{ color: 'var(--gold)', fontSize: 14 }}>{Array.from({ length: featuredTestimonials[activeTestiIdx].rating }).map((_, i) => <span key={i}>★</span>)}</div>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 24 }}>
                {featuredTestimonials.map((_, idx) => (
                  <button key={idx} onClick={() => setActiveTestiIdx(idx)} style={{ padding: '5px 14px', borderRadius: 6, fontSize: 11, fontFamily: 'var(--font-mono)', cursor: 'pointer', transition: 'all 0.18s', background: activeTestiIdx === idx ? 'var(--navy)' : 'var(--bg-section)', color: activeTestiIdx === idx ? '#fff' : 'var(--text-2)', border: `1px solid ${activeTestiIdx === idx ? 'var(--navy)' : 'var(--border)'}` }}>
                    0{idx + 1}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{ padding: '64px 20px 80px', background: 'var(--bg-white)' }}>
        <div style={{ maxWidth: 680, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <span className="eyebrow">FAQ</span>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 30, fontWeight: 700, color: 'var(--navy)', margin: '8px 0 0' }}>Answers for Featured Authors</h2>
          </div>
          {faqs.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {faqs.map(faq => {
                const isOpen = activeFaqId === faq.id;
                return (
                  <div key={faq.id} className="card" style={{ overflow: 'hidden' }}>
                    <button onClick={() => setActiveFaqId(isOpen ? null : faq.id)} style={{ width: '100%', textAlign: 'left', padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: isOpen ? 'var(--bg-section)' : 'none', border: 'none', cursor: 'pointer' }}>
                      <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--navy)' }}>{faq.question}</span>
                      <span style={{ fontSize: 20, color: 'var(--gold)', fontWeight: 300, marginLeft: 16, flexShrink: 0 }}>{isOpen ? "−" : "+"}</span>
                    </button>
                    {isOpen && (
                      <div style={{ padding: '0 20px 18px', fontSize: 13, color: 'var(--text-2)', lineHeight: 1.75, borderTop: '1px solid var(--border)' }}>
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

import React, { useState, useEffect } from 'react';
import { Mail, ArrowRight, Award, Menu, X } from 'lucide-react';
import { Ja } from './context/AppContext';
import HomeView from './components/HomeView';
import EventsView from './components/EventsView';
import ArchiveView from './components/ArchiveView';
import AboutView from './components/AboutView';
import ContactView from './components/ContactView';
import ApplyView from './components/ApplyView';
import EventDetailView from './components/EventDetailView';
import CmsDashboard from './components/CmsDashboard';

export default function App() {
  const { addNewsletterSubscriber } = Ja();
  const [currentHash, setCurrentHash] = useState("#/");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [newsEmail, setNewsEmail] = useState("");
  const [newsSuccess, setNewsSuccess] = useState(false);
  const [newsLoading, setNewsLoading] = useState(false);
  const [newsError, setNewsError] = useState<string | null>(null);
  const [clickTimestamps, setClickTimestamps] = useState<number[]>([]);
  const [isSecretHovered, setIsSecretHovered] = useState(false);

  const handleSecretClick = () => {
    const now = Date.now();
    setClickTimestamps(prev => {
      const a = [...prev, now].filter(t => now - t <= 2000);
      if (a.length >= 5) { navigateTo("#/admin"); return []; }
      return a;
    });
  };

  useEffect(() => {
    const onHash = () => { const h = window.location.hash || "#/"; setCurrentHash(h); setMobileMenuOpen(false); window.scrollTo(0,0); };
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("hashchange", onHash);
    window.addEventListener("scroll", onScroll);
    onHash();
    return () => { window.removeEventListener("hashchange", onHash); window.removeEventListener("scroll", onScroll); };
  }, []);

  const navigateTo = (hash: string) => { window.location.hash = hash; };

  const handleNewsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsEmail.trim()) return;
    setNewsLoading(true); setNewsError(null);
    try {
      const ok = await addNewsletterSubscriber(newsEmail);
      if (ok) { setNewsSuccess(true); setNewsEmail(""); } else setNewsError("This email could not be queued.");
    } catch (err: any) { setNewsError(err.message || "Failed."); } finally { setNewsLoading(false); }
  };

  const renderView = () => {
    if (currentHash === "#/" || currentHash === "") return <HomeView onNavigate={navigateTo} />;
    if (currentHash === "#/events") return <EventsView onNavigate={navigateTo} />;
    if (currentHash === "#/archive") return <ArchiveView onNavigate={navigateTo} />;
    if (currentHash === "#/about") return <AboutView onNavigate={navigateTo} />;
    if (currentHash === "#/contact") return <ContactView />;
    if (currentHash === "#/apply") return <ApplyView />;
    if (currentHash === "#/admin") return <CmsDashboard />;
    if (currentHash.startsWith("#/events/")) return <EventDetailView slug={currentHash.replace("#/events/","").trim()} onNavigate={navigateTo} />;
    return <HomeView onNavigate={navigateTo} />;
  };

  const isActive = (h: string) => h === "#/" ? (currentHash === "#/" || currentHash === "") : currentHash.startsWith(h) && h !== "#/";

  const navLinks = [
    { label: "Spotlight Home", hash: "#/" },
    { label: "Upcoming Lineup", hash: "#/events" },
    { label: "Spotlight Archive", hash: "#/archive" },
    { label: "The Club Story", hash: "#/about" },
    { label: "Corporate Contact", hash: "#/contact" },
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg)', color: 'var(--text)' }}>

      {/* NAVBAR */}
      <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 40, background: scrolled ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,0.95)', backdropFilter: 'blur(10px)', borderBottom: `1px solid ${scrolled ? 'var(--border)' : 'rgba(226,223,216,0.6)'}`, boxShadow: scrolled ? '0 2px 12px rgba(26,31,61,0.07)' : 'none', transition: 'all 0.3s ease' }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8" style={{ height: 68, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          
          {/* Logo */}
          <button onClick={() => navigateTo("#/")} style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'none', border: 'none', cursor: 'pointer' }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--navy)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Award style={{ width: 16, height: 16, color: 'var(--gold)' }} />
            </div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 5 }}>
                <span style={{ fontSize: 13, fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--navy)' }}>ICON</span>
                <span style={{ fontSize: 14, fontStyle: 'italic', color: 'var(--gold)', fontFamily: 'var(--font-serif)', fontWeight: 500 }}>Book Club</span>
              </div>
              <span style={{ fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-3)', fontFamily: 'var(--font-mono)', display: 'block' }}>PREMIUM AUTHOR SPOTLIGHT</span>
            </div>
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center" style={{ gap: 28 }}>
            {navLinks.map(l => (
              <button key={l.hash} onClick={() => navigateTo(l.hash)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: isActive(l.hash) ? 700 : 500, color: isActive(l.hash) ? 'var(--navy)' : 'var(--text-2)', letterSpacing: '0.02em', padding: '4px 0', position: 'relative', transition: 'color 0.15s' }}>
                {l.label}
                {isActive(l.hash) && <span style={{ position: 'absolute', bottom: -2, left: 0, right: 0, height: 2, background: 'var(--gold)', borderRadius: 1 }} />}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex" style={{ gap: 10 }}>
            <button onClick={() => navigateTo("#/apply")} className="btn-gold" style={{ padding: '9px 18px', fontSize: 12 }}>Apply for Spotlight</button>
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="flex md:hidden" style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--bg-section)', border: '1px solid var(--border)', cursor: 'pointer', alignItems: 'center', justifyContent: 'center', color: 'var(--text-2)' }}>
            {mobileMenuOpen ? <X style={{ width: 16, height: 16 }} /> : <Menu style={{ width: 16, height: 16 }} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div style={{ background: 'var(--bg-white)', borderTop: '1px solid var(--border)', padding: '12px 20px', display: 'flex', flexDirection: 'column', gap: 4 }}>
            {[...navLinks, { label: "Apply for Spotlight", hash: "#/apply" }].map(l => (
              <button key={l.hash} onClick={() => navigateTo(l.hash)} style={{ background: isActive(l.hash) ? 'var(--bg-section)' : 'none', border: 'none', cursor: 'pointer', padding: '10px 12px', borderRadius: 7, textAlign: 'left', fontSize: 13, fontWeight: isActive(l.hash) ? 700 : 500, color: isActive(l.hash) ? 'var(--navy)' : 'var(--text-2)' }}>
                {l.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* MAIN */}
      <main style={{ flex: 1 }}>{renderView()}</main>

      {/* FOOTER */}
      <footer style={{ background: 'var(--navy)', color: '#fff', padding: '56px 0 28px' }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12" style={{ gap: 40, marginBottom: 40 }}>
            
            <div className="md:col-span-5" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <button onClick={() => navigateTo("#/")} style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'none', border: 'none', cursor: 'pointer', width: 'fit-content' }}>
                <div style={{ width: 32, height: 32, borderRadius: 7, background: 'rgba(201,164,64,0.2)', border: '1px solid rgba(201,164,64,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Award style={{ width: 14, height: 14, color: 'var(--gold)' }} />
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 5 }}>
                  <span style={{ fontSize: 12, fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#fff' }}>ICON</span>
                  <span style={{ fontSize: 13, fontStyle: 'italic', color: 'var(--gold)', fontFamily: 'var(--font-serif)' }}>Book Club</span>
                </div>
              </button>
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', lineHeight: 1.75, maxWidth: 340 }}>
                We operate an invitation-only premium media platform highlighting extraordinary authors, literary setting designs, and rigorous creative prose research across international speculative and fictional genres.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#4ade80', display: 'block' }} />
                <span style={{ fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', fontFamily: 'var(--font-mono)' }}>Literary Media Accredited • 2026</span>
              </div>
            </div>

            <div className="md:col-span-3 grid grid-cols-2" style={{ gap: 16 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <p style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', fontFamily: 'var(--font-mono)', marginBottom: 4 }}>Explore</p>
                {[{l:"Home",h:"#/"},{l:"Live Event Calendar",h:"#/events"},{l:"Past Recap Library",h:"#/archive"},{l:"Our Mission",h:"#/about"}].map(x=>(
                  <button key={x.h} onClick={()=>navigateTo(x.h)} style={{background:'none',border:'none',cursor:'pointer',textAlign:'left',fontSize:12,color:'rgba(255,255,255,0.55)',padding:0,transition:'color 0.15s'}} onMouseEnter={e=>(e.target as any).style.color='var(--gold)'} onMouseLeave={e=>(e.target as any).style.color='rgba(255,255,255,0.55)'}>{x.l}</button>
                ))}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <p style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', fontFamily: 'var(--font-mono)', marginBottom: 4 }}>Resources</p>
                {[{l:"Apply for Spotlight",h:"#/apply"},{l:"Reach Out",h:"#/contact"}].map(x=>(
                  <button key={x.h} onClick={()=>navigateTo(x.h)} style={{background:'none',border:'none',cursor:'pointer',textAlign:'left',fontSize:12,color:'rgba(255,255,255,0.55)',padding:0,transition:'color 0.15s'}} onMouseEnter={e=>(e.target as any).style.color='var(--gold)'} onMouseLeave={e=>(e.target as any).style.color='rgba(255,255,255,0.55)'}>{x.l}</button>
                ))}
              </div>
            </div>

            <div className="md:col-span-4" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <h4 style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', fontFamily: 'var(--font-mono)', fontWeight: 500, margin: 0 }}>The Reader & Author Guild</h4>
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, margin: 0 }}>Subscribe to the private bulletin. Receive invitations to restricted-attendance virtual salons and new author application schedules.</p>
              {newsSuccess ? (
                <div style={{ padding: '12px 16px', borderRadius: 8, background: 'rgba(74,222,128,0.1)', border: '1px solid rgba(74,222,128,0.25)', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#4ade80', display: 'block' }} />
                  <span style={{ fontSize: 11, letterSpacing: '0.07em', textTransform: 'uppercase', color: '#4ade80', fontFamily: 'var(--font-mono)', fontWeight: 500 }}>Roster Enrollment Verified</span>
                </div>
              ) : (
                <form onSubmit={handleNewsSubmit} style={{ display: 'flex', gap: 8 }}>
                  <input type="email" required placeholder="Enter your professional email..." value={newsEmail} onChange={e=>setNewsEmail(e.target.value)}
                    style={{ flex: 1, background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 8, padding: '9px 12px', color: '#fff', fontSize: 12, outline: 'none' }} />
                  <button type="submit" disabled={newsLoading} className="btn-gold" style={{ padding: '9px 14px', flexShrink: 0, fontSize: 12 }}>
                    {newsLoading ? "..." : <ArrowRight style={{ width: 15, height: 15 }} />}
                  </button>
                </form>
              )}
              {newsError && <p style={{ fontSize: 11, color: '#fca5a5', fontFamily: 'var(--font-mono)' }}>{newsError}</p>}
            </div>
          </div>

          <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 20, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
            <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', fontFamily: 'var(--font-mono)', margin: 0 }}>
              <span onClick={handleSecretClick} onMouseEnter={()=>setIsSecretHovered(true)} onMouseLeave={()=>setIsSecretHovered(false)} style={{ cursor: 'pointer', userSelect: 'none', color: isSecretHovered ? 'var(--gold)' : 'rgba(255,255,255,0.3)', transition: 'color 0.15s' }}>
                © {new Date().getFullYear()} Icon Book Club platform. All rights administered. • A Premium Literary Collective.
              </span>
            </p>
            <a href="mailto:events@iconbookclub.com" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'rgba(255,255,255,0.3)', fontFamily: 'var(--font-mono)', textDecoration: 'none' }}
              onMouseEnter={e=>(e.currentTarget as any).style.color='var(--gold)'} onMouseLeave={e=>(e.currentTarget as any).style.color='rgba(255,255,255,0.3)'}>
              <Mail style={{ width: 12, height: 12 }} /> events@iconbookclub.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

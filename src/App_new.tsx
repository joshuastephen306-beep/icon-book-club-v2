import React, { useState, useEffect } from 'react';
import { Sparkles, Calendar, BookOpen, Clock, Users, Mail, ArrowRight, ShieldAlert, Key, Menu, X, Landmark, Globe, Award } from 'lucide-react';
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
      const activeClicks = [...prev, now].filter(t => now - t <= 2000);
      if (activeClicks.length >= 5) { navigateTo("#/admin"); return []; }
      return activeClicks;
    });
  };

  useEffect(() => {
    const handleHashChange = () => {
      const h = window.location.hash || "#/";
      setCurrentHash(h); setMobileMenuOpen(false); window.scrollTo(0, 0);
    };
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("hashchange", handleHashChange);
    window.addEventListener("scroll", handleScroll);
    handleHashChange();
    return () => { window.removeEventListener("hashchange", handleHashChange); window.removeEventListener("scroll", handleScroll); };
  }, []);

  const navigateTo = (hash: string) => { window.location.hash = hash; };

  const handleNewsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsEmail.trim()) return;
    setNewsLoading(true); setNewsError(null);
    try {
      const ok = await addNewsletterSubscriber(newsEmail);
      if (ok) { setNewsSuccess(true); setNewsEmail(""); }
      else setNewsError("This email could not be queued at this moment.");
    } catch (err: any) { setNewsError(err.message || "Failed to commit subscriber roll."); }
    finally { setNewsLoading(false); }
  };

  const renderView = () => {
    if (currentHash === "#/" || currentHash === "") return <HomeView onNavigate={navigateTo} />;
    if (currentHash === "#/events") return <EventsView onNavigate={navigateTo} />;
    if (currentHash === "#/archive") return <ArchiveView onNavigate={navigateTo} />;
    if (currentHash === "#/about") return <AboutView onNavigate={navigateTo} />;
    if (currentHash === "#/contact") return <ContactView />;
    if (currentHash === "#/apply") return <ApplyView />;
    if (currentHash === "#/admin") return <CmsDashboard />;
    if (currentHash.startsWith("#/events/")) {
      const slugVal = currentHash.replace("#/events/", "").trim();
      return <EventDetailView slug={slugVal} onNavigate={navigateTo} />;
    }
    return <HomeView onNavigate={navigateTo} />;
  };

  const isTabActive = (tabHash: string) => {
    if (tabHash === "#/" && (currentHash === "#/" || currentHash === "")) return true;
    return currentHash.startsWith(tabHash) && tabHash !== "#/";
  };

  const navLinks = [
    { label: "Spotlight Home", hash: "#/" },
    { label: "Upcoming Lineup", hash: "#/events" },
    { label: "Spotlight Archive", hash: "#/archive" },
    { label: "The Club Story", hash: "#/about" },
    { label: "Corporate Contact", hash: "#/contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg)', color: 'var(--text)', fontFamily: 'var(--font-sans)' }}>

      {/* ── NAVBAR ─────────────────────────────────────────────── */}
      <header
        className="fixed top-0 inset-x-0 z-40 transition-all duration-300"
        style={{
          background: scrolled ? 'rgba(15,13,11,0.96)' : 'rgba(15,13,11,0.85)',
          backdropFilter: 'blur(12px)',
          borderBottom: `1px solid ${scrolled ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.04)'}`,
        }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[68px] flex items-center justify-between">

          {/* Logo */}
          <button onClick={() => navigateTo("#/")} className="flex items-center gap-3 cursor-pointer group" style={{ background: 'none', border: 'none' }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--bg-raised)', border: '1px solid var(--border-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s ease' }}>
              <Award style={{ width: 16, height: 16, color: 'var(--gold)' }} />
            </div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 5 }}>
                <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text)', fontFamily: 'var(--font-sans)' }}>ICON</span>
                <span style={{ fontSize: 14, fontStyle: 'italic', color: 'var(--gold)', fontFamily: 'var(--font-serif)', fontWeight: 400 }}>Book Club</span>
              </div>
              <span style={{ fontSize: 9, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--text-3)', fontFamily: 'var(--font-mono)', display: 'block', marginTop: 1 }}>PREMIUM AUTHOR SPOTLIGHT</span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center" style={{ gap: 32 }}>
            {navLinks.map(link => (
              <button
                key={link.hash}
                onClick={() => navigateTo(link.hash)}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer', padding: '4px 0',
                  fontSize: 12, fontWeight: isTabActive(link.hash) ? 600 : 400,
                  letterSpacing: '0.03em',
                  color: isTabActive(link.hash) ? 'var(--gold-lt)' : 'var(--text-2)',
                  transition: 'color 0.18s ease',
                  position: 'relative',
                  fontFamily: 'var(--font-sans)',
                }}
                onMouseEnter={e => { if (!isTabActive(link.hash)) (e.target as HTMLElement).style.color = 'var(--text)'; }}
                onMouseLeave={e => { if (!isTabActive(link.hash)) (e.target as HTMLElement).style.color = 'var(--text-2)'; }}
              >
                {link.label}
                {isTabActive(link.hash) && (
                  <span style={{ position: 'absolute', bottom: -2, left: 0, right: 0, height: 1.5, background: 'var(--gold)', borderRadius: 1 }} />
                )}
              </button>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center" style={{ gap: 12 }}>
            <button onClick={() => navigateTo("#/apply")} className="btn-primary" style={{ padding: '9px 20px', fontSize: 12 }}>
              Apply for Spotlight
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex md:hidden items-center justify-center"
            style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--bg-raised)', border: '1px solid var(--border)', cursor: 'pointer', color: 'var(--text-2)' }}
          >
            {mobileMenuOpen ? <X style={{ width: 16, height: 16 }} /> : <Menu style={{ width: 16, height: 16 }} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div style={{ background: 'var(--bg-card)', borderTop: '1px solid var(--border)', padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 4 }}>
            {[...navLinks, { label: "Apply for Spotlight", hash: "#/apply" }].map(link => (
              <button
                key={link.hash}
                onClick={() => navigateTo(link.hash)}
                style={{
                  background: isTabActive(link.hash) ? 'var(--gold-dim)' : 'none',
                  border: 'none', cursor: 'pointer', padding: '10px 12px',
                  borderRadius: 7, textAlign: 'left',
                  fontSize: 13, fontWeight: isTabActive(link.hash) ? 600 : 400,
                  color: isTabActive(link.hash) ? 'var(--gold-lt)' : 'var(--text-2)',
                  fontFamily: 'var(--font-sans)',
                }}
              >
                {link.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ── MAIN ──────────────────────────────────────────────── */}
      <main className="flex-grow relative z-10">
        {renderView()}
      </main>

      {/* ── FOOTER ────────────────────────────────────────────── */}
      <footer style={{ background: 'var(--bg-card)', borderTop: '1px solid var(--border)', padding: '56px 0 32px' }} id="site-footer">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">

            {/* Brand */}
            <div className="md:col-span-5" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <button onClick={() => navigateTo("#/")} className="flex items-center gap-3 cursor-pointer" style={{ background: 'none', border: 'none', width: 'fit-content' }}>
                <div style={{ width: 32, height: 32, borderRadius: 7, background: 'var(--bg-raised)', border: '1px solid var(--border-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Award style={{ width: 14, height: 14, color: 'var(--gold)' }} />
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                    <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text)' }}>ICON</span>
                    <span style={{ fontSize: 13, fontStyle: 'italic', color: 'var(--gold)', fontFamily: 'var(--font-serif)' }}>Book Club</span>
                  </div>
                </div>
              </button>
              <p style={{ fontSize: 12, color: 'var(--text-2)', lineHeight: 1.75, maxWidth: 340 }}>
                We operate an invitation-only premium media platform highlighting extraordinary authors, literary setting designs, and rigorous creative prose research across international speculative and fictional genres.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#4ade80', display: 'block' }} />
                <span style={{ fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>Literary Media Accredited • 2026</span>
              </div>
            </div>

            {/* Links */}
            <div className="md:col-span-3 grid grid-cols-2 gap-4">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <p style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--text-3)', fontFamily: 'var(--font-mono)', marginBottom: 4 }}>Explore</p>
                {[
                  { l: "Home", h: "#/" }, { l: "Live Event Calendar", h: "#/events" },
                  { l: "Past Recap Library", h: "#/archive" }, { l: "Our Mission Values", h: "#/about" }
                ].map(x => (
                  <button key={x.h} onClick={() => navigateTo(x.h)} style={{ background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', fontSize: 12, color: 'var(--text-2)', padding: 0, transition: 'color 0.15s' }}
                    onMouseEnter={e => (e.target as HTMLElement).style.color = 'var(--gold-lt)'}
                    onMouseLeave={e => (e.target as HTMLElement).style.color = 'var(--text-2)'}
                  >{x.l}</button>
                ))}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <p style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--text-3)', fontFamily: 'var(--font-mono)', marginBottom: 4 }}>Resources</p>
                {[
                  { l: "Apply for Spotlight", h: "#/apply" }, { l: "Reach Out", h: "#/contact" }
                ].map(x => (
                  <button key={x.h} onClick={() => navigateTo(x.h)} style={{ background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', fontSize: 12, color: 'var(--text-2)', padding: 0, transition: 'color 0.15s' }}
                    onMouseEnter={e => (e.target as HTMLElement).style.color = 'var(--gold-lt)'}
                    onMouseLeave={e => (e.target as HTMLElement).style.color = 'var(--text-2)'}
                  >{x.l}</button>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div className="md:col-span-4" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <h4 style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-2)', fontFamily: 'var(--font-mono)', fontWeight: 500 }}>The Reader & Author Guild</h4>
              <p style={{ fontSize: 12, color: 'var(--text-2)', lineHeight: 1.7 }}>
                Subscribe to the private bulletin. Receive invitations to restricted-attendance virtual salons and new author application schedules.
              </p>
              {newsSuccess ? (
                <div style={{ padding: '12px 16px', borderRadius: 8, background: 'rgba(74,222,128,0.08)', border: '1px solid rgba(74,222,128,0.25)', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#4ade80', display: 'block' }} />
                  <span style={{ fontSize: 11, letterSpacing: '0.07em', textTransform: 'uppercase', color: '#4ade80', fontFamily: 'var(--font-mono)', fontWeight: 500 }}>Roster Enrollment Verified</span>
                </div>
              ) : (
                <form onSubmit={handleNewsSubmit} style={{ display: 'flex', gap: 8 }}>
                  <input
                    type="email" required placeholder="Enter your professional email..."
                    value={newsEmail} onChange={(e) => setNewsEmail(e.target.value)}
                    className="field" style={{ flex: 1, fontSize: 12, padding: '9px 12px' }}
                  />
                  <button type="submit" disabled={newsLoading} className="btn-primary" style={{ padding: '9px 14px', flexShrink: 0, fontSize: 12 }}>
                    {newsLoading ? "..." : <ArrowRight style={{ width: 15, height: 15 }} />}
                  </button>
                </form>
              )}
              {newsError && <p style={{ fontSize: 11, color: '#f87171', fontFamily: 'var(--font-mono)' }}>{newsError}</p>}
            </div>
          </div>

          {/* Bottom bar */}
          <div style={{ marginTop: 40, paddingTop: 20, borderTop: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 12 }} className="sm:flex-row sm:justify-between sm:items-center">
            <p style={{ fontSize: 11, color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>
              <span onClick={handleSecretClick} onMouseEnter={() => setIsSecretHovered(true)} onMouseLeave={() => setIsSecretHovered(false)}
                style={{ cursor: 'pointer', userSelect: 'none', color: isSecretHovered ? 'var(--gold)' : 'var(--text-3)', transition: 'color 0.15s' }}>
                © {new Date().getFullYear()} Icon Book Club platform. All rights administered. • A Premium Literary Collective.
              </span>
            </p>
            <a href="mailto:events@iconbookclub.com" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--text-3)', fontFamily: 'var(--font-mono)', textDecoration: 'none', transition: 'color 0.15s' }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = 'var(--gold-lt)'}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'var(--text-3)'}
            >
              <Mail style={{ width: 12, height: 12 }} />
              events@iconbookclub.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

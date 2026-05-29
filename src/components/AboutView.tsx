import React from 'react';
import { Award, Shield, Palette, Clock, BookOpen, Users, ArrowUpRight } from 'lucide-react';

interface AboutViewProps { onNavigate: (hash: string) => void; }

export default function AboutView({ onNavigate }: AboutViewProps) {
  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8" style={{ paddingTop: 112, paddingBottom: 80, minHeight: '100vh' }} id="about-view">

      {/* Hero */}
      <section style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 72px' }}>
        <span className="eyebrow">The Editorial Chronicle</span>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(28px,4vw,48px)', fontWeight: 700, color: 'var(--text)', margin: '10px 0 20px', lineHeight: 1.18 }}>
          A Higher Standard of{' '}
          <em style={{ fontStyle: 'italic', color: 'var(--gold)', fontWeight: 400 }}>Literary Spotlight</em>
        </h1>
        <p style={{ fontSize: 15, color: 'var(--text-2)', lineHeight: 1.8, margin: 0 }}>
          Icon Book Club was founded by a guild of editors and designers who grew weary of crowded, commercialized digital book communities. We established a boutique, invitation-only platform dedicated to profound literary interviews.
        </p>
      </section>

      {/* Mission + Features */}
      <section className="grid grid-cols-1 lg:grid-cols-12" style={{ gap: 48, alignItems: 'flex-start', marginBottom: 80 }}>
        <div className="lg:col-span-7" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <span className="badge badge-gold" style={{ alignSelf: 'flex-start' }}>OUR TRADITION OF TRUST</span>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 28, fontWeight: 700, color: 'var(--text)', margin: 0, lineHeight: 1.3 }}>We Treat Storytelling as an Academic Endeavor</h2>
          <p style={{ fontSize: 14, color: 'var(--text-2)', lineHeight: 1.8, margin: 0 }}>
            Unlike standard book promotion services which treat novels as basic commodities, we study the academic models, structural frameworks, and geological maps behind your narrative.
          </p>
          <p style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.8, margin: 0 }}>
            Our mission is to construct a rigorous historical archive of detailed dialogues. We ensure that when an author shares their Icon Book Club link, their publishers, agents, and readers immediately identify the session as a verified symbol of literary merit and writer excellence.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: 20, paddingTop: 8 }}>
            {[
              { title: 'The Invitation Oath', body: 'We never load our feeds with affiliate noise or sponsored popups. Merit reigns absolute and clean.' },
              { title: 'Precision Archiving', body: 'Our static recap cards are permanently hosted on fast servers for authors to use on media kits.' },
            ].map(item => (
              <div key={item.title} style={{ borderLeft: '2px solid var(--gold)', paddingLeft: 16 }}>
                <h5 style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '0.07em', margin: '0 0 6px', fontFamily: 'var(--font-mono)' }}>{item.title}</h5>
                <p style={{ fontSize: 12, color: 'var(--text-2)', lineHeight: 1.7, margin: 0 }}>{item.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2" style={{ gap: 14 }}>
          {[
            { icon: Shield, title: 'Psychological Safety', body: 'We operate secure meeting lines with restricted RSVP entries, eliminating online heckling or chaotic interference.' },
            { icon: Palette, title: 'Artistic Direction', body: 'Our design crew crafts custom vectors and hardcover book layouts to elevate your digital press presence.' },
            { icon: Clock, title: 'No Rushed Formats', body: '60 to 90 minute calendars ensure we have adequate room to dissect complex subplots and research vectors.' },
            { icon: Users, title: 'Vetted Circles', body: 'Audiences consist of fellow novelists, academic readers, and independent editors looking for deep craft talk.' },
          ].map((item, i) => (
            <div key={i} className="card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12, marginTop: i % 2 === 1 ? 20 : 0 }}>
              <item.icon style={{ width: 22, height: 22, color: 'var(--gold)', flexShrink: 0 }} />
              <h4 style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '0.07em', margin: 0, fontFamily: 'var(--font-mono)' }}>{item.title}</h4>
              <p style={{ fontSize: 12, color: 'var(--text-2)', lineHeight: 1.7, margin: 0 }}>{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Blueprint */}
      <section id="spotlight-blueprint">
        <div style={{ textAlign: 'center', maxWidth: 560, margin: '0 auto 40px' }}>
          <span className="eyebrow">THE SPOTLIGHT BLUEPRINT</span>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 28, fontWeight: 700, color: 'var(--text)', margin: '10px 0 14px', lineHeight: 1.3 }}>An Elevated Process from Start to Recap</h2>
          <p style={{ fontSize: 14, color: 'var(--text-2)', lineHeight: 1.75, margin: 0 }}>
            Our structured workflow is designed to guarantee high professional standards and zero friction for participating novelists.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" style={{ gap: 16, marginBottom: 40 }}>
          {[
            { num: '01', title: 'Prospectus Submission', body: 'Submit raw synopsis, biographical credentials, and preferred calendar schedules via our encrypted prospectus form.' },
            { num: '02', title: 'Editorial Vetting', body: 'Our committee inspects files and drafts a customized interview outline mapping geological setting questions or structural subplots.' },
            { num: '03', title: 'Virtual Salon Dialog', body: 'Connect via private enterprise meeting lines. Lead a structured 60-70 minute dialogue moderated by our Chief Planner.' },
            { num: '04', title: 'Archival Ledger Sync', body: 'We bundle the transcript, discussion bullets, key takeaways, and purchase buy-links into a clean, permanent showcase page.' },
          ].map(step => (
            <div key={step.num} className="card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--bg-raised)', border: '1px solid var(--border-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 600, color: 'var(--gold)' }}>{step.num}</div>
              <div>
                <h4 style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '0.07em', margin: '0 0 8px', fontFamily: 'var(--font-mono)' }}>{step.title}</h4>
                <p style={{ fontSize: 12, color: 'var(--text-2)', lineHeight: 1.7, margin: 0 }}>{step.body}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center' }}>
          <button onClick={() => onNavigate("#/apply")} className="btn-primary">
            Submit Your Manuscript Prospectus <ArrowUpRight style={{ width: 15, height: 15 }} />
          </button>
        </div>
      </section>

    </div>
  );
}

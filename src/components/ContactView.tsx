import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle, Mail, MapPin, LifeBuoy } from 'lucide-react';
import { Ja } from '../context/AppContext';

export default function ContactView() {
  const { addContactMessage } = Ja();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("General Alliance Inquiry");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) { setErrorMsg("Please provide all required fields."); return; }
    setLoading(true); setErrorMsg(null);
    try {
      const ok = await addContactMessage({ name, email, subject, message });
      if (ok) { setSuccess(true); setName(""); setEmail(""); setMessage(""); }
      else setErrorMsg("Failed to dispatch your transmission. Try offline storage fallback.");
    } catch (err: any) { setErrorMsg(`Transmission error: ${err.message || "Network credentials mismatch."}`); }
    finally { setLoading(false); }
  };

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8" style={{ paddingTop: 112, paddingBottom: 80, minHeight: '100vh' }} id="contact-view">
      <div style={{ textAlign: 'center', maxWidth: 580, margin: '0 auto 56px' }}>
        <span className="eyebrow">Secure Guild Inquiries</span>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(28px,4vw,44px)', fontWeight: 700, color: 'var(--text)', margin: '10px 0 16px', lineHeight: 1.2 }}>Initiate Contact Transmission</h1>
        <p style={{ fontSize: 14, color: 'var(--text-2)', lineHeight: 1.75, margin: 0 }}>
          Have an inquiry regarding upcoming webinars, partnership opportunities, or administrative credentials? Submit a request directly into our secure backstage.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12" style={{ gap: 36, alignItems: 'flex-start' }}>

        {/* Info */}
        <div className="lg:col-span-4" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 24 }}>
            <h4 style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-2)', fontFamily: 'var(--font-mono)', fontWeight: 600, margin: 0, borderBottom: '1px solid var(--border)', paddingBottom: 12 }}>Guild Scribe Operations</h4>
            {[
              { icon: Mail, label: 'OFFICIAL EMAIL', val: 'events@iconbookclub.com' },
              { icon: MapPin, label: 'COMMUNITY NODE', val: 'Clandestine Virtual Orbit', italic: true },
              { icon: LifeBuoy, label: 'AVERAGE RESPONSE', val: 'Under 36 Hours', mono: true },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                <div style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--gold-dim)', border: '1px solid var(--border-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <item.icon style={{ width: 16, height: 16, color: 'var(--gold)' }} />
                </div>
                <div>
                  <p style={{ fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--text-3)', fontFamily: 'var(--font-mono)', margin: '0 0 4px' }}>{item.label}</p>
                  <p style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)', margin: 0, fontStyle: item.italic ? 'italic' : 'normal', fontFamily: item.mono ? 'var(--font-mono)' : 'var(--font-sans)' }}>{item.val}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{ padding: '16px 20px', borderRadius: 10, background: 'rgba(194,150,54,0.06)', border: '1px solid var(--border-gold)' }}>
            <p style={{ fontSize: 12, color: 'rgba(212,170,76,0.85)', lineHeight: 1.7, fontStyle: 'italic', margin: 0 }}>
              "We guard reader privacy absolutely. Inquiries are stored in encrypted databases and never leased to literary advertising firms."
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-8">
          <div className="card" style={{ padding: '32px 36px' }}>
            {success ? (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(74,222,128,0.1)', border: '1px solid rgba(74,222,128,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                  <CheckCircle style={{ width: 28, height: 28, color: '#4ade80' }} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 24, fontWeight: 700, color: '#4ade80', margin: '0 0 12px' }}>Transmission Dispatched</h3>
                <p style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.7, maxWidth: 440, margin: '0 auto 24px' }}>
                  Your inquiry has been successfully transmitted and indexed. Our guild secretariat will review your credentials and reply shortly.
                </p>
                <button onClick={() => setSuccess(false)} className="btn-secondary" style={{ fontSize: 12 }}>Send another message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {errorMsg && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', borderRadius: 8, background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.25)', fontSize: 12, color: '#fca5a5' }}>
                    <AlertCircle style={{ width: 15, height: 15, color: '#f87171', flexShrink: 0 }} />
                    {errorMsg}
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: 16 }}>
                  <div><span className="label">Your Name *</span><input type="text" required placeholder="e.g. Samuel C. Alvarez" value={name} onChange={e => setName(e.target.value)} className="field" /></div>
                  <div><span className="label">Email Address *</span><input type="email" required placeholder="e.g. sam@novelist.org" value={email} onChange={e => setEmail(e.target.value)} className="field" /></div>
                </div>
                <div>
                  <span className="label">Inquiry Subject</span>
                  <select value={subject} onChange={e => setSubject(e.target.value)} className="field" style={{ cursor: 'pointer' }}>
                    <option value="General Alliance Inquiry">General Alliance Inquiry</option>
                    <option value="Spotlight Partnership Proposal">Spotlight Partnership Proposal</option>
                    <option value="Backstage Credentials Inquiry">Backstage Credentials Inquiry</option>
                    <option value="Technical Website Feedback">Technical Website Feedback</option>
                  </select>
                </div>
                <div>
                  <span className="label">Your Message *</span>
                  <textarea required placeholder="Describe detail inquiries, webinar issues, or guild feedback notes here..." value={message} onChange={e => setMessage(e.target.value)} rows={5} className="field" style={{ resize: 'vertical' }} />
                </div>
                <button type="submit" disabled={loading} className="btn-primary" style={{ width: '100%' }}>
                  <span>{loading ? "Dispatching..." : "Transmit Encrypted Message"}</span>
                  <Send style={{ width: 14, height: 14 }} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

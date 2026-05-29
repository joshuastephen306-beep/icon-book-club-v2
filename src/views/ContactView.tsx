import React, { useState, useEffect } from 'react';
import { useClubState } from '../context/ClubStateContext';
import { Mail, Compass, HelpCircle, Send, CheckCircle, Award, ShieldCheck } from 'lucide-react';

export const ContactView: React.FC = () => {
  const { addMessage } = useClubState();
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  // Loaded dynamically
  const [contactEmail, setContactEmail] = useState(() => {
    return localStorage.getItem('icon_club_contact_email') || 'events@iconbookclub.com';
  });

  useEffect(() => {
    setContactEmail(localStorage.getItem('icon_club_contact_email') || 'events@iconbookclub.com');
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    addMessage({
      name,
      email,
      subject: subject || 'General Inquiry',
      message
    });

    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 min-h-screen" id="contact-view">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 pt-8">
        <span className="text-xs font-mono uppercase tracking-widest text-amber-500">Corporate Correspondence</span>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight mt-1">
          Reach Our Editorial Guild
        </h1>
        <p className="text-zinc-400 text-sm mt-4 leading-relaxed max-w-2xl mx-auto">
          Need to verify outreach campaigns? Seeking editorial collaborations, partner memberships, or custom spotlight arrangements? Contact our corporate planning office directly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left column: Contact specifications */}
        <div className="lg:col-span-5 space-y-8 font-sans">
          
          <div className="glass-panel rounded-xl p-6 border border-zinc-90 w-full space-y-6">
            <h3 className="font-display font-semibold text-white tracking-tight text-sm uppercase">
              Corporate Office Coordinates
            </h3>

            <div className="space-y-4">
              
              <div className="flex items-start space-x-3.5">
                <div className="w-9 h-9 bg-amber-505/15 bg-amber-500/10 border border-amber-500/30 rounded flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-amber-500" />
                </div>
                <div>
                  <h5 className="font-mono text-[10px] text-zinc-500 uppercase">Primary Editorial Inbox</h5>
                  <a href={`mailto:${contactEmail}`} className="text-white text-xs sm:text-sm font-medium hover:text-amber-400 transition-colors">
                    {contactEmail}
                  </a>
                  <p className="text-[10px] text-zinc-500 mt-0.5">Average compliance response: Under 6 business hours.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="w-9 h-9 bg-amber-505/15 bg-amber-500/10 border border-amber-500/30 rounded flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4 text-amber-500" />
                </div>
                <div>
                  <h5 className="font-mono text-[10px] text-zinc-550 text-zinc-500 uppercase">Corporate Headquarters</h5>
                  <p className="text-white text-xs sm:text-sm font-medium">
                    Icon Media Group Ltd.
                  </p>
                  <p className="text-[10px] text-zinc-550 text-zinc-500 mt-0.5 leading-relaxed">
                    A limited literary media cooperative registered to host authorized online cultural exhibitions.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="w-9 h-9 bg-amber-505/15 bg-amber-505/10 bg-amber-500/10 border border-amber-505/20 border-amber-500/30 rounded flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4 text-amber-500" />
                </div>
                <div>
                  <h5 className="font-mono text-[10px] text-zinc-550 text-zinc-500 uppercase">Vagabond Safety Verifications</h5>
                  <p className="text-white text-xs leading-relaxed">
                    Verify our official domain certificates. We never use external generic webmail accounts to initiate outreach campaigns.
                  </p>
                </div>
              </div>

            </div>
          </div>

          <div className="p-5 bg-zinc-950 border border-zinc-900 rounded-xl">
            <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-500 font-bold mb-2">Publisher Warning</h4>
            <p className="text-[11px] text-zinc-400 leading-relaxed">
              If you receive communication purported to be from Icon Book Club demanding listing placement fees or deposit costs outside our official channels, please forward headers instantly to <strong className="text-amber-500">{contactEmail}</strong>. All events and spots must be managed directly inside our secure dashboard portal.
            </p>
          </div>

        </div>

        {/* Right column: Form */}
        <div className="lg:col-span-7">
          <div className="glass-panel border-zinc-850 rounded-xl p-6 md:p-8">
            
            {submitted ? (
              <div className="text-center py-16 space-y-4">
                <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto" />
                <h3 className="font-display font-medium text-lg text-white">Correspondence Dispatched</h3>
                <p className="text-xs text-zinc-400 leading-relaxed max-w-sm mx-auto">
                  Thank you, <strong>{name}</strong>. Your correspondence has been logged in our secure database ledger. An authorized editor will reply to <strong>{email}</strong> momentarily.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setSubject('');
                    setMessage('');
                  }}
                  className="mt-6 px-6 py-2 bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white font-mono text-xs rounded transition-all"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs font-mono">
                
                <p className="text-[10px] text-zinc-500 bg-zinc-950 p-3 rounded leading-relaxed mb-4 border border-zinc-900">
                  Notice: Message inputs are stored securely under standard encryption standards in local database vaults. No tracking pixels or advertising tags are utilized inside this form.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="font-sans">
                    <label className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Corporate / Pen Name *</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. Richard Alvarez"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-2 bg-zinc-950 border border-zinc-900 rounded text-xs text-white"
                    />
                  </div>
                  <div className="font-sans">
                    <label className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Response Email Address *</label>
                    <input 
                      type="email"
                      required
                      placeholder="e.g. richard@alvarezbooks.net"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2 bg-zinc-950 border border-zinc-900 rounded text-xs text-white"
                    />
                  </div>
                </div>

                <div className="font-sans">
                  <label className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Subject Matter Header</label>
                  <input 
                    type="text"
                    placeholder="e.g. Verification of invitation email"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-900 rounded text-xs text-white"
                  />
                </div>

                <div className="font-sans">
                  <label className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Your Detailed Query Body *</label>
                  <textarea 
                    required
                    placeholder="Provide detailed description regarding your publisher contract, manuscript links, or verification questions..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={5}
                    className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-900 rounded text-xs text-white font-sans text-sm"
                  />
                </div>

                <div className="pt-2 font-display">
                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-amber-600 to-amber-500 text-gray-950 text-xs font-semibold uppercase tracking-widest rounded transition-all flex items-center justify-center space-x-1.5 hover:brightness-110 active:scale-[0.98]"
                  >
                    <Send className="w-4 h-4" />
                    <span>Dispatch Official Inquiry</span>
                  </button>
                </div>

              </form>
            )}

          </div>
        </div>

      </div>

    </div>
  );
};

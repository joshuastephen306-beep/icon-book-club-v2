import React, { useState, useEffect } from 'react';
import { useClubState } from '../context/ClubStateContext';
import { BookCover } from '../components/BookCover';
import { Shield, Sparkles, Send, CheckCircle, HelpCircle, Award, Compass } from 'lucide-react';

export const ApplyView: React.FC = () => {
  const { addApplicant } = useClubState();
  const [submitted, setSubmitted] = useState(false);
  
  // Custom support email State
  const [contactEmail, setContactEmail] = useState(() => {
    return localStorage.getItem('icon_club_contact_email') || 'events@iconbookclub.com';
  });

  useEffect(() => {
    setContactEmail(localStorage.getItem('icon_club_contact_email') || 'events@iconbookclub.com');
  }, []);
  
  // Form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [bookTitle, setBookTitle] = useState('');
  const [genre, setGenre] = useState('');
  const [summary, setSummary] = useState('');
  const [bio, setBio] = useState('');
  const [links, setLinks] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [coverGrad, setCoverGrad] = useState('from-slate-900 via-indigo-950 to-slate-950 border-indigo-500/20 text-indigo-100');
  const [notes, setNotes] = useState('');

  const gradients = [
    { name: 'Cosmic Slate', style: 'from-slate-900 via-indigo-950 to-slate-950 text-indigo-200 border-indigo-500/25' },
    { name: 'Gilded Amber', style: 'from-zinc-900 via-stone-900 to-stone-950 text-amber-200 border-amber-600/25' },
    { name: 'Imperial Velvet', style: 'from-neutral-900 via-rose-955 to-neutral-950 text-rose-200 border-rose-500/25' },
    { name: 'Teal Meridian', style: 'from-slate-900 via-teal-950 to-slate-950 text-teal-200 border-teal-500/25' },
    { name: 'Crimson Abyss', style: 'from-stone-900 via-red-955 to-stone-950 text-rose-100 border-red-500/25' },
    { name: 'Royal Violet', style: 'from-neutral-900 via-violet-955 to-neutral-950 text-violet-200 border-violet-500/25' }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !bookTitle.trim()) return;

    addApplicant({
      name,
      email,
      bookTitle,
      genre: genre || 'Speculative Fiction',
      summary,
      bio,
      links,
      preferredDate,
      coverColor: coverGrad,
      notes
    });

    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 min-h-screen" id="apply-view">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 pt-8">
        <span className="text-xs font-mono uppercase tracking-widest text-amber-500">Invitation & Application</span>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight mt-1">
          Apply for a Spotlight Session
        </h1>
        <p className="text-zinc-400 text-sm mt-4 leading-relaxed max-w-2xl mx-auto">
          We invite premium traditionally and independently published authors who wish to present their creative research and book core mechanics. Review our process and submit your manuscript prospectus.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left column: Process details and dynamic cover loader */}
        <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-28">
          
          {/* Dynamic Cover Preview block */}
          <div className="glass-panel rounded-xl p-6 border border-zinc-900 space-y-4 flex flex-col items-center">
            <h4 className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest text-center">
              Dynamic Live Cover Mockup
            </h4>
            
            {/* Live cover gets compiled on the fly as they type! */}
            <div className="transform hover:scale-[1.02] transition-transform duration-300">
              <BookCover 
                title={bookTitle || "Your Magical Manuscript Title"}
                authorName={name || "Your Pen Name"}
                genre={genre || "Your Novel Genre"}
                coverGrad={coverGrad}
                size="lg"
              />
            </div>
            
            <p className="text-[10px] font-mono text-zinc-450 text-zinc-400 max-w-xs text-center leading-relaxed">
              If approved, our design director will configure a premium hardcover vector identical to this layout for your private spotlight page.
            </p>
          </div>

          {/* Guidelines block */}
          <div className="space-y-4 font-sans text-xs sm:text-sm leading-relaxed">
            <h3 className="font-display text-base font-bold text-white tracking-tight flex items-center space-x-1.5">
              <Award className="w-5 h-5 text-amber-500" />
              <span>Spotlight Selection Guidelines</span>
            </h3>
            
            <ul className="space-y-3 list-none p-0 text-zinc-350 text-zinc-300">
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0 mr-3 mt-1.5" />
                <span>We prioritize narrative structures exhibiting serious world-building research or historical precision.</span>
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0 mr-3 mt-1.5" />
                <span>The manuscript must have undergone professional copy-editing before submitting an application.</span>
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0 mr-3 mt-1.5" />
                <span>Spotlight sessions are conducted in English on high-definition video feeds. Reliable sound equipment and connections are requisite.</span>
              </li>
            </ul>

          </div>

        </div>

        {/* Right column: Form */}
        <div className="lg:col-span-7">
          <div className="glass-panel rounded-xl border border-zinc-850 p-6 md:p-8">
            
            {submitted ? (
              <div className="text-center py-16 space-y-5">
                <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto" />
                <h3 className="font-display font-medium text-lg text-white tracking-tight">Manuscript Prospectus Submitted</h3>
                <p className="text-sm text-zinc-400 leading-relaxed max-w-md mx-auto">
                  Thank you, <strong>{name}</strong>. Our editorial guild committee will review your submission details representing <strong>"{bookTitle}"</strong>. Expect an official notice from <strong>{contactEmail}</strong> within three business days.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setBookTitle('');
                    setGenre('');
                    setSummary('');
                    setBio('');
                    setLinks('');
                    setPreferredDate('');
                    setNotes('');
                  }}
                  className="mt-6 px-6 py-2.5 bg-gradient-to-r from-amber-600 to-amber-500 text-gray-950 font-display text-xs font-semibold uppercase tracking-widest rounded shadow"
                >
                  Submit Another Manuscript
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 font-sans">
                
                <div className="border-b border-zinc-900 pb-3 mb-6">
                  <h3 className="font-display font-semibold text-white text-sm uppercase tracking-wider">
                    Author Information
                  </h3>
                  <p className="text-zinc-[450] text-[11px] font-mono text-zinc-400 mt-0.5">Please specify your public pen name and primary inbox.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Author Pen Name *</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g., Dr. Evelyn Sterling"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-900 rounded text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Author Email Target *</label>
                    <input 
                      type="email"
                      required
                      placeholder="e.g., evelyn@sterlingreads.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-900 rounded text-xs text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Public Profiles & Websites</label>
                  <input 
                    type="text"
                    placeholder="e.g., twitter: @sterling_space, website: sterlingreads.com"
                    value={links}
                    onChange={(e) => setLinks(e.target.value)}
                    className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-900 rounded text-xs text-white placeholder-zinc-650"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Short Author Biography</label>
                  <textarea 
                    placeholder="Describe your writing credentials, accolades, and previous novels..."
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    rows={3}
                    className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-900 rounded text-xs text-white"
                  />
                </div>

                <div className="border-b border-zinc-900 pb-3 block mt-8">
                  <h3 className="font-display font-semibold text-white text-sm uppercase tracking-wider">
                    Manuscript Prospectus
                  </h3>
                  <p className="text-zinc-[450] text-[11px] font-mono text-zinc-400 mt-0.5">Define your core book mechanics and choosing layout palettes.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Book Title *</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g., Beyond The Silent Pages"
                      value={bookTitle}
                      onChange={(e) => setBookTitle(e.target.value)}
                      className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-900 rounded text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Sub-Genre Classification</label>
                    <input 
                      type="text"
                      placeholder="e.g., Hard Science Fiction / Historical"
                      value={genre}
                      onChange={(e) => setGenre(e.target.value)}
                      className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-900 rounded text-xs text-white"
                    />
                  </div>
                </div>

                {/* Choosing layout color palette */}
                <div>
                  <label className="block text-[10px] font-mono text-zinc-500 uppercase mb-2">Select Book Cover Palette Theme</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {gradients.map((g) => (
                      <button
                        key={g.style}
                        type="button"
                        onClick={() => setCoverGrad(g.style)}
                        className={`px-3 py-2.5 rounded border text-[10px] font-mono uppercase tracking-wider text-center transition-all ${
                          coverGrad === g.style
                            ? 'bg-amber-500/10 text-amber-300 border-amber-500/40 font-bold'
                            : 'bg-zinc-950 text-zinc-400 border-zinc-900 hover:text-zinc-200'
                        }`}
                      >
                        {g.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Book Summary / Synopsis</label>
                  <textarea 
                    placeholder="Provide a compelling overview of your book's primary conflict and setting details..."
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    rows={4}
                    className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-900 rounded text-xs text-white"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Preferred Spotlight Timing</label>
                    <input 
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-900 rounded text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Additional Notes</label>
                    <input 
                      type="text"
                      placeholder="e.g. Traditional publisher, current launch dates..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-900 rounded text-xs text-white"
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-amber-600 to-amber-500 text-gray-950 font-display text-xs font-semibold uppercase tracking-widest rounded-md hover:brightness-110 hover:shadow-xl hover:shadow-amber-500/10 active:scale-[0.98] transition-all flex items-center justify-center space-x-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Apply for Book Spotlight</span>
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

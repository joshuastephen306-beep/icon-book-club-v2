import React, { useState, useEffect } from 'react';
import { useClubState } from '../context/ClubStateContext';
import { ArrowRight, Mail, Instagram, Globe, Compass, Award } from 'lucide-react';

interface FooterProps {
  onNavigate: (hash: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { addSubscriber } = useClubState();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // Secret 5-click gesture tracker for Backstage entry
  const [logoClicks, setLogoClicks] = useState(0);
  
  // Custom Dynamic links loaded from settings (stored locally for instant client update)
  const [instagramAccount, setInstagramAccount] = useState(() => {
    return localStorage.getItem('icon_club_instagram_url') || 'https://instagram.com';
  });
  const [contactEmail, setContactEmail] = useState(() => {
    return localStorage.getItem('icon_club_contact_email') || 'events@iconbookclub.com';
  });

  useEffect(() => {
    const handleStorageChange = () => {
      setInstagramAccount(localStorage.getItem('icon_club_instagram_url') || 'https://instagram.com');
      setContactEmail(localStorage.getItem('icon_club_contact_email') || 'events@iconbookclub.com');
    };
    window.addEventListener('storage', handleStorageChange);
    // Dynamic polling keeps state fully synced in layout
    const interval = setInterval(handleStorageChange, 1000);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  const handleSecretLogoClick = () => {
    setLogoClicks(prev => {
      const next = prev + 1;
      if (next >= 5) {
        onNavigate('#/admin');
        return 0;
      }
      return next;
    });
    // Autoclear click count if delayed
    const timeout = setTimeout(() => setLogoClicks(0), 3000);
    return () => clearTimeout(timeout);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    
    const added = addSubscriber(email);
    if (added) {
      setStatus('success');
      setEmail('');
      setTimeout(() => setStatus('idle'), 5000);
    } else {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 pt-16 pb-12" id="site-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid split */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 mb-12">
          
          {/* Brand Column */}
          <div className="md:col-span-5 flex flex-col space-y-4">
            <div 
              onClick={handleSecretLogoClick}
              className="flex items-center space-x-2.5 cursor-default select-none group"
              title="Icon Book Club Platform"
            >
              <div className="w-8 h-8 rounded bg-amber-500/10 border border-amber-500/20 flex items-center justify-center group-hover:border-amber-500/40 transition-colors">
                <Award className="w-4 h-4 text-amber-500 group-hover:scale-110 transition-transform" />
              </div>
              <div className="flex items-center">
                <span className="font-display text-lg font-bold tracking-tight text-white uppercase group-hover:text-amber-400 transition-colors">
                  Icon
                </span>
                <span className="font-serif italic text-lg text-amber-500 ml-1">
                  Book Club
                </span>
              </div>
            </div>
            <p className="text-sm font-sans text-zinc-400 max-w-sm leading-relaxed">
              We operate an invitation-only premium media platform highlighting extraordinary authors, literary setting designs, and rigorous creative prose research across international speculative and fictional genres.
            </p>
            {/* Trusted indicators */}
            <div className="pt-2 flex items-center space-x-2.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">
                LITERARY MEDIA ACCREDITED • 2026
              </span>
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3 grid grid-cols-2 gap-4">
            <div>
              <h4 className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-4">
                Explore
              </h4>
              <ul className="space-y-2.5">
                <li>
                  <button onClick={() => onNavigate('#/')} className="text-xs text-zinc-400 hover:text-amber-400 transition-colors">
                    Home
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('#/events')} className="text-xs text-zinc-400 hover:text-amber-400 transition-colors">
                    Live Event Calendar
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('#/archive')} className="text-xs text-zinc-400 hover:text-amber-400 transition-colors">
                    Past Recap Library
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('#/about')} className="text-xs text-zinc-400 hover:text-amber-400 transition-colors">
                    Our Mission Values
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-4">
                Resources
              </h4>
              <ul className="space-y-2.5">
                <li>
                  <button onClick={() => onNavigate('#/apply')} className="text-xs text-zinc-400 hover:text-amber-400 font-medium text-amber-500/80 transition-colors">
                    Apply for Spotlight
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('#/contact')} className="text-xs text-zinc-400 hover:text-amber-400 transition-colors">
                    Reach Out
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Luxury Newsletter box */}
          <div className="md:col-span-4 flex flex-col space-y-4">
            <h4 className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
              The Reader & Author Guild
            </h4>
            <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
              Subscribe to the private bulletin. Receive invitations to restricted-attendance virtual salons and new author application schedules.
            </p>
            <form onSubmit={handleSubscribe} className="relative max-w-sm">
              <input 
                type="email"
                required
                placeholder="Enter your professional email..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded text-xs text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-amber-500/40 focus:border-amber-500/40"
              />
              <button 
                type="submit"
                className="absolute right-1 top-1 h-[34px] px-3 bg-gradient-to-r from-amber-600 to-amber-500 rounded text-gray-950 font-semibold uppercase text-[10px] tracking-wide hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
            {status === 'success' && (
              <p className="text-[11px] text-emerald-400 font-mono">✓ Successfully subscribed to the Guild bulletin.</p>
            )}
            {status === 'error' && (
              <p className="text-[11px] text-zinc-500 font-mono">ℹ Email already exists in our subscriber roll.</p>
            )}
          </div>

        </div>

        {/* Divider lines */}
        <div className="border-t border-zinc-900 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-zinc-500 text-[11px]">
          
          <div 
            onClick={handleSecretLogoClick}
            className="flex flex-col md:flex-row items-center md:space-x-4 space-y-1 md:space-y-0 text-center md:text-left cursor-default select-none group"
            title="Scholarly Collective"
          >
            <span className="group-hover:text-zinc-400 transition-colors">© 2026 Icon Book Club platform. All rights administered.</span>
            <span className="hidden md:inline text-zinc-800">•</span>
            <span className="group-hover:text-amber-500/80 transition-colors">A Premium Literary Collective.</span>
          </div>

          {/* Social icons */}
          <div className="flex space-x-6">
            <a href={`mailto:${contactEmail}`} className="hover:text-amber-400 transition-colors flex items-center space-x-1">
              <Mail className="w-3.5 h-3.5" />
              <span className="font-mono text-[10px]">{contactEmail}</span>
            </a>
            <a href={instagramAccount} target="_blank" rel="noreferrer" className="hover:text-amber-500 hover:text-white transition-colors">
              <Instagram className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
};

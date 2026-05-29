import React, { useState, useEffect } from 'react';
import { Menu, X, Award } from 'lucide-react';

interface NavbarProps {
  currentHash: string;
  onNavigate: (hash: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentHash, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Spotlight Home', hash: '#/' },
    { name: 'Upcoming Lineup', hash: '#/events' },
    { name: 'Spotlight Archive', hash: '#/archive' },
    { name: 'The Club Story', hash: '#/about' },
    { name: 'Corporate Contact', hash: '#/contact' },
  ];

  const handleNavClick = (hash: string) => {
    onNavigate(hash);
    setMobileMenuOpen(false);
  };

  const isActive = (hash: string) => {
    if (hash === '#/') return currentHash === '#/' || currentHash === '';
    return currentHash.startsWith(hash);
  };

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-gray-950/80 backdrop-blur-md border-b border-white/5 py-4 shadow-lg' 
          : 'bg-transparent py-6'
      }`}
      id="main-navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-10">
          
          {/* Logo Brand */}
          <div 
            onClick={() => handleNavClick('#/')} 
            className="flex items-center space-x-2.5 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center group-hover:border-amber-500/60 transition-colors">
              <Award className="w-5 h-5 text-amber-500 group-hover:rotate-6 transition-transform" />
            </div>
            <div>
              <div className="flex items-center">
                <span className="font-display text-lg font-bold tracking-tight text-white uppercase sm:text-xl">
                  Icon
                </span>
                <span className="font-serif italic text-lg text-amber-500 ml-1">
                  Book Club
                </span>
              </div>
              <p className="text-[9px] font-mono tracking-widest text-zinc-400 uppercase leading-none mt-0.5">
                Premium Author Spotlight
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.hash}
                onClick={() => handleNavClick(item.hash)}
                className={`text-xs uppercase tracking-widest font-mono font-medium transition-colors hover:text-amber-400 ${
                  isActive(item.hash) ? 'text-amber-500' : 'text-zinc-300'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Action Call buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={() => handleNavClick('#/apply')}
              className="px-5 py-2.5 bg-gradient-to-r from-amber-600 to-amber-500 text-gray-950 font-display text-xs font-semibold uppercase tracking-wider rounded-[10px] border border-transparent hover:shadow-lg hover:shadow-amber-500/10 hover:brightness-110 active:scale-[0.98] transition-all"
            >
              Apply for Spotlight
            </button>
          </div>

          {/* Mobile Hamburguer Toggle */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-zinc-400 hover:text-white focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Context Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden animate-fade-in absolute top-[72px] left-0 w-full bg-gray-950/95 border-b border-zinc-850 p-6 flex flex-col space-y-4">
          {navItems.map((item) => (
            <button
              key={item.hash}
              onClick={() => handleNavClick(item.hash)}
              className={`text-left text-sm uppercase tracking-wider font-mono py-2 ${
                isActive(item.hash) ? 'text-amber-400 font-semibold' : 'text-zinc-300'
              }`}
            >
              {item.name}
            </button>
          ))}
          <div className="border-t border-zinc-850 pt-4 flex flex-col space-y-3">
            <button
              onClick={() => handleNavClick('#/apply')}
              className="w-full text-center py-3 bg-amber-500 hover:bg-amber-600 text-gray-950 font-display text-sm font-semibold uppercase tracking-wider rounded transition-colors"
            >
              Apply for Spotlight
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

import React, { useState } from 'react';
import { Send, BookOpen, AlertCircle, CheckCircle, Sparkles } from 'lucide-react';
import { supabase } from '../supabaseClient';
import confetti from 'canvas-confetti';

interface AuthorFormProps {
  onSuccess: () => void;
}

export default function AuthorApplicationForm({ onSuccess }: AuthorFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [bookTitle, setBookTitle] = useState('');
  const [genre, setGenre] = useState('Fiction & Novel');
  const [synopsis, setSynopsis] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const genres = [
    'Fiction & Novel',
    'Thriller, Crime & Mystery',
    'Sci-Fi & Cyberpunk',
    'Biographies & Memoir',
    'Historical Fiction',
    'Self-Help & Business',
    'Fantasy & Mythos',
    'Poetry & Essays'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !bookTitle || !synopsis) {
      setErrorMessage('Please fill in all standard fields before submitting.');
      return;
    }

    setLoading(true);
    setErrorMessage(null);

    try {
      const { error } = await supabase
        .from('applicants')
        .insert([
          {
            name,
            email,
            book_title: bookTitle,
            genre,
            synopsis,
            status: 'Pending'
          }
        ])
        .select();

      if (error) {
        throw error;
      }

      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#fbbf24', '#f59e0b', '#d97706', '#1e1b18']
      });

      setSuccess(true);
      setName('');
      setEmail('');
      setBookTitle('');
      setGenre('Fiction & Novel');
      setSynopsis('');
      
      if (onSuccess) {
        onSuccess();
      }
    } catch (err: any) {
      console.error('Database save error:', err);
      setErrorMessage(`Connection Error: ${err.message || 'Check connection or database credentials'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="gilded-card rounded-2xl p-6 md:p-8 relative overflow-hidden max-w-2xl mx-auto border border-amber-500/15">
      {/* Decorative Golden Light Ray */}
      <div className="absolute top-0 right-0 w-36 h-36 bg-amber-500/10 blur-3xl rounded-full -mr-16 -mt-16 pointer-events-none"></div>

      {success ? (
        <div className="text-center py-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-500/10 text-amber-500 mb-4 animate-bounce border border-amber-500/20">
            <CheckCircle size={32} id="success-icon" />
          </div>
          <h3 className="font-serif text-2xl font-bold text-amber-400 mb-2 gold-glow">Application Submitted Successfully</h3>
          <p className="text-stone-300 text-sm max-w-md mx-auto mb-6">
            Congratulations! Your literary request for <strong className="text-white">"{bookTitle}"</strong> has been successfully registered to the database. Our team will review your application soon.
          </p>
          <button
            onClick={() => setSuccess(false)}
            id="new-applicant-btn"
            className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold text-xs tracking-widest rounded transition uppercase duration-200"
          >
            Apply for another book
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} id="apply-spotlight-form" className="space-y-5">
          <div className="mb-4">
            <div className="flex items-center gap-2 text-amber-500 font-display font-semibold text-xs tracking-widest uppercase mb-1">
              <Sparkles size={14} className="text-amber-400 animate-pulse" id="sparkle-icon" /> Exclusive Author Spotlight
            </div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-100 tracking-tight">Apply for Literary Spotlight</h3>
            <p className="text-xs text-stone-400 mt-1">Submit your book to be featured in our upcoming live virtual author spotlight events.</p>
          </div>

          {errorMessage && (
            <div className="flex items-center gap-2 p-3 bg-red-950/40 border border-red-500/30 text-red-200 text-xs rounded-lg">
              <AlertCircle size={16} className="shrink-0 text-red-400" id="error-alert-icon" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-amber-500/80 uppercase tracking-widest mb-1.5">Your Name or Pen Name</label>
              <input
                type="text"
                placeholder="e.g. Samuel Vance"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 bg-[#1b1918] border border-amber-500/15 focus:border-amber-500/50 focus:outline-none focus:ring-1 focus:ring-amber-500/50 rounded text-stone-100 text-sm transition"
                required
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-amber-500/80 uppercase tracking-widest mb-1.5">Official Email Address</label>
              <input
                type="email"
                placeholder="author@penman.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 bg-[#1b1918] border border-amber-500/15 focus:border-amber-500/50 focus:outline-none focus:ring-1 focus:ring-amber-500/50 rounded text-stone-100 text-sm transition"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-amber-500/80 uppercase tracking-widest mb-1.5">Book Title</label>
              <div className="relative">
                <BookOpen size={14} className="absolute left-3 top-3.5 text-amber-500/55" id="book-icon" />
                <input
                  type="text"
                  placeholder="e.g. Midnight Clockwork"
                  value={bookTitle}
                  onChange={(e) => setBookTitle(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-[#1b1918] border border-amber-500/15 focus:border-amber-500/50 focus:outline-none focus:ring-1 focus:ring-amber-500/50 rounded text-stone-100 text-sm transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-amber-500/80 uppercase tracking-widest mb-1.5">Genre</label>
              <select
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                className="w-full px-3 py-2 bg-[#1b1918] border border-amber-500/15 focus:border-amber-500/50 focus:outline-none focus:ring-1 focus:ring-amber-500/50 rounded text-stone-100 text-sm transition cursor-pointer"
              >
                {genres.map((g) => (
                  <option key={g} value={g} className="bg-stone-950 text-stone-100">{g}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-amber-500/80 uppercase tracking-widest mb-1.5">Book Synopsis Overview</label>
            <textarea
              rows={4}
              placeholder="Provide a compelling overview of your book and why it deserves a spotlight interview slot..."
              value={synopsis}
              onChange={(e) => setSynopsis(e.target.value)}
              className="w-full px-3 py-2 bg-[#1b1918] border border-amber-500/15 focus:border-amber-500/50 focus:outline-none focus:ring-1 focus:ring-amber-500/50 rounded text-stone-100 text-sm transition resize-none"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={loading}
            id="apply-btn-submit"
            className="w-full py-3 bg-amber-500 hover:bg-amber-600 disabled:bg-stone-800 disabled:text-stone-500 text-stone-950 font-bold text-xs uppercase tracking-widest rounded-lg transition duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-sm hover:shadow-md"
          >
            <Send size={12} id="send-icon" />
            {loading ? 'Submitting Details...' : 'Submit Spotlight Request'}
          </button>
        </form>
      )}
    </div>
  );
}

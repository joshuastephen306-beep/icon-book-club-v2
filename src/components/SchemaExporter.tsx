import React, { useState } from 'react';
import { Copy, Check, Database, Terminal, ShieldAlert } from 'lucide-react';

export default function SchemaExporter() {
  const [copied, setCopied] = useState(false);

  const sqlSchema = `-- Supabase SQL Schema for "Icon Book Club"
-- Run these statements in your Supabase SQL Editor to sync perfectly.

-- 1. Create applicants table (Author Applications)
CREATE TABLE IF NOT EXISTS public.applicants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    status TEXT DEFAULT 'Pending' NOT NULL, -- 'Pending', 'Approved', 'Scheduled', 'Declined'
    book_title TEXT NOT NULL,
    genre TEXT NOT NULL,
    synopsis TEXT NOT NULL
);

-- 2. Create events table (Scheduled Virtual Books/Interviews)
CREATE TABLE IF NOT EXISTS public.events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    book_title TEXT NOT NULL,
    author_name TEXT NOT NULL,
    event_date DATE NOT NULL,
    status TEXT DEFAULT 'scheduled' NOT NULL -- 'scheduled', 'completed', 'canceled'
);

-- 3. Create newsletter entries table
CREATE TABLE IF NOT EXISTS public.newsletter (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    email TEXT UNIQUE NOT NULL
);

-- 4. Create newsletter_subscribers table (sync helper/backup)
CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    email TEXT UNIQUE NOT NULL
);

-- Enable Row-Level Security (RLS) policies to allow client actions
ALTER TABLE public.applicants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.newsletter ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- Dynamic Policy: Allow reading and inserting
DROP POLICY IF EXISTS "Allow public read-write" ON public.applicants;
CREATE POLICY "Allow public read-write" ON public.applicants FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Allow public read-write" ON public.events;
CREATE POLICY "Allow public read-write" ON public.events FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Allow public read-write" ON public.newsletter;
CREATE POLICY "Allow public read-write" ON public.newsletter FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Allow public read-write" ON public.newsletter_subscribers;
CREATE POLICY "Allow public read-write" ON public.newsletter_subscribers FOR ALL USING (true) WITH CHECK (true);

-- 5. Insert elegant demo records (optional)
INSERT INTO public.events (title, description, book_title, author_name, event_date, status) VALUES
('Inside Gilded Shadows: A Modern Neo-Noir Chat', 'An exquisite live visual panel and interactive QA session with world-renowned writer Alden Stark regarding his latest bestselling crime thriller.', 'Gilded Shadows', 'Alden Stark', (CURRENT_DATE + INTERVAL '4 days')::date, 'scheduled'),
('Woven Odyssey: Tapestries of Time and Place', 'A virtual keynote and deep reading session with award-winning novelist Clara Vance on historical fiction and architectural prose.', 'Tapestries of Time', 'Clara Vance', (CURRENT_DATE + INTERVAL '10 days')::date, 'scheduled')
ON CONFLICT DO NOTHING;

INSERT INTO public.applicants (name, email, status, book_title, genre, synopsis) VALUES
('Evelyn Thorne', 'evelyn@thornebooks.com', 'Approved', 'The Clockwork Alchemist', 'Steampunk Fantasy', 'A disgraced mechanist discovers a forbidden steam design that turns raw brass into a visual, living consciousness.'),
('Arthur Pendelton', 'arthur.p@penman.org', 'Pending', 'Midnight in Venice', 'Historical Mystery', 'A high-society heist inside 18th-century Venice unfolds during the annual masquerade carnaval.')
ON CONFLICT DO NOTHING;
`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(sqlSchema);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#12100f] rounded-2xl border border-amber-500/12 p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
        <div className="flex items-center gap-3">
          <div className="flex p-2.5 rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/20">
            <Database size={22} className="shrink-0" id="db-icon" />
          </div>
          <div>
            <h3 className="font-serif font-bold text-lg text-amber-100">Supabase SQL Editor Setup</h3>
            <p className="text-xs text-stone-400">Run this script inside your Supabase dashboard SQL Editor to prepare all database fields perfectly.</p>
          </div>
        </div>
        <button
          onClick={copyToClipboard}
          id="copy-schema-btn"
          className="flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-amber-500 hover:bg-amber-600 text-stone-950 transition cursor-pointer"
        >
          {copied ? <Check size={14} id="check-icon" /> : <Copy size={14} id="copy-icon" />}
          {copied ? 'Copied to Clipboard!' : 'Copy SQL Script'}
        </button>
      </div>

      <div className="bg-stone-950 rounded-xl p-4 border border-amber-500/10 font-mono text-xs text-stone-300 max-h-80 overflow-y-auto relative">
        <div className="absolute top-2 right-2 text-[10px] text-amber-500/80 uppercase font-bold tracking-wider flex items-center gap-1">
          <Terminal size={10} id="terminal-icon" /> SQL
        </div>
        <pre className="whitespace-pre-wrap select-all pr-12 leading-relaxed text-left">{sqlSchema}</pre>
      </div>

      <div className="mt-4 flex items-start gap-2 text-xs text-stone-450">
        <ShieldAlert size={14} className="mt-0.5 shrink-0 text-amber-500/80" id="alert-icon" />
        <p>Submitting the landing page Author application form or joining the newsletter will directly populate your live tables in real time.</p>
      </div>
    </div>
  );
}

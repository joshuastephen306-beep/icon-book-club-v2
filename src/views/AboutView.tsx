import React from 'react';
import { Award, Heart, Shield, Compass, BookOpen, Clock, Users, ArrowUpRight } from 'lucide-react';

interface AboutViewProps {
  onNavigate: (hash: string) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 min-h-screen space-y-24" id="about-view">
      
      {/* 1. Brand Mission Story Header */}
      <section className="text-center max-w-3xl mx-auto pt-8">
        <span className="text-xs font-mono uppercase tracking-widest text-amber-500">The Editorial Chronicle</span>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight mt-1">
          A Higher Standard of <br />
          <span className="font-serif italic text-amber-500 font-normal">Literary Spotlight</span>
        </h1>
        <p className="text-zinc-400 text-sm mt-5 leading-relaxed font-sans max-w-2xl mx-auto">
          Icon Book Club was founded by a guild of editors and designers who grew weary of crowded, commercialized digital book communities. We established a boutique, invitation-only platform dedicated to profound literary interviews.
        </p>
      </section>

      {/* 2. Visual Split Story section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Story copy */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-amber-500/10 border border-amber-500/30 rounded text-[10px] font-mono text-amber-300 uppercase tracking-wider">
            <span>OUR TRADITION OF TRUST</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight leading-snug">
            We Treat Storytelling as an Academic Endeavor
          </h2>
          <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed font-sans">
            Unlike standard book promotion services which treat novels as basic commodities, we study the academic models, structural frameworks, and geological maps behind your narrative.
          </p>
          <p className="text-zinc-400 text-xs leading-relaxed">
            Our mission is to construct a rigorous historical archive of detailed dialogues. We ensure that when an author shares their Icon Book Club link, their publishers, agents, and readers immediately identify the session as a verified symbol of literary merit and writer excellence.
          </p>
          
          <div className="grid grid-cols-2 gap-6 pt-4">
            <div className="border-l border-amber-500 pl-4 space-y-1">
              <h5 className="font-semibold text-white text-xs uppercase font-mono">The Invitation Oath</h5>
              <p className="text-zinc-450 text-zinc-400 text-[11px] leading-relaxed">We never load our feeds with affiliate noise or sponsored popups. Merit reigns absolute.</p>
            </div>
            <div className="border-l border-amber-500 pl-4 space-y-1">
              <h5 className="font-semibold text-white text-xs uppercase font-mono">Precision Archiving</h5>
              <p className="text-zinc-400 text-[11px] leading-relaxed">Our static recap cards are permanently hosted on fast servers for authors to use on media kits.</p>
            </div>
          </div>
        </div>

        {/* Story visual representation (bento boxes) */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          <div className="bg-zinc-950/40 p-5 rounded-lg border border-zinc-900 flex flex-col space-y-3">
            <Shield className="w-6 h-6 text-amber-500" />
            <h4 className="font-sans font-semibold text-white text-xs uppercase tracking-tight">Psychological Safety</h4>
            <p className="text-[11px] text-zinc-400 leading-relaxed">
              We operate secure meeting lines with restricted RSVP entries, eliminating online heckling or chaotic interference.
            </p>
          </div>
          <div className="bg-zinc-950/40 p-5 rounded-lg border border-zinc-900 flex flex-col space-y-3 mt-4">
            <Compass className="w-6 h-6 text-amber-500" />
            <h4 className="font-sans font-semibold text-white text-xs uppercase tracking-tight">Artistic Direction</h4>
            <p className="text-[11px] text-zinc-400 leading-relaxed">
              Our design crew crafts custom vectors and hardcover book layouts to elevate your digital press presence.
            </p>
          </div>
          <div className="bg-zinc-950/40 p-5 rounded-lg border border-zinc-900 flex flex-col space-y-3">
            <Clock className="w-6 h-6 text-amber-500" />
            <h4 className="font-sans font-semibold text-white text-xs uppercase tracking-tight">No Rushed Formats</h4>
            <p className="text-[11px] text-zinc-400 leading-relaxed">
              60 to 90 minute calendars ensure we have adequate room to dissect complex subplots and research vectors.
            </p>
          </div>
          <div className="bg-zinc-950/40 p-5 rounded-lg border border-zinc-900 flex flex-col space-y-3 mt-4">
            <Users className="w-6 h-6 text-amber-500" />
            <h4 className="font-sans font-semibold text-white text-xs uppercase tracking-tight">Vetted Circles</h4>
            <p className="text-[11px] text-zinc-400 leading-relaxed">
              Audiences consist of fellow novelists, academic readers, and independent editors looking for deep craft talk.
            </p>
          </div>
        </div>

      </section>

      {/* 3. The 4-step Spotlight Process: How it Works */}
      <section className="bg-zinc-950 border-y border-zinc-900/50 py-16" id="process-blueprint">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-12">
          
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-amber-500">The Spotlight Blueprint</span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              An Elevated Process from Start to Recap
            </h3>
            <p className="text-zinc-400 text-xs sm:text-sm max-w-xl mx-auto">
              Our structured workflow is designed to guarantee high professional standards and zero friction for participating novelists.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            <div className="space-y-3 relative text-center md:text-left">
              <div className="w-10 h-10 rounded bg-amber-500/10 border border-amber-500/20 flex items-center justify-center font-mono font-bold text-amber-400 mx-auto md:mx-0">
                01
              </div>
              <h5 className="font-sans font-semibold text-white text-xs uppercase tracking-tight">Prospectus Submission</h5>
              <p className="text-[11px] text-zinc-450 text-zinc-400 leading-relaxed">
                Submit raw synopsis, biographical credentials, and preferred calendar schedules via our encrypted prospectus form.
              </p>
            </div>

            <div className="space-y-3 relative text-center md:text-left">
              <div className="w-10 h-10 rounded bg-amber-500/10 border border-amber-500/20 flex items-center justify-center font-mono font-bold text-amber-400 mx-auto md:mx-0">
                02
              </div>
              <h5 className="font-sans font-semibold text-white text-xs uppercase tracking-tight">Editorial Vetting</h5>
              <p className="text-[11px] text-zinc-450 text-zinc-400 leading-relaxed">
                Our committee inspects files and drafts a customized interview outline mapping geological setting questions or structural subplots.
              </p>
            </div>

            <div className="space-y-3 relative text-center md:text-left">
              <div className="w-10 h-10 rounded bg-amber-500/10 border border-amber-500/20 flex items-center justify-center font-mono font-bold text-amber-400 mx-auto md:mx-0">
                03
              ✥
              </div>
              <h5 className="font-sans font-semibold text-white text-xs uppercase tracking-tight">Virtual Salon Dialog</h5>
              <p className="text-[11px] text-zinc-450 text-zinc-400 leading-relaxed">
                Connect via private enterprise meeting lines. Lead a structured 60-70 minute dialogue moderated by our Chief Planner.
              </p>
            </div>

            <div className="space-y-3 relative text-center md:text-left">
              <div className="w-10 h-10 rounded bg-amber-500/10 border border-amber-500/20 flex items-center justify-center font-mono font-bold text-amber-400 mx-auto md:mx-0">
                04
              </div>
              <h5 className="font-sans font-semibold text-white text-xs uppercase tracking-tight">Archival Ledger Sync</h5>
              <p className="text-[11px] text-zinc-450 text-zinc-400 leading-relaxed">
                We bundle the transcript, discussion bullets, key takeaways, and purchase buy-links into a clean, permanent showcase page.
              </p>
            </div>

          </div>

          <div className="pt-6">
            <button
              onClick={() => onNavigate('#/apply')}
              className="px-8 py-3.5 bg-gradient-to-r from-amber-600 to-amber-500 text-gray-950 font-display text-xs font-semibold uppercase tracking-widest rounded-md hover:shadow-lg hover:shadow-amber-500/10 transition-all inline-flex items-center space-x-2"
            >
              <span>Submit Your Manuscript Prospectus</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

    </div>
  );
};

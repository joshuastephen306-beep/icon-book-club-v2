import React, { useState, useEffect } from 'react';
import { Ja } from '../context/AppContext';
import BookCover from './BookCover';
import { Award, Send, CheckCircle, AlertCircle, Upload, FileText, Trash2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ApplyView() {
  const { addApplicant } = Ja();
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Custom support email State (matching original ApplyView lookup)
  const [contactEmail, setContactEmail] = useState(() => {
    return localStorage.getItem('icon_club_contact_email') || 'events@iconbookclub.com';
  });

  useEffect(() => {
    setContactEmail(localStorage.getItem('icon_club_contact_email') || 'events@iconbookclub.com');
  }, []);

  // Form states matching original fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [links, setLinks] = useState('');
  const [bio, setBio] = useState('');
  const [bookTitle, setBookTitle] = useState('');
  const [genre, setGenre] = useState('');
  const [coverGrad, setCoverGrad] = useState('from-slate-900 via-indigo-950 to-slate-950 border-indigo-500/20 text-indigo-100');
  const [summary, setSummary] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');

  // File Upload states
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const gradients = [
    { name: 'Cosmic Slate', style: 'from-slate-900 via-indigo-950 to-slate-950 text-indigo-200 border-indigo-500/25' },
    { name: 'Gilded Amber', style: 'from-zinc-900 via-stone-900 to-stone-950 text-amber-200 border-amber-600/25' },
    { name: 'Imperial Velvet', style: 'from-neutral-900 via-rose-955 to-neutral-950 text-rose-200 border-rose-500/25' },
    { name: 'Teal Meridian', style: 'from-slate-900 via-teal-950 to-slate-950 text-teal-200 border-teal-500/25' },
    { name: 'Crimson Abyss', style: 'from-stone-900 via-red-955 to-stone-950 text-rose-100 border-red-500/25' },
    { name: 'Royal Violet', style: 'from-neutral-900 via-violet-955 to-neutral-950 text-violet-200 border-violet-500/25' }
  ];

  const handleFile = (file: File) => {
    const allowedExtensions = ['pdf', 'docx', 'doc', 'epub', 'txt'];
    const extension = file.name.split('.').pop()?.toLowerCase();
    
    if (!extension || !allowedExtensions.includes(extension)) {
      alert('Forbidden file signature! Supported file types are PDF, DOCX, DOC, EPUB, or TXT.');
      return;
    }
    
    if (file.size > 15 * 1024 * 1024) {
      alert('File size too large. Maximum prospectus file size limit is 15MB.');
      return;
    }

    setUploadedFile(file);
    setIsUploading(true);
    setUploadProgress(0);

    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      if (progress >= 100) {
        clearInterval(interval);
        setUploadProgress(100);
        setIsUploading(false);
      } else {
        setUploadProgress(progress);
      }
    }, 100);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = 2;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim() || !email.trim() || !bookTitle.trim() || !summary.trim()) {
      setErrorMessage('Required prospectus details missing. Please check title, summary, name and email targets.');
      return;
    }

    setLoading(true);
    setErrorMessage(null);

    try {
      // Consolidate rich features beautifully for Supabase viewing in CmsDashboard
      const gradientObj = gradients.find(g => g.style === coverGrad);
      const gradientName = gradientObj ? gradientObj.name : 'Custom Cosmic Slate';
      
      const consolidatedSynopsis = `${summary}\n\n--- COMPREHENSIVE DOSSIER METADATA ---\n• Social Profile links: ${links || 'None'}\n• Author Bio: ${bio || 'None'}\n• Cover Artwork Preset: ${gradientName}\n• Attached Manuscript File: ${uploadedFile ? `${uploadedFile.name} (${formatFileSize(uploadedFile.size)})` : 'None Uploaded'}\n• Candidate Target RSVP date: ${preferredDate ? new Date(preferredDate).toLocaleDateString() : 'Flexible'}\n• Notes Summary: ${notes || 'None'}`;

      const success = await addApplicant({
        name,
        email,
        bookTitle,
        bookGenre: genre || 'Speculative Fiction',
        synopsis: consolidatedSynopsis
      });

      if (success) {
        confetti({
          particleCount: 150,
          spread: 85,
          origin: { y: 0.6 },
          colors: ['#fbbf24', '#f59e0b', '#d97706', '#1e1b18']
        });
        setSubmitted(true);
      } else {
        setErrorMessage('Failed to submit candidate prospectus data. Please retry after verifying your network connection.');
      }
    } catch (err: any) {
      console.error(err);
      setErrorMessage(`Selection Registry Core Connection Error: ${err.message || 'Database reject response'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 min-h-screen animate-fade-in" id="apply-view">
      
      {/* Header (Original style) */}
      <div className="text-center max-w-3xl mx-auto mb-16 pt-8">
        <span className="eyebrow">Invitation & Application</span>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--navy)] tracking-tight leading-tight mt-1">
          Apply for a Spotlight Session
        </h1>
        <p className="text-[var(--text-2)] text-sm mt-4 leading-relaxed max-w-2xl mx-auto">
          We invite premium traditionally and independently published authors who wish to present their creative research and book core mechanics. Review our process and submit your manuscript prospectus.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left column: Process details and dynamic cover loader */}
        <div className="lg:col-span-4 lg:col-span-5 space-y-8 lg:sticky lg:top-28">
          
          {/* Dynamic Cover Preview block */}
          <div className="glass-panel rounded-xl p-6 border border-[var(--border)] space-y-4 flex flex-col items-center">
            <h4 className="text-[10px] font-mono text-[var(--text-3)] uppercase tracking-widest text-center">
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
            
            <p className="text-[10px] font-mono text-[var(--text-2)] max-w-xs text-center leading-relaxed">
              If approved, our design director will configure a premium hardcover vector identical to this layout for your private spotlight page.
            </p>
          </div>

          {/* Guidelines block */}
          <div style={{display:"flex",flexDirection:"column",gap:16}}>
            <h3 style={{fontFamily:"var(--font-serif)",fontSize:18,fontWeight:700,color:"var(--text)",display:"flex",alignItems:"center",gap:8,margin:0}}>
              <Award className="w-5 h-5 text-[var(--gold)]" />
              <span>Spotlight Selection Guidelines</span>
            </h3>
            
            <ul style={{display:"flex",flexDirection:"column",gap:12,listStyle:"none",padding:0,color:"var(--text-2)"}}>
              <li style={{display:"flex",alignItems:"flex-start"}}>
                <span style={{width:6,height:6,borderRadius:"50%",background:"var(--gold)",flexShrink:0,marginRight:10,marginTop:6}} />
                <span style={{fontSize:13,lineHeight:1.7}}>We prioritize narrative structures exhibiting serious world-building research or historical precision.</span>
              </li>
              <li style={{display:"flex",alignItems:"flex-start"}}>
                <span style={{width:6,height:6,borderRadius:"50%",background:"var(--gold)",flexShrink:0,marginRight:10,marginTop:6}} />
                <span style={{fontSize:13,lineHeight:1.7}}>The manuscript must have undergone professional copy-editing before submitting an application.</span>
              </li>
              <li style={{display:"flex",alignItems:"flex-start"}}>
                <span style={{width:6,height:6,borderRadius:"50%",background:"var(--gold)",flexShrink:0,marginRight:10,marginTop:6}} />
                <span style={{fontSize:13,lineHeight:1.7}}>Spotlight sessions are conducted in English on high-definition video feeds. Reliable sound equipment and connections are requisite.</span>
              </li>
            </ul>

          </div>

        </div>

        {/* Right column: Form */}
        <div className="lg:col-span-7">
          <div className="card" style={{padding:"32px 36px"}}>
            
            {submitted ? (
              <div className="text-center py-16 space-y-5">
                <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto" />
                <h3 style={{fontFamily:"var(--font-serif)",fontSize:22,fontWeight:700,color:"var(--text)",margin:"0 0 12px"}}>Manuscript Prospectus Submitted</h3>
                <p style={{fontSize:13,color:"var(--text-2)",lineHeight:1.75,maxWidth:440,margin:"0 auto"}}>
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
                    setUploadedFile(null);
                    setUploadProgress(0);
                  }}
                  className="btn-primary" style={{marginTop:20}}
                >
                  Submit Another Manuscript
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 font-sans">
                
                {errorMessage && (
                  <div style={{display:"flex",alignItems:"center",gap:10,padding:"12px 16px",borderRadius:8,background:"rgba(239,68,68,0.08)",border:"1px solid rgba(239,68,68,0.25)",fontSize:12,color:"#fca5a5"}}>
                    <AlertCircle className="w-5 h-5 shrink-0 text-rose-400" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div style={{borderBottom:"1px solid var(--border)",paddingBottom:12,marginBottom:20}}>
                  <h3 className="eyebrow" style={{fontSize:12,display:"block",marginBottom:4}}>
                    Author Information
                  </h3>
                  <p style={{fontSize:12,color:"var(--text-2)",marginTop:4}}>Please specify your public pen name and primary inbox.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Author Pen Name *</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g., Dr. Evelyn Sterling"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="field"
                    />
                  </div>
                  <div>
                    <label className="label">Author Email Target *</label>
                    <input 
                      type="email"
                      required
                      placeholder="e.g., evelyn@sterlingreads.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="field"
                    />
                  </div>
                </div>

                <div>
                  <label className="label">Public Profiles & Websites</label>
                  <input 
                    type="text"
                    placeholder="e.g., twitter: @sterling_space, website: sterlingreads.com"
                    value={links}
                    onChange={(e) => setLinks(e.target.value)}
                    className="field"
                  />
                </div>

                <div>
                  <label className="label">Short Author Biography</label>
                  <textarea 
                    placeholder="Describe your writing credentials, accolades, and previous novels..."
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    rows={3}
                    className="field"
                  />
                </div>

                <div style={{borderBottom:"1px solid var(--border)",paddingBottom:12,marginTop:28}}>
                  <h3 className="eyebrow" style={{fontSize:12,display:"block",marginBottom:4}}>
                    Manuscript Prospectus
                  </h3>
                  <p style={{fontSize:12,color:"var(--text-2)",marginTop:4}}>Define your core book mechanics and choosing layout palettes.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Book Title *</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g., Beyond The Silent Pages"
                      value={bookTitle}
                      onChange={(e) => setBookTitle(e.target.value)}
                      className="field"
                    />
                  </div>
                  <div>
                    <label className="label">Sub-Genre Classification</label>
                    <input 
                      type="text"
                      placeholder="e.g., Hard Science Fiction / Historical"
                      value={genre}
                      onChange={(e) => setGenre(e.target.value)}
                      className="field"
                    />
                  </div>
                </div>

                {/* Choosing layout color palette and File Upload Side-by-Side Area */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2">
                  
                  {/* Left part: Theme Buttons */}
                  <div className="md:col-span-8 space-y-2">
                    <label className="label" style={{marginBottom:8}}>
                      Select Book Cover Palette Theme
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {gradients.map((g) => (
                        <button
                          key={g.style}
                          type="button"
                          onClick={() => setCoverGrad(g.style)}
                          style={{padding:"8px 12px",borderRadius:8,fontSize:10,fontFamily:"var(--font-mono)",textTransform:"uppercase",letterSpacing:"0.06em",cursor:"pointer",transition:"all 0.18s"}} className={`${
                            coverGrad === g.style
                              ? 'btn-palette-active'
                              : 'btn-palette'
                          }`}
                        >
                          {g.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Right part: File Upload container (Cleanly matching the styles) */}
                  <div className="md:col-span-4 space-y-2">
                    <label className="label" style={{marginBottom:8}}>
                      Attached Material
                    </label>
                    
                    <div
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      onClick={() => document.getElementById('prospectus_file_upload')?.click()}
                      className={`h-[96px] border border-dashed rounded flex flex-col items-center justify-center p-2 text-center cursor-pointer transition-all ${
                        isDragging 
                          ? 'border-amber-500 bg-amber-500/5' 
                          : 'border-[var(--border)] bg-[var(--bg-section)] hover:border-[var(--border)]'
                      }`}
                      id="file-dropzone"
                    >
                      <input 
                        type="file"
                        id="prospectus_file_upload"
                        className="hidden"
                        accept=".pdf,.docx,.doc,.txt,.epub"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            handleFile(e.target.files[0]);
                          }
                        }}
                      />
                      
                      {!uploadedFile ? (
                        <div className="space-y-0.5">
                          <Upload className="w-3.5 h-3.5 text-[var(--text-3)] mx-auto" />
                          <p className="text-[9px] text-[var(--text-2)] font-mono font-bold">File Upload</p>
                          <p className="text-[8px] text-[var(--text-3)] font-mono">PDF, EPUB to 15MB</p>
                        </div>
                      ) : (
                        <div className="w-full space-y-0.5 px-1">
                          <FileText className={`w-3.5 h-3.5 mx-auto ${isUploading ? 'text-[var(--gold)] animate-spin' : 'text-emerald-500'}`} />
                          <p className="text-[9px] text-[var(--text-2)] truncate max-w-[85px] mx-auto leading-none">
                            {uploadedFile.name}
                          </p>
                          <p className="text-[8px] text-[var(--text-3)] leading-none">
                            {isUploading ? `${uploadProgress}%` : formatFileSize(uploadedFile.size)}
                          </p>
                        </div>
                      )}
                    </div>

                    {uploadedFile && !isUploading && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setUploadedFile(null);
                          setUploadProgress(0);
                        }}
                        style={{width:"100%",padding:"5px",fontSize:10,fontFamily:"var(--font-mono)",color:"#f87171",display:"flex",alignItems:"center",justifyContent:"center",gap:5,textTransform:"uppercase",background:"rgba(239,68,68,0.06)",borderRadius:6,border:"1px solid rgba(239,68,68,0.2)",cursor:"pointer"}}
                      >
                        <Trash2 className="w-2.5 h-2.5" />
                        <span>Remove doc</span>
                      </button>
                    )}
                  </div>

                </div>

                <div>
                  <label className="label">Book Summary / Synopsis *</label>
                  <textarea 
                    placeholder="Provide a compelling overview of your book's primary conflict and setting details..."
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    rows={4}
                    required
                    className="field"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Preferred Spotlight Timing</label>
                    <input 
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="field"
                    />
                  </div>
                  <div>
                    <label className="label">Additional Notes</label>
                    <input 
                      type="text"
                      placeholder="e.g. Traditional publisher, current launch dates..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="field"
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={loading || isUploading}
                    className="btn-primary" style={{width:"100%",padding:"14px",fontSize:13,opacity:loading||isUploading?0.5:1}}
                  >
                    <Send className="w-4 h-4" />
                    <span>{loading ? 'Submitting Details...' : 'Apply for Book Spotlight'}</span>
                  </button>
                </div>

              </form>
            )}

          </div>
        </div>

      </div>

    </div>
  );
}

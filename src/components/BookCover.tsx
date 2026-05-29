import React from 'react';

interface BookCoverProps {
  title: string;
  authorName: string;
  genre: string;
  coverGrad: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export default function BookCover({ title, authorName, genre, coverGrad, size = 'md' }: BookCoverProps) {
  let dimensions = "w-40 h-56 text-xs";
  let titleStyle = "text-sm font-bold tracking-tight";
  let authorStyle = "text-[10px] tracking-widest";
  let genreBadgeStyle = "text-[8px] py-0.5 px-1.5";

  if (size === "sm") {
    dimensions = "w-24 h-36 text-[10px]";
    titleStyle = "text-[9px] font-bold tracking-tight line-clamp-2";
    authorStyle = "text-[7px] tracking-wider truncate";
    genreBadgeStyle = "hidden";
  } else if (size === "md") {
    dimensions = "w-44 h-64 text-xs";
    titleStyle = "text-base font-medium font-serif tracking-tight line-clamp-3";
    authorStyle = "text-[10px] tracking-widest font-mono uppercase";
    genreBadgeStyle = "text-[8px] py-0.5 px-2";
  } else if (size === "lg") {
    dimensions = "w-56 h-80 text-sm";
    titleStyle = "text-xl font-semibold font-serif tracking-tight leading-snug line-clamp-4";
    authorStyle = "text-xs tracking-widest font-mono uppercase";
    genreBadgeStyle = "text-[9px] py-1 px-2.5";
  } else if (size === "xl") {
    dimensions = "w-64 h-96 text-base";
    titleStyle = "text-2xl font-bold font-serif tracking-tight leading-snug line-clamp-4";
    authorStyle = "text-sm tracking-widest font-mono uppercase";
    genreBadgeStyle = "text-[10px] py-1 px-3";
  }

  const isCustomImage = coverGrad.startsWith("http") || coverGrad.startsWith("data:");
  
  // Clean cover gradient string
  let gradientClass = coverGrad;
  if (!isCustomImage) {
    if (!coverGrad.includes("from-")) {
      gradientClass = "from-slate-900 via-stone-900 to-black text-amber-200 border-amber-500/25";
    }
  }

  return (
    <div
      className={`relative rounded-r-md overflow-hidden border border-white/10 book-shadow flex flex-col justify-between p-4 cursor-pointer select-none transition-transform duration-300 ${dimensions} ${isCustomImage ? "" : `bg-gradient-to-br ${gradientClass}`}`}
      style={{
        perspective: "1000px",
        ...(isCustomImage
          ? {
              backgroundImage: `url("${coverGrad}")`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
          : {}),
      }}
    >
      {/* 3D shadow style elements */}
      {isCustomImage && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/75 z-0 pointer-events-none" />
      )}
      
      {/* Book Spine Shadow and Emboss effect */}
      <div className="absolute top-0 left-0 h-full w-2.5 bg-black/40 z-20 border-r border-white/10" />
      
      {/* Dynamic Cover Spine Glare / Reflection */}
      <div 
        className="absolute top-0 left-0 h-full w-full z-10 pointer-events-none" 
        style={{
          background: "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.06) 5%, rgba(255,255,255,0.15) 12%, rgba(255,255,255,0) 25%)"
        }}
      />
      
      {/* Gilded Book Page Layers */}
      <div className="absolute top-0.5 right-0.5 h-[calc(100%-4px)] w-0.5 bg-white/5 rounded-r z-20" />
      
      {/* Decorative inner margin border */}
      <div className="absolute inset-2 border border-current opacity-15 rounded z-0 pointer-events-none" />

      {/* Genre Badge */}
      <div className="z-10 flex justify-center">
        <span className={`font-mono uppercase ${genreBadgeStyle} border border-current/20 bg-black/30 rounded-full tracking-widest text-center max-w-[95%] truncate`}>
          {genre.split(" / ")[0] || "Fiction"}
        </span>
      </div>

      {/* Book Title Layout */}
      <div className="z-10 my-auto text-center px-1 flex flex-col items-center justify-center">
        <div className="w-6 h-[1px] bg-current opacity-30 mb-3" />
        <h3 className={`text-current leading-tight text-center font-serif antialiased px-1 ${titleStyle}`}>
          {title}
        </h3>
        <div className="w-6 h-[1px] bg-current opacity-30 mt-3" />
      </div>

      {/* Author Name */}
      <div className="z-10 text-center flex flex-col items-center">
        <span className={`text-current/70 font-sans tracking-tight text-[8px] mb-1 italic ${size === "sm" ? "hidden" : "block"}`}>
          by
        </span>
        <p className={`text-current font-medium text-center truncate w-full ${authorStyle}`}>
          {authorName}
        </p>
      </div>
    </div>
  );
}

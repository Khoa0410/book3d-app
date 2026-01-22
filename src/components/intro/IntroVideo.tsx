"use client";

import { useState, useRef, useEffect } from "react";

interface IntroVideoProps {
  onComplete: () => void;
}

export function IntroVideo({ onComplete }: IntroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isExiting, setIsExiting] = useState(false);

  // Handle video end
  const handleEnded = () => {
    setIsExiting(true);
    // Wait for fade out animation before unmounting
    setTimeout(onComplete, 800);
  };

  return (
    <div
      className={`fixed inset-0 z-[100] bg-black flex items-center justify-center transition-opacity duration-700 ease-out ${
        isExiting ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        // Assuming the file is named intro.mp4 inside your folder
        // Please ensure the file exists at: public/images/video/intro.mp4
        src="/images/Video/Miko.mp4"
        autoPlay
        muted
        playsInline
        onEnded={handleEnded}
        style={{ filter: "contrast(1.05) saturate(1.05)" }} // Optional: Slight boost for "cinematic" look
      />

      {/* Skip Button */}
      <button
        onClick={handleEnded}
        className="absolute bottom-8 right-8 text-white/50 hover:text-white text-xs tracking-[0.2em] uppercase transition-colors border-b border-transparent hover:border-white/50 pb-1"
      >
        Skip Intro
      </button>
    </div>
  );
}

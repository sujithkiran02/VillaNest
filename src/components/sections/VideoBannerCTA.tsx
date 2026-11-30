import React, { useRef, useState } from 'react';
import { Button } from '../ui/Button';
import { Play, Pause } from 'lucide-react';

interface VideoBannerCTAProps {
  onOpenBooking?: () => void;
}

export const VideoBannerCTA: React.FC<VideoBannerCTAProps> = ({ onOpenBooking }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <section className="relative w-full h-[580px] sm:h-[650px] md:h-[720px] overflow-hidden bg-brand-dark flex items-center justify-center">
      {/* Background Drone Aerial Video (From Video Frame 20) */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        poster="https://cdn.prod.website-files.com/6ad9c6b79dd9d97895ef769b%2F6ae050b5e8bbc9ad012dda68_Drone_video_of_luxury_villa_1080p_20261027131558_poster.0000000.jpg"
        className="absolute inset-0 w-full h-full object-cover scale-105"
      >
        <source
          src="https://cdn.prod.website-files.com/6ad9c6b79dd9d97895ef769b%2F6ae068cf0635e82d76b168fd_vecteezy_a-breathtaking-aerial-view-of-gold-coast-australia_60618608_mp4.mp4"
          type="video/mp4"
        />
      </video>

      {/* Cinematic Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-black/55 backdrop-blur-[0.5px]" />

      {/* Center Content Box */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center space-y-6">
        <h2 className="text-4xl sm:text-6xl md:text-7xl font-serif text-white leading-[1.1] tracking-tight drop-shadow-xl">
          Your next home starts with one call
        </h2>

        <p className="text-white/80 text-sm sm:text-lg max-w-xl mx-auto leading-relaxed drop-shadow-md">
          Tell us what you are looking for and a local VillaNest agent will line up private viewings, honest pricing advice and a clear plan within one business day.
        </p>

        <div className="pt-4 flex justify-center">
          <Button size="lg" onClick={onOpenBooking}>
            Book a Viewing
          </Button>
        </div>
      </div>

      {/* Floating Play / Pause Controller (Video Frame 20 bottom right) */}
      <div className="absolute bottom-6 right-6 sm:bottom-8 sm:right-8 z-20">
        <button
          onClick={togglePlay}
          className="w-12 h-12 rounded-full glass-panel flex items-center justify-center text-brand-dark hover:scale-105 transition-transform shadow-float"
          aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
        >
          {isPlaying ? (
            <Pause className="w-5 h-5 fill-current" />
          ) : (
            <Play className="w-5 h-5 fill-current translate-x-0.5" />
          )}
        </button>
      </div>
    </section>
  );
};

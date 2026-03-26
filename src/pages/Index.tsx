import { useEffect, useRef } from "react";
import { HeroSection } from "@/components/hero/HeroSection";
import { PerformanceSection } from "@/components/home/PerformanceSection";
import { useMotionValue, useSpring } from "framer-motion";

const Index = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  
  const progress = useMotionValue(0);
  const smoothProgress = useSpring(progress, { stiffness: 500, damping: 50, mass: 2 });

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.5; // Slow down the video
    }

    const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(v, max));

    const handleWheel = (e: WheelEvent) => {
      progress.set(clamp(progress.get() + e.deltaY * 0.02, 0, 1));
    };

    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => { 
      touchStartY = e.touches[0].clientY; 
    };
    const handleTouchMove = (e: TouchEvent) => {
      const deltaY = touchStartY - e.touches[0].clientY;
      progress.set(clamp(progress.get() + deltaY * 0.015, 0, 1));
      touchStartY = e.touches[0].clientY;
    };

    // Lock native scrolling universally
    document.body.style.overflow = "hidden";

    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, [progress]);

  return (
    <div className="w-full h-screen overflow-hidden relative text-white bg-transparent">
      {/* ── Fixed Video Background ── */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover -z-50 pointer-events-none"
        src="/D_Rotating_Square_with_Rainbow_Rays%20(online-video-cutter.com).mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      {/* ── Fixed Bottom Fader ── */}
      <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-black to-transparent pointer-events-none -z-40" />

      {/* ── Presentation Viewport ── */}
      <div className="absolute inset-0 w-full h-full">
         <HeroSection progress={smoothProgress} />
         <PerformanceSection progress={smoothProgress} />
      </div>
      
    </div>
  );
};

export default Index;

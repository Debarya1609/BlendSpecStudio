import { useEffect, useRef } from "react";
import { HeroSection } from "@/components/hero/HeroSection";
import { PerformanceSection } from "@/components/home/PerformanceSection";
import { useScroll } from "framer-motion";

const Index = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.6; // Slow down the video
    }
  }, []);

  return (
    <div className="flex flex-col w-full text-white bg-transparent">
      {/* ── Fixed Video Background ── */}
      <video
        ref={videoRef}
        className="fixed inset-0 w-full h-full object-cover -z-50 pointer-events-none"
        src="/D_Rotating_Square_with_Rainbow_Rays%20(online-video-cutter.com).mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      {/* ── Fixed Bottom Fader ── */}
      <div className="fixed bottom-0 left-0 w-full h-64 bg-gradient-to-t from-black to-transparent pointer-events-none -z-40" />

      {/* ── Scroll Sequence Container ── */}
      <div ref={containerRef} className="relative w-full h-[120vh]">
         {/* Sticky viewport */}
         <div className="sticky top-0 w-full h-screen overflow-hidden">
            <HeroSection progress={scrollYProgress} />
            <PerformanceSection progress={scrollYProgress} />
         </div>
      </div>
      
    </div>
  );
};

export default Index;

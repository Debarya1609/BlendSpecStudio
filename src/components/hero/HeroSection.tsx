import { ArrowRight } from "lucide-react";
import { ProgressCircle } from "@/components/hero/ProgressCircle";
import { motion, MotionValue, useTransform } from "framer-motion";

export const HeroSection = ({ progress }: { progress: MotionValue<number> }) => {
  const xLeft = useTransform(progress, [0, 1], ["0vw", "-100vw"]);
  const xRight = useTransform(progress, [0, 1], ["0vw", "100vw"]);
  const opacity = useTransform(progress, [0, 1], [1, 0]);
  const pointerEvents = useTransform(progress, (p) => p > 0.1 ? "none" : "auto");

  return (
    <motion.section 
       style={{ opacity, pointerEvents }} 
       className="absolute inset-0 w-full h-full flex flex-col z-20"
    >
      {/* ── Main Content ── */}
      <div className="relative z-10 flex-1 flex flex-col justify-start md:justify-end pt-32 px-6 pb-2 md:pt-0 md:px-10 md:pb-32 lg:pb-40">
        
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-0">
          
          <motion.div style={{ x: xLeft }}>
            {/* Subheading row */}
            <div className="flex items-center gap-2 mb-6">
              <ArrowRight className="text-foreground w-4 h-4 shrink-0" />
              <span className="text-xs font-medium tracking-[0.25em] uppercase text-foreground">
                BlendSpec Studio
              </span>
            </div>

            {/* Heading */}
            <h1
              className="leading-[0.9] -tracking-[0.02em]"
              style={{ letterSpacing: "-0.2em" }}
            >
              <span className="block font-light text-foreground" style={{ fontSize: "clamp(2rem, 6vw, 5rem)" }}>
                Crafting the
              </span>
              <span className="block font-light text-foreground" style={{ fontSize: "clamp(2rem, 6vw, 5rem)" }}>
                future of digital
              </span>
              <span className="block font-display text-foreground" style={{ fontSize: "clamp(2rem, 6vw, 5rem)" }}>
                experiences
              </span>
            </h1>
          </motion.div>

          {/* Stats / Progress Circle */}
          <motion.div style={{ x: xRight }}>
             <ProgressCircle percentage={93} />
          </motion.div>

        </div>
      </div>
    </motion.section>
  );
};

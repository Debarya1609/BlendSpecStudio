import { motion, MotionValue, useTransform } from "framer-motion";

export const PerformanceSection = ({ progress }: { progress: MotionValue<number> }) => {
  const xLeft = useTransform(progress, [0, 1], ["-100vw", "0vw"]);
  const xRight = useTransform(progress, [0, 1], ["100vw", "0vw"]);
  const opacity = useTransform(progress, [0, 1], [0, 1]);
  const pointerEvents = useTransform(progress, (p) => (p >= 0.9) ? "auto" : "none");

  return (
    <motion.section 
       style={{ pointerEvents }}
       className="absolute inset-0 w-full h-full flex flex-col justify-center py-32 lg:py-48 z-10"
    >
       <div className="w-full px-8 md:px-16 lg:px-24 mx-auto flex flex-col flex-1 lg:flex-row items-center justify-between gap-16 lg:gap-32 xl:gap-48 overflow-visible">
          
          {/* Left Text */}
          <motion.div 
            style={{ x: xLeft, opacity }}
            className="flex-1 max-w-2xl space-y-6"
          >
             <h2 className="leading-[0.9] -tracking-[0.02em]" style={{ letterSpacing: "-0.15em" }}>
                <span className="block font-light text-foreground" style={{ fontSize: "clamp(2rem, 5vw, 4.5rem)" }}>
                  We don't just design 
                </span><br></br>
                <span className="block font-display text-foreground mt-2" style={{ fontSize: "clamp(2rem, 5vw, 4.5rem)" }}>
                  we upgrade <br>
                  </br>
                  performance
                </span>
              </h2>
              <p className="text-white/60 text-lg max-w-md leading-relaxed mt-8">
                 Watch your metrics soar. By combining cutting-edge UX/UI principles with highly scalable technical foundations, we ensure every interaction directly contributes to your bottom line.
              </p>
          </motion.div>

          {/* Right Glass Cluster */}
          <motion.div 
             style={{ x: xRight, opacity }}
             className="flex-1 relative w-full aspect-square max-w-[600px] mt-12 lg:mt-0"
          >
             {/* Center Large Slider Placeholder */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[65%] h-[65%] glass-dark rounded-2xl border border-white/10 shadow-[0_0_80px_rgba(255,255,255,0.05)] backdrop-blur-2xl flex items-center justify-center z-20 transition-transform hover:scale-105 duration-500">
                 <span className="text-white/40 font-medium tracking-widest uppercase text-sm">Before / After</span>
             </div>

             {/* Top Left Small Placeholder */}
             <motion.div 
                className="absolute top-[5%] left-[10%] w-[30%] h-[30%] glass rounded-2xl border border-white/20 backdrop-blur-lg flex items-center justify-center z-10"
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
             >
                <span className="text-white/50 text-xs tracking-widest uppercase">UX Flow</span>
             </motion.div>

             {/* Bottom Left Small Placeholder (Graph) */}
             <motion.div 
                className="absolute bottom-[15%] left-[5%] w-[25%] h-[25%] glass rounded-2xl border border-white/20 backdrop-blur-lg flex flex-col gap-2 items-center justify-center z-30"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
             >
                <div className="w-8 h-8 flex items-end gap-1">
                   <div className="w-2 bg-purple-500 rounded-t-sm h-1/3"></div>
                   <div className="w-2 bg-cyan-400 rounded-t-sm h-2/3"></div>
                   <div className="w-2 bg-white rounded-t-sm h-full"></div>
                </div>
             </motion.div>

             {/* Bottom Right Small Placeholder (Scalability) */}
             <motion.div 
                className="absolute bottom-[5%] right-[5%] w-[35%] h-[35%] glass rounded-2xl border border-white/20 backdrop-blur-lg flex items-center justify-center z-10"
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
             >
                <span className="text-white/50 text-xs tracking-widest uppercase">Scalability</span>
             </motion.div>
          </motion.div>
       </div>
    </motion.section>
  );
};

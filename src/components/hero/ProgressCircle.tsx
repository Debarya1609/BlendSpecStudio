import { useEffect, useState } from "react";

const RADIUS = 54;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export const ProgressCircle = ({ percentage = 93 }: { percentage?: number }) => {
  const [progress, setProgress] = useState(0);
  const [displayedPercent, setDisplayedPercent] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setProgress(percentage);
      
      // Animate the number counting up
      const startTimestamp = performance.now();
      const duration = 1000;
      
      const step = (timestamp: number) => {
        const p = Math.min((timestamp - startTimestamp) / duration, 1);
        // Add ease-out to the counter to match the SVG circle easing roughly
        const easeOut = 1 - Math.pow(1 - p, 3);
        setDisplayedPercent(Math.floor(easeOut * percentage));
        if (p < 1) {
          requestAnimationFrame(step);
        }
      };
      requestAnimationFrame(step);

    }, 500);
    return () => clearTimeout(timer);
  }, [percentage]);

  const offset = CIRCUMFERENCE - (progress / 100) * CIRCUMFERENCE;

  return (
    <div className="flex flex-col gap-5 lg:max-w-xs lg:pb-4 mt-8 md:mt-0">
      {/* SVG Circle */}
      <div className="flex items-center gap-6">
        <div className="relative shrink-0">
          <svg width="120" height="120" viewBox="0 0 120 120">
            {/* Background circle */}
            <circle
              cx="60"
              cy="60"
              r={RADIUS}
              fill="none"
              stroke="hsl(var(--foreground) / 0.15)"
              strokeWidth="3"
            />
            {/* Progress circle */}
            <circle
              cx="60"
              cy="60"
              r={RADIUS}
              fill="none"
              stroke="hsl(var(--foreground))"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={offset}
              transform="rotate(-90 60 60)"
              className="transition-all duration-1000"
              style={{ transitionTimingFunction: "cubic-bezier(0.25, 1, 0.5, 1)" }}
            />
            {/* Center text */}
            <text
              x="60"
              y="60"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="hsl(var(--foreground))"
              fontSize="18"
              fontWeight="500"
              fontFamily="Geist, Inter, sans-serif"
            >
              {displayedPercent}%
            </text>
          </svg>
        </div>
      </div>

      {/* Description */}
      <p className="text-foreground/70 text-sm leading-relaxed">
        Delivering high-performance, scalable web solutions that drive measurable business outcomes and lasting impact.
      </p>
    </div>
  );
};

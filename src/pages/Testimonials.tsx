import React from "react";

const testimonials = [
  { name: "Sarah Jenkins", role: "CEO at TechFlow", text: "BlendSpec Studio completely transformed our online presence. The 3D elements and smooth animations give us a competitive edge we didn't know we needed." },
  { name: "Marcus Thorne", role: "Founder of Nova", text: "Working with them was a breeze. They understood our vision for a dark, premium aesthetic and executed it flawlessly." },
  { name: "Elena Rodriguez", role: "Marketing Director", text: "Our conversion rates doubled after the redesign. The glassmorphism effects are stunning and the site runs incredibly fast." },
];

const Testimonials = () => {
  return (
    <div className="pt-32 pb-16 px-6 sm:px-12 max-w-7xl mx-auto min-h-screen relative">
      <div className="text-center mb-16 relative z-10">
        <h1 className="text-5xl md:text-7xl font-display mb-6">
          Client <span className="iridescent-text">Feedback</span>
        </h1>
        <p className="text-xl text-white/60 max-w-2xl mx-auto">
          Don't just take our word for it. Here is what our partners have to say about the experiences we build.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 relative z-10">
        {testimonials.map((test, idx) => (
          <div key={idx} className="glass-dark p-8 rounded-3xl relative overflow-hidden animate-float" style={{ animationDelay: `${idx * 0.3}s` }}>
            <div className="text-4xl text-cyan-400 mb-4 font-serif">"</div>
            <p className="text-white/80 leading-relaxed mb-6">{test.text}</p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-cyan-400 to-purple-500 p-[2px]">
                <div className="w-full h-full bg-black rounded-full"></div>
              </div>
              <div>
                <h4 className="font-bold text-lg">{test.name}</h4>
                <p className="text-xs text-white/50 uppercase tracking-wider">{test.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;

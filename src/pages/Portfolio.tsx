import React from "react";

const projects = [
  { title: "E-Commerce Reimagined", category: "Web Development", color: "from-cyan-400 to-blue-500" },
  { title: "Finance Dashboard", category: "UI/UX Design", color: "from-purple-400 to-pink-500" },
  { title: "AI Startup Landing", category: "Brand Identity", color: "from-orange-400 to-red-500" },
  { title: "Healthcare Portal", category: "Full-Stack Application", color: "from-emerald-400 to-teal-500" },
];

const Portfolio = () => {
  return (
    <div className="pt-32 pb-16 px-6 sm:px-12 max-w-7xl mx-auto min-h-screen relative">
      <div className="text-center mb-16 relative z-10">
        <h1 className="text-5xl md:text-7xl font-display mb-6">
          Our <span className="iridescent-text">Masterpieces</span>
        </h1>
        <p className="text-xl text-white/60 max-w-2xl mx-auto">
          A showcase of our finest digital creations, built with precision and passion.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 relative z-10">
        {projects.map((proj, idx) => (
          <div key={idx} className="glass p-2 rounded-3xl animate-float cursor-pointer hover:scale-[1.02] transition-transform duration-300" style={{ animationDelay: `${idx * 0.5}s` }}>
            <div className="bg-black/60 rounded-[1.25rem] w-full h-72 relative overflow-hidden group">
              <div className={`absolute inset-0 bg-gradient-to-br ${proj.color} opacity-20 group-hover:opacity-60 transition-opacity duration-700`}></div>
              {/* Fake 3D glass reflections */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-white/20 blur-3xl rounded-full pointer-events-none"></div>
              
              <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
                <p className="text-xs font-bold tracking-widest uppercase text-white/50 mb-2">{proj.category}</p>
                <h3 className="text-2xl font-bold">{proj.title}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;

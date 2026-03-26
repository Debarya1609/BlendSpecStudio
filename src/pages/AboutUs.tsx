import React from "react";

const AboutUs = () => {
  return (
    <div className="pt-32 pb-16 px-6 sm:px-12 max-w-7xl mx-auto min-h-screen relative">
      <div className="light-ray opacity-50"></div>
      
      <div className="text-center mb-16 relative z-10">
        <h1 className="text-5xl md:text-7xl font-display mb-6">
          <span className="iridescent-text">Innovating</span> the Future
        </h1>
        <p className="text-xl text-white/60 max-w-2xl mx-auto">
          We blend spectacular design with high-performance engineering to craft digital experiences that transform businesses.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 relative z-10">
        <div className="glass-dark p-10 rounded-3xl relative overflow-hidden group animate-float" style={{ animationDelay: '0s' }}>
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <h3 className="text-3xl font-bold mb-4">Our Mission</h3>
          <p className="text-white/70 leading-relaxed">
            To provide businesses with scalable, high-quality digital solutions that not only look stunning but drive measurable growth and engagement. We believe in the power of code and creativity combined.
          </p>
        </div>

        <div className="glass-dark p-10 rounded-3xl relative overflow-hidden group animate-float" style={{ animationDelay: '1s' }}>
          <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <h3 className="text-3xl font-bold mb-4">Our Vision</h3>
          <p className="text-white/70 leading-relaxed">
            Becoming the industry standard for immersive web experiences. We integrate the latest technologies—from 3D interactions to AI-driven interfaces—ensuring our clients are always ahead of the curve.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;

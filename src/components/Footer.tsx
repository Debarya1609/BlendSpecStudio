import React from "react";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-black/50 backdrop-blur-md pt-16 pb-8 px-6 text-white text-sm relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500 mb-2">BlendSpec Studio</h3>
          <p className="text-white/50">Crafting Digital Experiences That Transform Businesses</p>
        </div>
        <div className="flex gap-6">
          <Link to="/" className="text-white/60 hover:text-white transition-colors">Home</Link>
          <Link to="/about" className="text-white/60 hover:text-white transition-colors">About Us</Link>
          <Link to="/portfolio" className="text-white/60 hover:text-white transition-colors">Portfolio</Link>
          <Link to="/contact" className="text-white/60 hover:text-white transition-colors">Contact</Link>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 flex flex-col md:flex-row justify-between items-center text-white/40">
        <p>© {new Date().getFullYear()} BlendSpec Studio. All rights reserved.</p>
      </div>
    </footer>
  );
};

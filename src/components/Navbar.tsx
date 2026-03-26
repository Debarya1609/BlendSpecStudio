import React, { useState } from "react";
import { Link } from "react-router-dom";
import { MenuOverlay } from "@/components/hero/MenuOverlay";

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <MenuOverlay isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 py-5 bg-gradient-to-b from-black/50 to-transparent backdrop-blur-[2px]">
        {/* Menu button */}
        <button
          onClick={() => setMenuOpen(true)}
          className="flex items-center gap-3 px-4 py-2 rounded-full border border-white/30 text-white uppercase tracking-widest text-xs font-medium bg-black/20 backdrop-blur-md hover:bg-white/10 transition-colors"
        >
          <span className="flex flex-col gap-[4px]">
            <span className="block w-7 h-[2px] bg-white" />
            <span className="block w-7 h-[2px] bg-white" />
          </span>
          <span>Menu</span>
        </button>

        {/* Center Logo */}
        <Link to="/" className="absolute left-1/2 -translate-x-1/2 text-2xl font-bold tracking-wider text-white">
          BlendSpec
        </Link>

        {/* Right nav links (desktop only) */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/about"
            className="px-4 py-2 rounded-full border border-white/30 text-white text-xs font-medium uppercase tracking-widest hover:bg-white/10 transition-colors bg-black/20 backdrop-blur-md"
          >
            About Us
          </Link>
          <Link
            to="/portfolio"
            className="px-4 py-2 rounded-full border border-white/30 text-white text-xs font-medium uppercase tracking-widest hover:bg-white/10 transition-colors bg-black/20 backdrop-blur-md"
          >
            Portfolio
          </Link>
          <Link
            to="/contact"
            className="px-5 py-2 rounded-full text-xs font-medium uppercase tracking-widest text-black transition-opacity hover:opacity-90"
            style={{
              background: "linear-gradient(to right, hsl(180, 100%, 70%), hsl(300, 100%, 70%))",
            }}
          >
            Get Started
          </Link>
        </div>
      </nav>
    </>
  );
};

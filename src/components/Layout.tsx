import React from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-cyan-500/30 flex flex-col relative">
      <Navbar />
      <main className="flex-1 w-full z-0">
        {children}
      </main>
      {/* <Footer /> */}
    </div>
  );
};

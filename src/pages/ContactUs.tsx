import React from "react";

const ContactUs = () => {
  return (
    <div className="pt-32 pb-16 px-6 sm:px-12 max-w-7xl mx-auto min-h-screen relative">
      <div className="light-ray opacity-30"></div>
      
      <div className="text-center mb-16 relative z-10">
        <h1 className="text-5xl md:text-7xl font-display mb-6">
          Let's <span className="iridescent-text">Talk</span>
        </h1>
        <p className="text-xl text-white/60 max-w-2xl mx-auto">
          Ready to elevate your digital presence? Reach out to us and let's build something extraordinary together.
        </p>
      </div>

      <div className="max-w-2xl mx-auto relative z-10">
        <form className="glass-dark p-8 md:p-12 rounded-[2rem] flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm text-white/60 font-medium ml-1">Name</label>
              <input type="text" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-400/50 transition-colors" placeholder="John Doe" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm text-white/60 font-medium ml-1">Email</label>
              <input type="email" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-400/50 transition-colors" placeholder="john@example.com" />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm text-white/60 font-medium ml-1">Message</label>
            <textarea rows={5} className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-400/50 transition-colors resize-none" placeholder="Tell us about your project..."></textarea>
          </div>
          <button className="mt-4 px-8 py-4 rounded-xl text-black font-bold text-lg tracking-wide uppercase transition-transform hover:scale-[1.02] active:scale-[0.98]" style={{ background: "linear-gradient(to right, hsl(180, 100%, 70%), hsl(300, 100%, 70%))" }}>
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactUs;

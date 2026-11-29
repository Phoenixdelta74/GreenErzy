import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, Sparkles } from "lucide-react";

export default function FinalCta() {
  return (
    <section className="py-28 bg-[#05080A] relative overflow-hidden circuit-grid">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono tracking-wider uppercase">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          <span>The Future Is Circular. Let’s Build It Together.</span>
        </div>

        <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight">
          Every connection <br />
          starts <span className="text-gradient-emerald italic">something.</span>
        </h2>

        <p className="text-base sm:text-lg text-slate-300 font-light max-w-2xl mx-auto leading-relaxed">
          Whether you are an electronics manufacturer, enterprise IT leader, repair specialist, investor, or researcher—your link in the circular economy starts here.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <Link
            href="/join"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-emerald-300 text-slate-950 font-bold text-sm tracking-wide transition-all shadow-xl shadow-emerald-500/25 flex items-center justify-center gap-2 group"
          >
            <span>Let’s start a conversation</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
          <Link
            href="/contact"
            className="w-full sm:w-auto px-7 py-4 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-slate-700 hover:border-emerald-500/40 text-slate-200 font-medium text-sm transition-all flex items-center justify-center gap-2"
          >
            <Mail className="w-4 h-4 text-slate-400" />
            <span>Direct Institutional Contact</span>
          </Link>
        </div>

        <p className="pt-4 text-xs font-mono text-slate-400">
          Guwahati, Assam &bull; Building for India &bull; Designed for Global Scale
        </p>
      </div>
    </section>
  );
}

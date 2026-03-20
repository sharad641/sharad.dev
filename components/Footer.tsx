import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin, Terminal, Lock, ArrowRight, Mail, MessageCircle } from 'lucide-react';
import { useAuth } from './AuthContext';

const Footer: React.FC = () => {
  const { user, signInWithGoogle } = useAuth();
  return (
    <footer className="bg-black border-t border-white/5 relative overflow-hidden">

      {/* Pre-Footer CTA */}
      <div className="py-24 border-b border-white/5 relative">
        <div className="absolute inset-0 bg-indigo-500/5 blur-[100px] rounded-full pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6 tracking-tight">
            Ready to build something <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
              extraordinary?
            </span>
          </h2>
          <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">
            I'm currently available for new projects. Let's discuss how we can engineer your vision into reality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://wa.me/6364060716"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-modern px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-zinc-200 transition-all hover:scale-105 flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.3)]"
            >
              Start a Project <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="mailto:sharadpatil02003@gmail.com"
              className="px-8 py-4 bg-zinc-900 text-white font-medium rounded-full border border-zinc-800 hover:bg-zinc-800 transition-all flex items-center gap-2 hover:border-zinc-700"
            >
              <Mail className="w-5 h-5" /> sharadpatil02003@gmail.com
            </a>
            <a
              href="https://wa.me/6364060716"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-zinc-900 text-white font-medium rounded-full border border-zinc-800 hover:bg-green-900/30 transition-all flex items-center gap-2 hover:border-green-500/50"
            >
              <MessageCircle className="w-5 h-5 text-green-400" /> WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">

        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-white/5 border border-white/5">
            <Terminal className="h-5 w-5 text-indigo-400" />
          </div>
          <span className="font-heading font-bold text-lg text-slate-200">
            Sharad<span className="text-indigo-500">.dev</span>
          </span>
        </div>

        <div className="text-slate-500 text-sm flex items-center gap-2">
          &copy; {new Date().getFullYear()} Sharad Patil. <span className="opacity-50">|</span> <span className="text-zinc-600 flex items-center gap-1"><Terminal className="w-3 h-3" /> Neural Architecture v2.0</span>
        </div>

        <div className="flex gap-6 items-center">
          <Link to="/admin" className="text-zinc-800 hover:text-indigo-500 transition-all hover:scale-110 flex items-center justify-center p-2 rounded-full hover:bg-white/5" aria-label="Admin Access">
            <Lock className="h-4 w-4" />
          </Link>
          <a href="#" className="text-slate-500 hover:text-white transition-all hover:scale-110 p-2 hover:bg-white/5 rounded-full"><Github className="h-5 w-5" /></a>
          <a href="#" className="text-slate-500 hover:text-[#1DA1F2] transition-all hover:scale-110 p-2 hover:bg-white/5 rounded-full"><Twitter className="h-5 w-5" /></a>
          <a href="#" className="text-slate-500 hover:text-[#0A66C2] transition-all hover:scale-110 p-2 hover:bg-white/5 rounded-full"><Linkedin className="h-5 w-5" /></a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
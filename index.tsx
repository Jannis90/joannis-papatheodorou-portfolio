import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  Code2, Music, Video, Gamepad2, Mic2, 
  ExternalLink, ArrowRight, Github, Mail, 
  MapPin, Heart, Sparkles, Zap, Scissors, 
  Brush, Play, Pause, ChevronDown, Clock,
  Cpu, Layers, Smartphone
} from 'lucide-react';

// --- COMPONENTS ---

// 1. Navigation
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Software', href: '#software' },
    { name: 'Musik', href: '#music' },
    { name: 'Content', href: '#content' },
    { name: 'Kontakt', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-background/80 backdrop-blur-md border-b border-white/5 py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2 group">
          <div className="relative">
            <div className="absolute inset-0 bg-primary-500 blur-lg opacity-50 group-hover:opacity-100 transition-opacity"></div>
            <Code2 size={28} className="relative text-white z-10" />
          </div>
          <span className="font-display font-bold text-xl text-white tracking-tight">
            JP<span className="text-primary-400">.Dev</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <a key={link.name} href={link.href} className="text-sm font-semibold text-slate-400 hover:text-white hover:scale-105 transition-all">
              {link.name}
            </a>
          ))}
          <a href="#contact" className="px-5 py-2.5 bg-gradient-to-r from-primary-600 to-accent-purple text-white text-sm font-bold rounded-full hover:shadow-[0_0_20px_rgba(99,102,241,0.4)] transition-all transform hover:-translate-y-0.5">
            Let's Talk
          </a>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setMobileMenu(!mobileMenu)} className="md:hidden text-white">
          <div className="space-y-1.5">
            <span className={`block w-6 h-0.5 bg-current transition-all ${mobileMenu ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-current transition-all ${mobileMenu ? 'opacity-0' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-current transition-all ${mobileMenu ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-surface border-b border-white/10 shadow-2xl overflow-hidden transition-all duration-300 ${mobileMenu ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="flex flex-col p-6 gap-4">
          {navLinks.map(link => (
            <a key={link.name} href={link.href} onClick={() => setMobileMenu(false)} className="text-lg font-medium text-slate-300 hover:text-white">
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

// 2. Hero Section
const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden min-h-[90vh] flex items-center">
      {/* Dark Glowing Background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-20%] left-[20%] w-[600px] h-[600px] bg-primary-600/20 rounded-full blur-[120px] animate-pulse-slow"></div>
        <div className="absolute bottom-[-10%] right-[10%] w-[500px] h-[500px] bg-accent-purple/20 rounded-full blur-[100px] animate-float"></div>
        <div className="absolute top-[40%] left-[-10%] w-[300px] h-[300px] bg-accent-cyan/10 rounded-full blur-[80px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel mb-8 animate-fade-in-up border border-primary-500/30">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
            </span>
            <span className="text-xs font-bold text-primary-200 uppercase tracking-widest">Open for Work</span>
          </div>

          <h1 className="font-display font-extrabold text-5xl md:text-7xl lg:text-8xl text-white mb-6 leading-tight tracking-tight animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Creative <br className="md:hidden" />
            <span className="text-gradient">Developer</span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 mb-10 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Ich entwickle moderne Web-Apps, komponiere atmosphärische Soundscapes und erstelle digitalen Content. 
            Hier verschmelzen Logik und Kreativität.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <a href="#software" className="group relative px-8 py-4 bg-white text-background rounded-xl font-bold hover:scale-105 transition-all w-full sm:w-auto overflow-hidden">
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-indigo-400 to-cyan-400 opacity-0 group-hover:opacity-20 transition-opacity"></div>
              <span className="relative flex items-center justify-center gap-2">
                Software erkunden <ArrowRight size={18} />
              </span>
            </a>
            <a href="#music" className="px-8 py-4 glass-panel text-white border border-white/10 rounded-xl font-bold hover:bg-white/10 transition-all w-full sm:w-auto flex items-center justify-center gap-2">
              <Music size={18} className="text-accent-pink" /> Musik hören
            </a>
          </div>

          {/* Tech Stack Hints */}
          <div className="mt-16 flex gap-6 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
             <Cpu size={24} className="text-white" />
             <Code2 size={24} className="text-white" />
             <Layers size={24} className="text-white" />
             <Smartphone size={24} className="text-white" />
          </div>
        </div>
      </div>
    </section>
  );
};

// 3. Software Section (Focus)
const BpmTapper = () => {
  const [bpm, setBpm] = useState<number | string>('--');
  const [isActive, setIsActive] = useState(false);
  const taps = useRef<number[]>([]);

  const handleTap = () => {
    setIsActive(true);
    const now = Date.now();
    let newTaps = [...taps.current, now];
    if (taps.current.length > 0 && now - taps.current[taps.current.length - 1] > 2000) {
      newTaps = [now]; 
      setIsActive(false);
    }
    if (newTaps.length > 5) newTaps.shift(); 
    taps.current = newTaps;

    if (newTaps.length > 1) {
      const intervals = [];
      for (let i = 1; i < newTaps.length; i++) intervals.push(newTaps[i] - newTaps[i - 1]);
      const avg = intervals.reduce((a, b) => a + b, 0) / intervals.length;
      setBpm(Math.round(60000 / avg));
    }
    
    // Reset active animation shortly
    setTimeout(() => setIsActive(false), 100);
  };

  return (
    <div className="glass-panel rounded-3xl p-6 border border-white/10 hover:border-accent-cyan/50 transition-colors group relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-accent-cyan/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="flex items-center justify-between mb-6 relative z-10">
        <div className="flex items-center gap-2 text-accent-cyan font-bold uppercase tracking-wider text-xs">
          <Clock size={14} /> Mini-Tool
        </div>
        <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-accent-cyan shadow-[0_0_10px_#06b6d4]' : 'bg-slate-700'} transition-all duration-75`}></div>
      </div>
      
      <div className="text-center py-2">
        <div className="text-5xl font-mono font-black text-white mb-2 tracking-tighter">{bpm}</div>
        <div className="text-xs text-slate-500 mb-6 uppercase tracking-widest">Beats Per Minute</div>
        
        <button 
          onMouseDown={handleTap}
          className="w-full py-4 bg-slate-800 hover:bg-accent-cyan hover:text-black text-white rounded-xl font-bold transition-all active:scale-95 border border-white/5"
        >
          TAP TEMPO
        </button>
      </div>
    </div>
  );
};

const SoftwareSection = () => {
  return (
    <section id="software" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <span className="text-primary-400 font-bold uppercase tracking-widest text-sm mb-2 block">Development</span>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-4">Software Lab</h2>
            <p className="text-slate-400 max-w-xl text-lg leading-relaxed">
              Browser-basierte Tools, die keine Installation benötigen. Fokus auf Performance, Privatsphäre und Kreativität.
            </p>
          </div>
          <div className="hidden md:block">
            <Github className="text-slate-600 w-12 h-12 hover:text-white transition-colors cursor-pointer" />
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main App 1: Zauberpinsel */}
          <div className="lg:col-span-2 glass-panel rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden group border border-white/10 hover:border-accent-purple/50 transition-all duration-500">
            {/* Background Gradient Mesh */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-primary-600/20 to-accent-purple/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:opacity-100 transition-opacity duration-500 opacity-60"></div>
            
            <div className="flex flex-col h-full relative z-10">
              <div className="flex justify-between items-start mb-8">
                 <div className="p-4 bg-slate-950/50 rounded-2xl border border-white/10 shadow-xl backdrop-blur-md">
                    <Brush size={32} className="text-accent-purple" />
                 </div>
                 <span className="px-4 py-1.5 bg-accent-purple/10 text-accent-purple text-xs font-bold rounded-full border border-accent-purple/20">WEB APP</span>
              </div>
              
              <div className="mb-auto">
                <h3 className="text-4xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-accent-purple transition-all">Zauberpinsel</h3>
                <p className="text-slate-400 text-lg mb-8 leading-relaxed max-w-lg">
                  Ein mächtiges Zeichentool direkt im Browser. Layering, Touch-Support und lokale Speicherung. Perfekt für schnelle Skizzen und digitale Kunst.
                </p>
              </div>

              <div className="flex flex-wrap gap-4 mt-8">
                <a 
                  href="tools/zauberpinsel/zauberpinsel.html" 
                  className="px-8 py-4 bg-white text-black rounded-xl font-bold hover:bg-accent-purple hover:text-white transition-all shadow-lg hover:shadow-accent-purple/25 flex items-center gap-2"
                >
                  App starten <ExternalLink size={18} />
                </a>
                <div className="px-6 py-4 rounded-xl border border-white/10 text-slate-400 text-sm font-mono flex items-center gap-2 bg-black/20">
                   <Sparkles size={16} /> React & Canvas
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Column */}
          <div className="flex flex-col gap-6">
            {/* App 2: PAP Cutter */}
            <div className="flex-1 glass-panel rounded-[2.5rem] p-8 border border-white/10 hover:border-orange-500/50 transition-all group relative overflow-hidden">
              <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="flex justify-between items-start mb-6 relative z-10">
                <div className="p-3 bg-slate-950/50 rounded-2xl border border-white/10 text-orange-500">
                  <Scissors size={24} />
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-2 relative z-10">PAP Cutter</h3>
              <p className="text-slate-400 mb-8 text-sm relative z-10">
                Lokal, schnell, sicher. Schneide Videos und Audio direkt im Browser ohne Upload.
              </p>
              
              <a 
                href="tools/papcutter/papcutter.html" 
                className="w-full inline-flex items-center justify-between px-6 py-4 bg-slate-800 hover:bg-orange-500 hover:text-black text-white rounded-xl font-bold transition-all group-hover:shadow-[0_0_20px_rgba(249,115,22,0.3)] relative z-10"
              >
                Editor öffnen <ArrowRight size={18} />
              </a>
            </div>

            {/* Mini Tool: BPM */}
            <BpmTapper />
          </div>
        </div>
      </div>
    </section>
  );
};

// 4. Music Section
const MusicSection = () => {
  return (
    <section id="music" className="py-32 bg-slate-950 relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-background to-background"></div>
      <div className="absolute right-0 top-1/4 w-1/2 h-1/2 bg-accent-pink/5 rounded-full blur-[120px]"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-16">
          
          <div className="md:w-1/2">
            <div className="flex items-center gap-3 mb-4">
               <span className="h-px w-8 bg-accent-pink"></span>
               <span className="text-accent-pink font-bold uppercase tracking-widest text-sm">Audio Production</span>
            </div>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-6">Soundscapes <br />& Beats</h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Meine Musik ist eine Reise durch Genres. Von cineastischen Soundtracks bis zu treibenden elektronischen Beats. 
              Veröffentlicht unter "Crossworksmedia".
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="https://soundcloud.com/joeoverkill" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 p-4 bg-surface border border-white/5 rounded-2xl hover:border-orange-500/50 hover:bg-slate-900 transition-all">
                <div className="bg-orange-500 text-white p-3 rounded-xl shadow-lg shadow-orange-500/20 group-hover:scale-110 transition-transform">
                  <Music size={24} />
                </div>
                <div>
                    <span className="block font-bold text-white group-hover:text-orange-400 transition-colors">SoundCloud</span>
                    <span className="text-xs text-slate-500 uppercase tracking-wider">Latest Tracks</span>
                </div>
              </a>
              <a href="https://www.youtube.com/@Crossworksmedia" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 p-4 bg-surface border border-white/5 rounded-2xl hover:border-red-500/50 hover:bg-slate-900 transition-all">
                <div className="bg-red-600 text-white p-3 rounded-xl shadow-lg shadow-red-600/20 group-hover:scale-110 transition-transform">
                  <Mic2 size={24} />
                </div>
                <div>
                    <span className="block font-bold text-white group-hover:text-red-400 transition-colors">YouTube</span>
                    <span className="text-xs text-slate-500 uppercase tracking-wider">Music Videos</span>
                </div>
              </a>
            </div>
          </div>

          <div className="md:w-1/2 w-full relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-orange-500 to-pink-600 rounded-[2.5rem] blur-lg opacity-20 animate-pulse-slow"></div>
            <div className="glass-panel rounded-[2rem] p-2 border border-white/10 relative">
              <div className="rounded-[1.5rem] overflow-hidden bg-black aspect-video relative shadow-2xl">
                 <iframe 
                    width="100%" 
                    height="100%" 
                    scrolling="no" 
                    frameBorder="no" 
                    allow="autoplay" 
                    src="https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/joeoverkill&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true">
                </iframe>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

// 5. Content/Video Section
const ContentSection = () => {
  const channels = [
    {
      title: "Papfilm",
      icon: <Video className="w-6 h-6 text-white" />,
      desc: "Cinematography & Edits",
      link: "https://vimeo.com/papfilm",
      color: "from-blue-500 to-cyan-500",
      border: "hover:border-cyan-400/50"
    },
    {
      title: "MrJoeoverkill",
      icon: <Zap className="w-6 h-6 text-white" />,
      desc: "Creative Content & Fun",
      link: "https://www.youtube.com/@MrJoeoverkill",
      color: "from-red-500 to-orange-500",
      border: "hover:border-red-400/50"
    },
    {
      title: "Gaming",
      icon: <Gamepad2 className="w-6 h-6 text-white" />,
      desc: "Walkthroughs & Let's Plays",
      link: "https://www.youtube.com/@germanwalkthroughchannel6648",
      color: "from-green-500 to-emerald-600",
      border: "hover:border-green-400/50"
    }
  ];

  return (
    <section id="content" className="py-32 bg-background relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">Video & Content</h2>
            <p className="text-slate-500">Weitere Kanäle und kreative Outlets</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {channels.map((ch, idx) => (
            <a key={idx} href={ch.link} target="_blank" rel="noopener noreferrer" className={`group p-1 rounded-[2rem] bg-gradient-to-br ${ch.color} bg-opacity-10 hover:-translate-y-2 transition-all duration-300`}>
              <div className="bg-surface h-full w-full rounded-[1.8rem] p-8 flex flex-col items-center text-center relative overflow-hidden">
                  <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${ch.color}`}></div>
                  
                  <div className={`w-16 h-16 bg-gradient-to-br ${ch.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                    {ch.icon}
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-2">{ch.title}</h3>
                  <p className="text-slate-400 text-sm mb-6">{ch.desc}</p>
                  
                  <div className="mt-auto px-4 py-2 rounded-full border border-white/10 text-xs font-bold text-slate-300 group-hover:bg-white group-hover:text-black transition-colors">
                    Kanal besuchen
                  </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

// 6. Footer
const Footer = () => {
  return (
    <footer id="contact" className="bg-surface pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
      {/* Glow effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-primary-500 to-transparent opacity-50"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10 mb-16">
          <div className="text-center md:text-left">
            <h3 className="text-3xl font-display font-bold text-white mb-2">Interesse geweckt?</h3>
            <p className="text-slate-400">Ich bin immer offen für spannende Tech- & Audio-Projekte.</p>
          </div>
          <a href="mailto:Jannis.pap@web.de" className="px-8 py-4 bg-white text-black hover:bg-primary-400 hover:text-white rounded-2xl font-bold flex items-center gap-3 transition-all shadow-xl hover:shadow-primary-500/30">
            <Mail size={20} /> Jannis.pap@web.de
          </a>
        </div>

        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            Based in Germany
          </div>
          <div className="flex items-center gap-1">
            &copy; {new Date().getFullYear()} JP.Dev <span className="mx-2">|</span> Made with <Heart size={12} className="text-red-500 fill-current" /> & React
          </div>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">Impressum</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">Datenschutz</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main App Structure
const App = () => {
  return (
    <>
      <Navbar />
      <main className="bg-background selection:bg-primary-500 selection:text-white">
        <Hero />
        <SoftwareSection />
        <MusicSection />
        <ContentSection />
      </main>
      <Footer />
    </>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
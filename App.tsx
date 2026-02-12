
import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  Lock, 
  Cloud, 
  ChevronRight, 
  Eye, 
  EyeOff, 
  Check,
  TrendingUp,
  Layers,
  Sparkles,
  BarChart3,
  Cpu,
  Globe
} from 'lucide-react';

const ARC_COLORS = {
  green: '#92C655',
  orange: '#F16F4F',
  blue: '#5C8BCF'
};

const Logo = ({ className = "" }: { className?: string }) => (
  <div className={`flex flex-col items-center gap-2 group cursor-pointer ${className}`}>
    <div className="relative w-28 h-20 mb-1">
      {/* Dynamic 3D Stack Simulation */}
      <div className="absolute top-0 left-0 w-14 h-18 bg-[#92C655] rounded-lg shadow-sm transform -rotate-12 transition-all duration-500 group-hover:-rotate-18 group-hover:-translate-x-2 group-hover:-translate-y-1"></div>
      <div className="absolute top-0 left-5 w-14 h-18 bg-[#F16F4F] rounded-lg shadow-md transform -rotate-3 transition-all duration-500 group-hover:rotate-0 group-hover:-translate-y-2"></div>
      <div className="absolute top-0 left-10 w-14 h-18 bg-[#5C8BCF] rounded-lg shadow-xl transform rotate-12 transition-all duration-500 group-hover:rotate-18 group-hover:translate-x-2 group-hover:-translate-y-1 flex items-center justify-center">
        <div className="w-8 h-8 rounded bg-white/10 backdrop-blur-sm flex items-center justify-center">
          <BarChart3 className="text-white w-5 h-5" />
        </div>
      </div>
    </div>
    <div className="flex flex-col items-center leading-none">
      <span className="font-outfit text-5xl font-black tracking-tighter text-slate-900">ARC</span>
      <span className="text-[8px] font-extrabold text-slate-400 uppercase tracking-[0.4em] mt-1 ml-1">Apex ReportCraft</span>
    </div>
  </div>
);

const FeatureBadge = ({ icon: Icon, text, colorClass }: { icon: any, text: string, colorClass: string }) => (
  <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full glass-morphism border border-slate-100/50 text-xs font-bold ${colorClass} shadow-sm transition-transform hover:scale-105`}>
    <Icon size={14} />
    <span>{text}</span>
  </div>
);

const App: React.FC = () => {
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: (e.clientX / window.innerWidth - 0.5) * 30, y: (e.clientY / window.innerHeight - 0.5) * 30 });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 md:p-12 relative">
      {/* Decorative Floating Elements with Parallax */}
      <div 
        className="hidden xl:block absolute top-[15%] left-[10%] floating opacity-40 transition-transform duration-300"
        style={{ transform: `translate(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px)` }}
      >
        <div className="w-48 h-64 bg-white rounded-3xl shadow-2xl p-6 space-y-4 border border-slate-100">
          <div className="h-4 w-3/4 bg-slate-100 rounded"></div>
          <div className="h-4 w-1/2 bg-slate-100 rounded"></div>
          <div className="h-24 w-full bg-arc-blue/10 rounded-xl"></div>
          <div className="flex gap-2">
            <div className="h-3 w-3 rounded-full bg-arc-green"></div>
            <div className="h-3 w-3 rounded-full bg-arc-orange"></div>
          </div>
        </div>
      </div>

      <div 
        className="hidden xl:block absolute bottom-[15%] right-[10%] floating opacity-30 transition-transform duration-300"
        style={{ transform: `translate(${-mousePos.x}px, ${-mousePos.y}px)`, animationDelay: '1s' }}
      >
        <div className="w-64 h-48 bg-white rounded-3xl shadow-2xl p-6 space-y-6 border border-slate-100">
           <div className="flex justify-between items-center">
             <div className="h-6 w-24 bg-slate-100 rounded-full"></div>
             <div className="w-8 h-8 rounded-full bg-arc-orange/20"></div>
           </div>
           <div className="space-y-3">
             <div className="h-3 w-full bg-slate-100 rounded-full"></div>
             <div className="h-3 w-5/6 bg-slate-100 rounded-full"></div>
           </div>
        </div>
      </div>

      <div className="relative z-10 w-full max-w-7xl grid lg:grid-cols-12 gap-12 items-center">
        
        {/* Brand/Hero Section */}
        <div className="lg:col-span-7 space-y-12">
          <div className="inline-block">
             <Logo className="lg:items-start" />
          </div>

          <div className="space-y-6">
            <div className="flex flex-wrap gap-3">
              <FeatureBadge icon={Sparkles} text="AI Powered" colorClass="text-arc-blue" />
              <FeatureBadge icon={Layers} text="Multi-Stack" colorClass="text-arc-orange" />
              <FeatureBadge icon={Globe} text="Cloud Sync" colorClass="text-arc-green" />
            </div>
            
            <h1 className="text-6xl md:text-8xl font-outfit font-black text-slate-900 leading-[0.95] tracking-tight">
              Crafting <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5C8BCF] via-[#92C655] to-[#F16F4F]">
                Data Stories.
              </span>
            </h1>
            
            <p className="text-xl text-slate-500 font-medium leading-relaxed max-w-xl">
              The world's most advanced design-first reporting engine. Transform raw numbers into boardroom-ready visual experiences.
            </p>
          </div>

          <div className="flex items-center gap-12 pt-6">
            <div className="space-y-1">
              <div className="text-4xl font-black text-slate-900 font-outfit">12M+</div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Charts Rendered</div>
            </div>
            <div className="w-px h-12 bg-slate-200"></div>
            <div className="space-y-1">
              <div className="text-4xl font-black text-slate-900 font-outfit">200k</div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Designers</div>
            </div>
          </div>
        </div>

        {/* Login Card Section */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="w-full max-w-md relative">
            {/* Top accent line */}
            <div className="absolute -top-3 left-12 right-12 h-6 flex gap-1 z-0">
               <div className="flex-1 bg-[#92C655] rounded-t-full opacity-50"></div>
               <div className="flex-1 bg-[#F16F4F] rounded-t-full opacity-50"></div>
               <div className="flex-1 bg-[#5C8BCF] rounded-t-full opacity-50"></div>
            </div>

            <div className="glass-morphism rounded-[48px] p-8 md:p-12 relative z-10 overflow-hidden shadow-2xl border border-white">
              {/* Subtle background glow */}
              <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-arc-blue/5 rounded-full blur-[80px] pointer-events-none"></div>

              <div className="mb-10">
                <h2 className="text-3xl font-outfit font-black text-slate-900 mb-1">Welcome</h2>
                <p className="text-slate-400 font-semibold text-sm">Sign in to your design suite</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Email Input */}
                <div className="space-y-2 group">
                  <div className="flex justify-between items-center px-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest transition-colors group-focus-within:text-arc-blue">Email Address</label>
                  </div>
                  <div className="relative">
                    <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 transition-colors group-focus-within:text-arc-blue" />
                    <input 
                      type="email" 
                      placeholder="mohamed@apex.io"
                      className="w-full h-16 pl-14 pr-6 bg-slate-50/50 border border-slate-100 rounded-[24px] text-slate-900 font-medium input-transition focus:outline-none focus:ring-4 focus:ring-arc-blue/5 focus:border-arc-blue/40 focus:bg-white"
                      required
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div className="space-y-2 group">
                  <div className="flex justify-between items-center px-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest transition-colors group-focus-within:text-arc-blue">Access Key</label>
                    <a href="#" className="text-[10px] font-bold text-arc-orange hover:underline">Forgot?</a>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 transition-colors group-focus-within:text-arc-blue" />
                    <input 
                      type={showPass ? "text" : "password"} 
                      placeholder="••••••••"
                      className="w-full h-16 pl-14 pr-14 bg-slate-50/50 border border-slate-100 rounded-[24px] text-slate-900 font-medium input-transition focus:outline-none focus:ring-4 focus:ring-arc-blue/5 focus:border-arc-blue/40 focus:bg-white"
                      required
                    />
                    <button 
                      type="button" 
                      onClick={() => setShowPass(!showPass)}
                      className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-500 transition-colors"
                    >
                      {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                {/* Cloud ID Input */}
                <div className="space-y-2 group">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1 transition-colors group-focus-within:text-arc-blue">Cloud Workspace</label>
                  <div className="relative">
                    <Cloud className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 transition-colors group-focus-within:text-arc-blue" />
                    <input 
                      type="text" 
                      placeholder="Organization ID"
                      className="w-full h-16 pl-14 pr-6 bg-slate-50/50 border border-slate-100 rounded-[24px] text-slate-900 font-medium input-transition focus:outline-none focus:ring-4 focus:ring-arc-blue/5 focus:border-arc-blue/40 focus:bg-white"
                    />
                  </div>
                </div>

                {/* Remember Checkbox */}
                <div className="flex items-center px-1">
                  <label className="flex items-center gap-3 cursor-pointer group/check">
                    <div 
                      onClick={() => setRemember(!remember)}
                      className={`w-6 h-6 rounded-lg border-2 transition-all flex items-center justify-center ${remember ? 'bg-slate-900 border-slate-900' : 'border-slate-100 bg-white group-hover/check:border-slate-200'}`}
                    >
                      {remember && <Check size={14} className="text-white" />}
                    </div>
                    <span className="text-xs font-bold text-slate-500">Keep me active</span>
                  </label>
                </div>

                {/* Submit Button */}
                <div className="pt-6">
                  <button 
                    disabled={isLoading}
                    className="w-full h-16 bg-slate-900 hover:bg-black text-white rounded-[24px] font-black text-lg flex items-center justify-center gap-3 transition-all animate-shimmer shadow-2xl shadow-slate-900/10 hover:shadow-slate-900/30 active:scale-95 disabled:opacity-70 group/btn"
                  >
                    {isLoading ? (
                      <div className="w-6 h-6 border-3 border-white/20 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>Enter Studio</span>
                        <ChevronRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </div>
              </form>

              {/* Bottom Decoration Dots */}
              <div className="mt-12 flex justify-center gap-3">
                <div className="w-2 h-2 rounded-full bg-arc-green/30"></div>
                <div className="w-2 h-2 rounded-full bg-arc-orange/30"></div>
                <div className="w-2 h-2 rounded-full bg-arc-blue/30"></div>
              </div>
            </div>

            {/* Mobile Footer */}
            <p className="mt-10 text-center text-slate-400 text-xs font-bold uppercase tracking-widest">
              No access? <a href="#" className="text-arc-orange hover:underline font-black">Request Invititation</a>
            </p>
          </div>
        </div>
      </div>

      {/* Persistent UI elements */}
      <div className="hidden md:flex absolute bottom-8 left-12 items-center gap-6">
        <div className="flex items-center gap-3 glass-morphism px-4 py-2 rounded-full border border-slate-100">
           <div className="w-2 h-2 rounded-full bg-arc-green animate-pulse"></div>
           <span className="text-[10px] font-black text-slate-500 uppercase tracking-tighter">Gateway: Secure</span>
        </div>
        <div className="flex items-center gap-3 glass-morphism px-4 py-2 rounded-full border border-slate-100">
           <Cpu size={12} className="text-slate-400" />
           <span className="text-[10px] font-black text-slate-500 uppercase tracking-tighter">v4.0.2 Stable</span>
        </div>
      </div>
    </div>
  );
};

export default App;

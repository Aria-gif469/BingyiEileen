import React, { useState, useEffect, useRef } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar, Cell, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts';
import { Wind, Shield, Cpu, TrendingUp, Target, Users, DollarSign, Zap, Eye, Radio, GitBranch, Award, ChevronRight, ArrowRight, Menu, X, Check, AlertTriangle, Layers, Activity, Globe, Flame, Factory, Building2, TreePine, CloudRain, Send, Play, ExternalLink, ChevronDown, Sparkles, Brain, Radar as RadarIcon } from 'lucide-react';

// Wind particle animation component
const WindParticles = () => {
  const canvasRef = useRef(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);
    
    // Initialize particles
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        length: Math.random() * 30 + 20,
        speed: Math.random() * 2 + 1,
        angle: Math.random() * 0.4 - 0.2,
        opacity: Math.random() * 0.3 + 0.1
      });
    }
    
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(p => {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + p.length * Math.cos(p.angle), p.y + p.length * Math.sin(p.angle));
        ctx.strokeStyle = `rgba(6, 182, 212, ${p.opacity})`;
        ctx.lineWidth = 1;
        ctx.stroke();
        
        // Draw arrow head
        const endX = p.x + p.length * Math.cos(p.angle);
        const endY = p.y + p.length * Math.sin(p.angle);
        ctx.beginPath();
        ctx.arc(endX, endY, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(6, 182, 212, ${p.opacity + 0.2})`;
        ctx.fill();
        
        p.x += p.speed * Math.cos(p.angle);
        p.y += p.speed * Math.sin(p.angle) + Math.sin(Date.now() / 2000 + p.x / 100) * 0.3;
        
        if (p.x > canvas.width + 50) {
          p.x = -50;
          p.y = Math.random() * canvas.height;
        }
      });
      
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();
    
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);
  
  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" style={{ opacity: 0.6 }} />;
};

// Animated counter component
const AnimatedCounter = ({ end, duration = 2000, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let start = 0;
          const step = end / (duration / 16);
          const timer = setInterval(() => {
            start += step;
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    
    if (countRef.current) observer.observe(countRef.current);
    return () => observer.disconnect();
  }, [end, duration]);
  
  return <span ref={countRef}>{count}{suffix}</span>;
};

// Prediction vs Observed data
const predictionData = [
  { time: '0.0s', predicted: 100, observed: 100, baseline: 100 },
  { time: '1.0s', predicted: 115, observed: 108, baseline: 105 },
  { time: '2.0s', predicted: 134, observed: 125, baseline: 112 },
  { time: '3.0s', predicted: 156, observed: 148, baseline: 120 },
  { time: '4.0s', predicted: 181, observed: 175, baseline: 130 },
  { time: '5.0s', predicted: 198, observed: 192, baseline: 142 },
  { time: '6.0s', predicted: 215, observed: 210, baseline: 156 },
  { time: '7.5s', predicted: 222, observed: 218, baseline: 172 },
];

// Market size data
const marketData = [
  { year: '2024', tam: 4.2, sam: 1.8, som: 0.12 },
  { year: '2025', tam: 4.8, sam: 2.1, som: 0.35 },
  { year: '2026', tam: 5.5, sam: 2.5, som: 0.8 },
  { year: '2027', tam: 6.3, sam: 3.0, som: 1.5 },
  { year: '2028', tam: 7.2, sam: 3.6, som: 2.4 },
];

// Competitive comparison radar data
const competitorData = [
  { feature: 'Predictive', enviro: 95, satellite: 20, camera: 30, sensors: 25 },
  { feature: 'Smoke-Proof', enviro: 90, satellite: 40, camera: 10, sensors: 60 },
  { feature: 'Physics-Based', enviro: 100, satellite: 15, camera: 20, sensors: 30 },
  { feature: 'Real-Time', enviro: 85, satellite: 25, camera: 70, sensors: 80 },
  { feature: 'Scalability', enviro: 80, satellite: 90, camera: 60, sensors: 50 },
  { feature: 'Cost-Efficient', enviro: 75, satellite: 30, camera: 55, sensors: 65 },
];

// Main App Component
export default function EnviroScanWebsite() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', organization: '', interest: '', message: '' });
  
  const navItems = [
    { id: 'problem', label: 'Problem' },
    { id: 'solution', label: 'Solution' },
    { id: 'technology', label: 'Technology' },
    { id: 'traction', label: 'Traction' },
    { id: 'market', label: 'Market' },
    { id: 'team', label: 'Team' },
    { id: 'contact', label: 'Contact' },
  ];
  
  const faqs = [
    { q: 'How is this different from camera AI?', a: 'Camera AI systems detect fires after visual confirmation — they see smoke or flames. EnviroScan Dynamics uses wind-field sensing and physics-informed AI to predict spread before visual cues appear, working even in smoke, fog, or darkness.' },
    { q: 'Why wind data?', a: 'Wind is the dominant driver of rapid wildfire spread. By measuring real-time local wind vectors with our distributed sensor array, we capture the causal mechanism of propagation rather than just symptoms.' },
    { q: 'What does physics-informed mean?', a: 'Our AI embeds Navier-Stokes equations directly into the learning process, ensuring predictions obey conservation laws of mass, momentum, and energy. This prevents physically impossible outputs common in pure ML models.' },
    { q: 'What\'s needed for a pilot?', a: 'A defined geographic region of interest, existing infrastructure for sensor mounting, and a partner organization for coordination. We handle hardware deployment, calibration, and system integration.' },
    { q: 'How do you handle sparse data?', a: 'Physics constraints act as strong regularizers. Even with limited sensor coverage, the PINN interpolates plausible wind fields and propagation dynamics based on fundamental physical laws.' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden" style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}>
      {/* Custom font import */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
        
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
        
        @keyframes float { 
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(6, 182, 212, 0.3); }
          50% { box-shadow: 0 0 40px rgba(6, 182, 212, 0.6); }
        }
        
        @keyframes gradient-shift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-pulse-glow { animation: pulse-glow 3s ease-in-out infinite; }
        .animate-gradient { animation: gradient-shift 8s ease infinite; background-size: 200% 200%; }
        
        .glass { 
          background: rgba(15, 23, 42, 0.7); 
          backdrop-filter: blur(20px); 
          border: 1px solid rgba(6, 182, 212, 0.1);
        }
        
        .gradient-text {
          background: linear-gradient(135deg, #06b6d4 0%, #22d3ee 50%, #67e8f9 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .hero-gradient {
          background: radial-gradient(ellipse at 30% 20%, rgba(6, 182, 212, 0.15) 0%, transparent 50%),
                      radial-gradient(ellipse at 70% 80%, rgba(251, 146, 60, 0.1) 0%, transparent 50%),
                      linear-gradient(180deg, #0f172a 0%, #020617 100%);
        }
        
        .card-hover {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .card-hover:hover {
          transform: translateY(-8px);
          box-shadow: 0 25px 50px -12px rgba(6, 182, 212, 0.25);
        }
        
        .btn-primary {
          background: linear-gradient(135deg, #0891b2 0%, #06b6d4 100%);
          box-shadow: 0 4px 20px rgba(6, 182, 212, 0.4);
          transition: all 0.3s ease;
        }
        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(6, 182, 212, 0.5);
        }
        
        .section-fade {
          opacity: 0;
          transform: translateY(30px);
          animation: fadeInUp 0.8s ease forwards;
        }
        
        @keyframes fadeInUp {
          to { opacity: 1; transform: translateY(0); }
        }
        
        .grid-pattern {
          background-image: 
            linear-gradient(rgba(6, 182, 212, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(6, 182, 212, 0.03) 1px, transparent 1px);
          background-size: 60px 60px;
        }
      `}</style>
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center animate-pulse-glow">
                <Wind className="w-6 h-6 text-white" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight">EnviroScan<span className="text-cyan-400">Dynamics</span></span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              {navItems.map(item => (
                <a key={item.id} href={`#${item.id}`} className="text-sm text-slate-400 hover:text-cyan-400 transition-colors font-medium">
                  {item.label}
                </a>
              ))}
              <button className="btn-primary px-5 py-2.5 rounded-lg font-semibold text-sm flex items-center gap-2">
                Request Pilot <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            
            <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        
        {mobileMenuOpen && (
          <div className="md:hidden glass border-t border-slate-800">
            <div className="px-6 py-4 space-y-4">
              {navItems.map(item => (
                <a key={item.id} href={`#${item.id}`} className="block text-slate-300 hover:text-cyan-400" onClick={() => setMobileMenuOpen(false)}>
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>
      
      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center hero-gradient overflow-hidden">
        <WindParticles />
        <div className="absolute inset-0 grid-pattern" />
        
        <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium">
                <Sparkles className="w-4 h-4" />
                Conrad Challenge 2025 Innovation
              </div>
              
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="gradient-text">Capture the Unseen</span>
                <br />
                <span className="text-white">for Predictive</span>
                <br />
                <span className="text-white">Ecosystem Protection</span>
              </h1>
              
              <p className="text-xl text-slate-400 leading-relaxed max-w-xl">
                Multimodal environmental monitoring AI that combines real-time wind-field sensing with physics-informed neural networks to predict wildfire and pollutant spread <span className="text-cyan-400 font-semibold">before they escalate</span>.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <a href="#contact" className="btn-primary px-8 py-4 rounded-xl font-semibold text-lg flex items-center gap-3">
                  Request a Pilot <ArrowRight className="w-5 h-5" />
                </a>
                <a href="#technology" className="px-8 py-4 rounded-xl font-semibold text-lg border border-slate-700 hover:border-cyan-500/50 hover:bg-slate-900/50 transition-all flex items-center gap-3">
                  <Play className="w-5 h-5 text-cyan-400" /> View Technology
                </a>
              </div>
              
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-800">
                <div>
                  <div className="flex items-center gap-2 text-cyan-400 mb-1">
                    <TrendingUp className="w-5 h-5" />
                    <span className="font-display font-bold text-2xl">Predictive</span>
                  </div>
                  <p className="text-sm text-slate-500">Forward-looking forecasts, not reactive alerts</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-cyan-400 mb-1">
                    <Eye className="w-5 h-5" />
                    <span className="font-display font-bold text-2xl">Vision-Free</span>
                  </div>
                  <p className="text-sm text-slate-500">Works under smoke, fog, and night</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-cyan-400 mb-1">
                    <Shield className="w-5 h-5" />
                    <span className="font-display font-bold text-2xl">Physics-AI</span>
                  </div>
                  <p className="text-sm text-slate-500">Navier-Stokes constrained predictions</p>
                </div>
              </div>
            </div>
            
            <div className="relative hidden lg:block">
              <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 to-orange-500/20 rounded-3xl blur-3xl opacity-50 animate-float" />
              <div className="relative glass rounded-3xl p-8 space-y-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-slate-400 font-mono">LIVE PREDICTION DEMO</span>
                  <span className="flex items-center gap-2 text-emerald-400 text-sm">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Active
                  </span>
                </div>
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={predictionData}>
                    <defs>
                      <linearGradient id="predGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="time" stroke="#64748b" fontSize={12} />
                    <YAxis stroke="#64748b" fontSize={12} />
                    <Tooltip 
                      contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                      labelStyle={{ color: '#94a3b8' }}
                    />
                    <Area type="monotone" dataKey="predicted" stroke="#06b6d4" fill="url(#predGradient)" strokeWidth={2} />
                    <Line type="monotone" dataKey="observed" stroke="#f97316" strokeWidth={2} dot={{ fill: '#f97316' }} />
                  </AreaChart>
                </ResponsiveContainer>
                <div className="flex justify-center gap-6 text-sm">
                  <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-cyan-400" /> Predicted</span>
                  <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-orange-500" /> Observed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-slate-600" />
        </div>
      </section>
      
      {/* Problem Section */}
      <section id="problem" className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-cyan-400 font-mono text-sm tracking-wider uppercase">The Problem</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-4 mb-6">Why Current Systems Fail</h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              Existing environmental monitoring relies on reactive detection — seeing the fire after it starts. 
              This fundamental limitation costs lives, resources, and ecosystems.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              { icon: Eye, title: 'Vision Dependent', desc: 'Cameras fail under smoke, fog, and low visibility conditions', color: 'text-red-400', bg: 'bg-red-500/10' },
              { icon: AlertTriangle, title: 'Reactive Only', desc: 'Detection occurs after visual confirmation — too late for prevention', color: 'text-amber-400', bg: 'bg-amber-500/10' },
              { icon: Radio, title: 'Sparse Data', desc: 'Static sensor networks provide limited spatial coverage', color: 'text-orange-400', bg: 'bg-orange-500/10' },
              { icon: Brain, title: 'No Physics', desc: 'Pure ML models produce physically impossible predictions', color: 'text-rose-400', bg: 'bg-rose-500/10' },
            ].map((item, i) => (
              <div key={i} className="glass rounded-2xl p-6 card-hover">
                <div className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center mb-4`}>
                  <item.icon className={`w-6 h-6 ${item.color}`} />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
          
          <div className="glass rounded-3xl p-8 md:p-12 border border-amber-500/20 bg-gradient-to-r from-amber-500/5 to-transparent">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <Flame className="w-16 h-16 text-amber-500" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold mb-3">The Cost of Delayed Detection</h3>
                <p className="text-slate-400 text-lg">
                  Delayed detection and reactive systems can translate into <span className="text-amber-400 font-semibold">massive losses</span> during severe seasons. 
                  With climate change intensifying wildfire frequency and intensity, the need for <span className="text-cyan-400 font-semibold">predictive tools</span> has never been greater.
                </p>
              </div>
              <div className="flex-shrink-0 text-center">
                <div className="text-5xl font-display font-bold text-amber-400">
                  <AnimatedCounter end={1} suffix="M+" />
                </div>
                <p className="text-sm text-slate-500 mt-1">acres burned annually<br/>in severe seasons</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Solution Section */}
      <section id="solution" className="py-32 relative overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
        
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-cyan-400 font-mono text-sm tracking-wider uppercase">The Solution</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-4 mb-6">Prediction, Not Detection</h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              EnviroScan Dynamics shifts environmental monitoring from reactive observation to proactive forecasting 
              using physics-constrained AI and distributed sensing.
            </p>
          </div>
          
          {/* Pipeline Diagram */}
          <div className="glass rounded-3xl p-8 md:p-12 mb-16">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { step: '01', title: 'Sense', desc: 'Distributed wind sensor array captures real-time wind vectors', icon: Radio, color: 'cyan' },
                { step: '02', title: 'Fuse', desc: 'Multimodal data pipeline integrates environmental signals', icon: Layers, color: 'teal' },
                { step: '03', title: 'Predict', desc: 'Physics-informed AI forecasts propagation trajectories', icon: Brain, color: 'emerald' },
                { step: '04', title: 'Alert', desc: 'Actionable forecasts delivered to responders in real-time', icon: Zap, color: 'amber' },
              ].map((item, i) => (
                <div key={i} className="relative">
                  <div className="text-center">
                    <div className={`w-20 h-20 mx-auto rounded-2xl bg-${item.color}-500/10 border border-${item.color}-500/30 flex items-center justify-center mb-4`} style={{ background: `rgba(${item.color === 'cyan' ? '6, 182, 212' : item.color === 'teal' ? '20, 184, 166' : item.color === 'emerald' ? '16, 185, 129' : '251, 191, 36'}, 0.1)` }}>
                      <item.icon className={`w-10 h-10 text-${item.color}-400`} style={{ color: item.color === 'cyan' ? '#22d3ee' : item.color === 'teal' ? '#2dd4bf' : item.color === 'emerald' ? '#34d399' : '#fbbf24' }} />
                    </div>
                    <span className="font-mono text-xs text-slate-500">STEP {item.step}</span>
                    <h3 className="font-display font-bold text-xl mt-1 mb-2">{item.title}</h3>
                    <p className="text-slate-400 text-sm">{item.desc}</p>
                  </div>
                  {i < 3 && (
                    <div className="hidden md:block absolute top-10 -right-3 z-10">
                      <ChevronRight className="w-6 h-6 text-slate-700" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          
          {/* Key Principles */}
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'Diffusion', desc: 'Models how substances spread through random molecular motion over time', icon: Activity },
              { title: 'Convection', desc: 'Captures wind-driven transport — the dominant factor in rapid spread', icon: Wind },
              { title: 'Conservation', desc: 'Ensures mass, momentum, and energy are preserved in predictions', icon: Shield },
            ].map((item, i) => (
              <div key={i} className="glass rounded-2xl p-6 card-hover border border-cyan-500/10 hover:border-cyan-500/30">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-lg mb-1">{item.title}</h3>
                    <p className="text-slate-400 text-sm">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-slate-400">
              Unified under <span className="font-mono text-cyan-400 font-semibold">Navier-Stokes equations</span> — the governing laws of fluid dynamics
            </p>
          </div>
        </div>
      </section>
      
      {/* Technology Section */}
      <section id="technology" className="py-32 bg-slate-900/50 relative">
        <div className="absolute inset-0 grid-pattern opacity-50" />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-cyan-400 font-mono text-sm tracking-wider uppercase">Technology</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-4 mb-6">How It Works</h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              Custom-designed hardware combined with physics-informed AI creates a unified system 
              optimized for predictive accuracy under sparse data conditions.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 mb-20">
            {/* Sensor Design */}
            <div className="glass rounded-3xl p-8 card-hover">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center">
                  <Radio className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="font-display font-bold text-2xl">Wind Sensor Array</h3>
              </div>
              
              <div className="aspect-square bg-slate-800/50 rounded-2xl mb-6 flex items-center justify-center overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent" />
                <div className="text-center p-8">
                  <div className="w-32 h-32 mx-auto rounded-full border-2 border-dashed border-cyan-500/30 flex items-center justify-center relative">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center">
                      <Cpu className="w-8 h-8 text-white" />
                    </div>
                    {[0, 72, 144, 216, 288].map((deg, i) => (
                      <div 
                        key={i} 
                        className="absolute w-8 h-8 rounded-lg bg-slate-700 border border-cyan-500/30 flex items-center justify-center"
                        style={{ transform: `rotate(${deg}deg) translateX(48px) rotate(-${deg}deg)` }}
                      >
                        <Wind className="w-4 h-4 text-cyan-400" />
                      </div>
                    ))}
                  </div>
                  <p className="mt-6 text-sm text-slate-400">5 radial wind sensors for 360° vector capture</p>
                </div>
              </div>
              
              <div className="space-y-3">
                {[
                  'Miniature fan-magnet assembly for rotation sensing',
                  'Magnetic angle sensor for precise direction',
                  'Low-power microcontroller processing',
                  'Wireless transmission to central hub',
                  'Lightweight for drone or ground deployment',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-slate-300">
                    <Check className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            
            {/* PINN Architecture */}
            <div className="glass rounded-3xl p-8 card-hover">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center">
                  <Brain className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="font-display font-bold text-2xl">Physics-Informed Neural Network</h3>
              </div>
              
              <div className="bg-slate-800/50 rounded-2xl p-6 mb-6 font-mono text-sm">
                <div className="text-slate-500 mb-2">// Total Loss Function</div>
                <div className="text-cyan-400">
                  <span className="text-white">L</span>
                  <span className="text-slate-500">_total</span> = 
                  <span className="text-emerald-400"> L_data</span> + 
                  <span className="text-amber-400"> λ₁·L_physics</span> + 
                  <span className="text-rose-400"> λ₂·L_boundary</span>
                </div>
              </div>
              
              <div className="space-y-4">
                {[
                  { label: 'Data Loss', desc: 'Minimizes error between predictions and sensor observations', color: 'emerald' },
                  { label: 'Physics Loss', desc: 'Enforces Navier-Stokes equations in the solution space', color: 'amber' },
                  { label: 'Boundary Loss', desc: 'Maintains initial/boundary condition constraints', color: 'rose' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-slate-800/30">
                    <div className={`w-3 h-3 rounded-full mt-1.5 bg-${item.color}-400`} style={{ background: item.color === 'emerald' ? '#34d399' : item.color === 'amber' ? '#fbbf24' : '#fb7185' }} />
                    <div>
                      <span className="font-semibold text-white">{item.label}</span>
                      <p className="text-sm text-slate-400 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
                <p className="text-sm text-cyan-300">
                  <strong>Key Advantage:</strong> Physics constraints ensure predictions remain physically plausible 
                  even with sparse sensor data, preventing the unstable outputs common in pure ML approaches.
                </p>
              </div>
            </div>
          </div>
          
          {/* System Architecture */}
          <div className="glass rounded-3xl p-8">
            <h3 className="font-display font-bold text-2xl mb-8 text-center">System Architecture</h3>
            <div className="flex flex-wrap justify-center items-center gap-4">
              {[
                { label: 'Sensor Nodes', sub: 'Wind Array', icon: Radio },
                { label: '', arrow: true },
                { label: 'ESP32 Hub', sub: 'Edge Processing', icon: Cpu },
                { label: '', arrow: true },
                { label: 'Cloud/Local', sub: 'PINN Inference', icon: Brain },
                { label: '', arrow: true },
                { label: 'Dashboard', sub: 'Forecast Maps', icon: Activity },
              ].map((item, i) => (
                item.arrow ? (
                  <ArrowRight key={i} className="w-6 h-6 text-cyan-500/50" />
                ) : (
                  <div key={i} className="text-center px-6 py-4 rounded-xl bg-slate-800/50 border border-slate-700">
                    <item.icon className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                    <p className="font-semibold text-sm">{item.label}</p>
                    <p className="text-xs text-slate-500">{item.sub}</p>
                  </div>
                )
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* Traction Section */}
      <section id="traction" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-cyan-400 font-mono text-sm tracking-wider uppercase">Traction</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-4 mb-6">Validated & Progressing</h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              From concept to integrated prototype with measurable performance metrics 
              and a clear path to commercial deployment.
            </p>
          </div>
          
          {/* KPI Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {[
              { value: '7.5', unit: 's', label: 'Prediction Horizon', sub: 'Controlled proxy scenario' },
              { value: '16', unit: '', label: 'Sensors Deployed', sub: 'Prototype test array' },
              { value: '121.6', unit: '%', label: 'Area Expansion', sub: 'Predicted correctly' },
              { value: '34.6', unit: '%', label: 'MAPE', sub: 'Early baseline, improving' },
            ].map((item, i) => (
              <div key={i} className="glass rounded-2xl p-6 text-center card-hover">
                <div className="font-display text-4xl md:text-5xl font-bold text-cyan-400">
                  <AnimatedCounter end={parseFloat(item.value)} suffix={item.unit} />
                </div>
                <p className="font-semibold mt-2">{item.label}</p>
                <p className="text-xs text-slate-500 mt-1">{item.sub}</p>
              </div>
            ))}
          </div>
          
          {/* Validation Results */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            <div className="glass rounded-3xl p-8">
              <h3 className="font-display font-bold text-xl mb-6">Prediction Accuracy Over Time</h3>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={predictionData}>
                  <defs>
                    <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="time" stroke="#64748b" fontSize={12} />
                  <YAxis stroke="#64748b" fontSize={12} label={{ value: 'Area (px)', angle: -90, position: 'insideLeft', style: { fill: '#64748b' } }} />
                  <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }} />
                  <Area type="monotone" dataKey="predicted" stroke="#06b6d4" fill="url(#areaGrad)" strokeWidth={2} name="PINN Predicted" />
                  <Line type="monotone" dataKey="observed" stroke="#f97316" strokeWidth={2} dot={{ fill: '#f97316' }} name="Observed" />
                  <Line type="monotone" dataKey="baseline" stroke="#64748b" strokeWidth={1} strokeDasharray="5 5" name="Diffusion Baseline" />
                </AreaChart>
              </ResponsiveContainer>
              <p className="text-sm text-slate-400 mt-4">
                Physics-informed predictions (cyan) closely track observed spread (orange) while pure diffusion baseline (gray) underestimates.
              </p>
            </div>
            
            <div className="glass rounded-3xl p-8">
              <h3 className="font-display font-bold text-xl mb-6">Development Milestones</h3>
              <div className="space-y-6">
                {[
                  { status: 'complete', title: 'PCB Iterations', desc: 'Multiple sensor board revisions for reliability' },
                  { status: 'complete', title: 'Indoor Validation', desc: 'Controlled diffusion proxy experiment' },
                  { status: 'complete', title: 'Unified Pipeline', desc: 'Ingestion → Prediction → Evaluation' },
                  { status: 'current', title: 'Outdoor Pilot', desc: 'Real-world field testing in progress' },
                  { status: 'planned', title: 'Agency Partnership', desc: 'Government deployment collaboration' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      item.status === 'complete' ? 'bg-emerald-500/20 text-emerald-400' :
                      item.status === 'current' ? 'bg-cyan-500/20 text-cyan-400 animate-pulse' :
                      'bg-slate-700 text-slate-500'
                    }`}>
                      {item.status === 'complete' ? <Check className="w-4 h-4" /> : 
                       item.status === 'current' ? <Activity className="w-4 h-4" /> :
                       <span className="w-2 h-2 rounded-full bg-slate-500" />}
                    </div>
                    <div>
                      <p className={`font-semibold ${item.status === 'planned' ? 'text-slate-500' : 'text-white'}`}>{item.title}</p>
                      <p className="text-sm text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Roadmap */}
          <div className="glass rounded-3xl p-8">
            <h3 className="font-display font-bold text-2xl mb-8 text-center">Product Roadmap</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { phase: 'Phase 1', title: 'Pilot Deployment', timeline: '2025 Q2-Q4', items: ['1 high-risk region', 'Government partner', 'Performance validation', 'Iterate on feedback'] },
                { phase: 'Phase 2', title: 'Multi-Site Expansion', timeline: '2026', items: ['3-5 regions', 'Refine unit economics', 'Expand sensor coverage', 'Dashboard improvements'] },
                { phase: 'Phase 3', title: 'Platform Scale', timeline: '2027+', items: ['National deployment', 'New hazard types', 'International markets', 'API & integrations'] },
              ].map((item, i) => (
                <div key={i} className={`p-6 rounded-2xl ${i === 0 ? 'bg-cyan-500/10 border border-cyan-500/30' : 'bg-slate-800/30 border border-slate-700'}`}>
                  <span className="text-xs font-mono text-cyan-400">{item.phase}</span>
                  <h4 className="font-display font-bold text-xl mt-1 mb-1">{item.title}</h4>
                  <p className="text-sm text-slate-400 mb-4">{item.timeline}</p>
                  <ul className="space-y-2">
                    {item.items.map((li, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-slate-300">
                        <ChevronRight className="w-4 h-4 text-cyan-500" />
                        {li}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* Market Section */}
      <section id="market" className="py-32 bg-slate-900/50 relative">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-cyan-400 font-mono text-sm tracking-wider uppercase">Market</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-4 mb-6">Commercial Opportunity</h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              Multi-billion dollar market driven by climate change, regulatory pressure, 
              and the urgent need for predictive environmental tools.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* Market Size Chart */}
            <div className="glass rounded-3xl p-8">
              <h3 className="font-display font-bold text-xl mb-6">Market Opportunity ($B)</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={marketData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="year" stroke="#64748b" fontSize={12} />
                  <YAxis stroke="#64748b" fontSize={12} />
                  <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }} />
                  <Bar dataKey="tam" name="TAM" fill="#0e7490" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="sam" name="SAM" fill="#06b6d4" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="som" name="SOM" fill="#22d3ee" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
              <div className="flex justify-center gap-6 mt-4 text-sm">
                <span className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-cyan-800" /> TAM</span>
                <span className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-cyan-500" /> SAM</span>
                <span className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-cyan-300" /> SOM</span>
              </div>
            </div>
            
            {/* Target Segments */}
            <div className="space-y-6">
              <h3 className="font-display font-bold text-xl mb-6">Target Segments</h3>
              {[
                { icon: Building2, title: 'Government Agencies', desc: 'State/federal wildfire management, EPA, emergency services', primary: true },
                { icon: Factory, title: 'Industrial Operators', desc: 'Chemical plants, refineries, emissions monitoring', primary: false },
                { icon: TreePine, title: 'Environmental Protection', desc: 'Air quality agencies, conservation organizations', primary: false },
                { icon: Globe, title: 'Municipal Services', desc: 'City hazard response, public health departments', primary: false },
              ].map((item, i) => (
                <div key={i} className={`p-5 rounded-xl flex items-start gap-4 ${item.primary ? 'bg-cyan-500/10 border border-cyan-500/30' : 'glass'}`}>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${item.primary ? 'bg-cyan-500/20' : 'bg-slate-800'}`}>
                    <item.icon className={`w-6 h-6 ${item.primary ? 'text-cyan-400' : 'text-slate-400'}`} />
                  </div>
                  <div>
                    <p className="font-semibold">{item.title}</p>
                    <p className="text-sm text-slate-400">{item.desc}</p>
                  </div>
                  {item.primary && <span className="ml-auto text-xs font-mono text-cyan-400 bg-cyan-500/20 px-2 py-1 rounded">PRIMARY</span>}
                </div>
              ))}
            </div>
          </div>
          
          {/* Competitive Comparison */}
          <div className="glass rounded-3xl p-8 mb-16">
            <h3 className="font-display font-bold text-2xl mb-8 text-center">Competitive Positioning</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left py-4 px-4 font-semibold text-slate-400">Capability</th>
                    <th className="text-center py-4 px-4">Satellite</th>
                    <th className="text-center py-4 px-4">Camera AI</th>
                    <th className="text-center py-4 px-4">Static Sensors</th>
                    <th className="text-center py-4 px-4 text-cyan-400">EnviroScan</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { feature: 'Predictive (not reactive)', vals: ['❌', '❌', '❌', '✅'] },
                    { feature: 'Works under smoke/fog', vals: ['⚠️', '❌', '✅', '✅'] },
                    { feature: 'Physics-consistent', vals: ['❌', '❌', '❌', '✅'] },
                    { feature: 'Real-time response', vals: ['❌', '✅', '✅', '✅'] },
                    { feature: 'Dense spatial coverage', vals: ['❌', '⚠️', '❌', '✅'] },
                    { feature: 'Cost-effective scaling', vals: ['❌', '⚠️', '⚠️', '✅'] },
                  ].map((row, i) => (
                    <tr key={i} className="border-b border-slate-800 hover:bg-slate-800/30">
                      <td className="py-4 px-4 font-medium">{row.feature}</td>
                      {row.vals.map((v, j) => (
                        <td key={j} className={`text-center py-4 px-4 text-lg ${j === 3 ? 'bg-cyan-500/5' : ''}`}>
                          {v === '✅' ? <span className="text-emerald-400">✓</span> : v === '❌' ? <span className="text-red-400">✗</span> : <span className="text-amber-400">~</span>}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          {/* Business Model */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {[
              { icon: Cpu, title: 'Software License', price: '$25K–$60K', period: 'per deployment / year', desc: 'Dashboard, PINN inference, API access', highlight: true },
              { icon: Radio, title: 'Hardware', price: '$180–$300', period: 'per sensor unit', desc: 'Includes assembly and calibration', highlight: false },
              { icon: Users, title: 'Services', price: 'Custom', period: 'pilot support', desc: 'Deployment, maintenance, model tuning', highlight: false },
            ].map((item, i) => (
              <div key={i} className={`rounded-3xl p-8 text-center card-hover ${item.highlight ? 'bg-gradient-to-b from-cyan-500/20 to-transparent border border-cyan-500/30' : 'glass'}`}>
                {item.highlight && <span className="inline-block text-xs font-mono text-cyan-400 bg-cyan-500/20 px-3 py-1 rounded-full mb-4">CORE REVENUE</span>}
                <div className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-4 ${item.highlight ? 'bg-cyan-500/20' : 'bg-slate-800'}`}>
                  <item.icon className={`w-8 h-8 ${item.highlight ? 'text-cyan-400' : 'text-slate-400'}`} />
                </div>
                <h3 className="font-display font-bold text-xl mb-2">{item.title}</h3>
                <div className="text-3xl font-bold text-cyan-400 mb-1">{item.price}</div>
                <p className="text-sm text-slate-500 mb-3">{item.period}</p>
                <p className="text-sm text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
          
          <p className="text-center text-sm text-slate-500">
            Pricing shown is an early model and may change with pilots. Target is 60%+ gross margin at scale.
          </p>
        </div>
      </section>
      
      {/* IP & Defensibility */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-cyan-400 font-mono text-sm tracking-wider uppercase">Defensibility</span>
            <h2 className="font-display text-3xl font-bold mt-4">Intellectual Property</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Award, title: 'Patents', desc: 'Custom sensor architecture and multi-directional wind-sensing configuration optimized for predictive modeling' },
              { icon: Shield, title: 'Trade Secrets', desc: 'Calibration procedures, data fusion strategy, and PINN training pipeline with proprietary implementation details' },
              { icon: Layers, title: 'System Moat', desc: 'Co-designed hardware + physics-constrained modeling creates high barrier to imitation through tight integration' },
            ].map((item, i) => (
              <div key={i} className="glass rounded-2xl p-6 card-hover">
                <item.icon className="w-8 h-8 text-cyan-400 mb-4" />
                <h3 className="font-display font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Team Section */}
      <section id="team" className="py-32 bg-slate-900/50 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-cyan-400 font-mono text-sm tracking-wider uppercase">Team</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-4 mb-6">Built by Mission-Driven Founders</h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              Our team formed around the inquiry of possible ways for predicting and preventing 
              the large-scale destruction caused by California wildfires.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
            {[
              { 
                role: 'Engineer', 
                focus: 'Hardware & AI Systems',
                desc: 'Leads innovation and design of the multimodal AI system, including custom sensor development, physics-informed neural network architecture, and end-to-end system integration.',
                skills: ['PCB Design', 'Embedded Systems', 'Deep Learning', 'Physics-Informed ML']
              },
              { 
                role: 'Researcher', 
                focus: 'Business & Strategy',
                desc: 'Drives detailed research into business model, market analysis, and go-to-market strategy. Ensures tight alignment between technical feasibility and commercial viability.',
                skills: ['Market Analysis', 'Business Strategy', 'Grant Writing', 'Partnership Development']
              },
            ].map((member, i) => (
              <div key={i} className="glass rounded-3xl p-8 card-hover">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-slate-800 flex items-center justify-center mb-6">
                  <Users className="w-10 h-10 text-cyan-400" />
                </div>
                <h3 className="font-display font-bold text-2xl mb-1">{member.role}</h3>
                <p className="text-cyan-400 font-medium mb-4">{member.focus}</p>
                <p className="text-slate-400 text-sm mb-6">{member.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {member.skills.map((skill, j) => (
                    <span key={j} className="text-xs px-3 py-1 rounded-full bg-slate-800 text-slate-300">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          <div className="glass rounded-3xl p-8 max-w-3xl mx-auto text-center">
            <Flame className="w-12 h-12 text-amber-500 mx-auto mb-4" />
            <h3 className="font-display font-bold text-xl mb-3">Our Origin</h3>
            <p className="text-slate-400">
              Both team members are motivated by direct exposure to environments exposed to wildfire risks 
              and a shared commitment to translating technical innovation into real-world impact. 
              Our view is encapsulated by our slogan: <span className="text-cyan-400 font-semibold">"Capture the Unseen for predictive ecosystem protection."</span>
            </p>
          </div>
        </div>
      </section>
      
      {/* Funding Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-cyan-400 font-mono text-sm tracking-wider uppercase">Funding</span>
            <h2 className="font-display text-3xl font-bold mt-4">Investment Roadmap</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { round: 'Angel / Pre-Seed', amount: '$750K', milestone: 'Outdoor pilot with government partner', status: 'current' },
              { round: 'Series A', amount: '$3–5M', milestone: 'Multi-site deployment, validated unit economics', status: 'planned' },
              { round: 'Series B', amount: 'Scale', milestone: 'National deployment, international expansion', status: 'planned' },
            ].map((item, i) => (
              <div key={i} className={`rounded-2xl p-6 ${item.status === 'current' ? 'bg-gradient-to-b from-cyan-500/20 to-transparent border-2 border-cyan-500/50' : 'glass border border-slate-700'}`}>
                {item.status === 'current' && <span className="text-xs font-mono text-cyan-400 mb-2 block">CURRENT RAISE</span>}
                <h3 className="font-display font-bold text-lg mb-1">{item.round}</h3>
                <div className="text-3xl font-bold text-cyan-400 mb-3">{item.amount}</div>
                <p className="text-sm text-slate-400">{item.milestone}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* FAQ Section */}
      <section className="py-20 bg-slate-900/50">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-cyan-400 font-mono text-sm tracking-wider uppercase">FAQ</span>
            <h2 className="font-display text-3xl font-bold mt-4">Common Questions</h2>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="glass rounded-xl overflow-hidden">
                <button 
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-slate-800/30 transition-colors"
                  onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                >
                  <span className="font-semibold">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-cyan-400 transition-transform ${expandedFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {expandedFaq === i && (
                  <div className="px-6 pb-4 text-slate-400 text-sm">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Contact Section */}
      <section id="contact" className="py-32 relative">
        <div className="absolute inset-0 hero-gradient" />
        <div className="relative max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-cyan-400 font-mono text-sm tracking-wider uppercase">Get Started</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-4 mb-6">Partner With Us</h2>
            <p className="text-xl text-slate-400">
              We're seeking pilot partners in high-risk regions. Let's discuss how EnviroScan Dynamics 
              can transform your environmental monitoring capabilities.
            </p>
          </div>
          
          <div className="glass rounded-3xl p-8 md:p-12">
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Thank you! We will be in touch soon.'); }}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-colors"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-colors"
                    placeholder="you@organization.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Organization</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-colors"
                  placeholder="Your organization"
                  value={formData.organization}
                  onChange={(e) => setFormData({...formData, organization: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">I'm interested in...</label>
                <select 
                  className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-colors"
                  value={formData.interest}
                  onChange={(e) => setFormData({...formData, interest: e.target.value})}
                >
                  <option value="">Select an option</option>
                  <option value="pilot">Pilot Deployment</option>
                  <option value="partnership">Strategic Partnership</option>
                  <option value="investment">Investment Opportunity</option>
                  <option value="research">Research Collaboration</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea 
                  className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-colors resize-none"
                  rows={4}
                  placeholder="Tell us about your use case or interest..."
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                />
              </div>
              
              <button type="submit" className="w-full btn-primary py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-3">
                <Send className="w-5 h-5" /> Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center">
                <Wind className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold">EnviroScan<span className="text-cyan-400">Dynamics</span></span>
            </div>
            
            <p className="text-sm text-slate-500">
              © 2025 EnviroScan Dynamics. Capture the Unseen for Predictive Ecosystem Protection.
            </p>
            
            <div className="flex items-center gap-6 text-sm text-slate-400">
              <a href="#" className="hover:text-cyan-400 transition-colors">Conrad Challenge</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Documentation</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

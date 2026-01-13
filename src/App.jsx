import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Activity, Users, ArrowRight, Building2, HeartHandshake, 
  BedDouble, Clock, ShieldCheck, Server, Leaf, Lock, 
  Banknote, Zap, BrainCircuit, LayoutGrid, AlertTriangle, 
  Globe, ShieldAlert, MonitorOff, Hourglass, Unplug,
  Cloud, Globe2, MousePointerClick, Scale, FileJson, 
  Smartphone, Rocket, AlertOctagon, BarChart3, CheckCircle2,
  Check, X, Trophy, Calendar, CheckSquare, ListChecks, 
  GraduationCap, Settings, ServerCrash, HardDrive, Database,ScanSearch,Lightbulb, Hand, Puzzle, TrendingUp
} from 'lucide-react';

// --- BACKGROUND COMPONENT (The New "Aesthetic" Layer) ---
// --- BACKGROUND COMPONENT (The "Premium Med-Tech" Layer) ---
const BioBackground = () => {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-slate-50">
      
      {/* 1. ANIMATED GRADIENT MESH (The "Living" Atmosphere) */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1], 
          opacity: [0.3, 0.6, 0.3],
          rotate: [0, 90, 0]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute -top-[20%] -left-[10%] w-[80vw] h-[80vw] bg-gradient-to-r from-blue-300/30 to-cyan-300/30 rounded-full blur-[100px]"
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1], 
          opacity: [0.2, 0.5, 0.2],
          x: [0, -100, 0]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 right-0 w-[60vw] h-[60vw] bg-gradient-to-bl from-teal-200/30 to-purple-200/30 rounded-full blur-[120px]"
      />

      {/* 2. THE HEXAGONAL "TECH" GRID */}
      <div 
        className="absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230ea5e9' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* 3. RADAR PULSE RINGS (Center of Screen) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none flex items-center justify-center">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute border border-blue-400/20 rounded-full"
            initial={{ width: "10px", height: "10px", opacity: 0 }}
            animate={{ 
              width: ["0%", "100%"], 
              height: ["0%", "100%"], 
              opacity: [0.8, 0] 
            }}
            transition={{ 
              duration: 10, 
              repeat: Infinity, 
              delay: i * 3, 
              ease: "linear" 
            }}
            style={{ maxWidth: '150vh', maxHeight: '150vh' }} // Limit max expansion
          />
        ))}
      </div>

      {/* 4. FLOATING DATA MOLECULES (Glass Particles) */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={`orb-${i}`}
          className="absolute bg-white/40 backdrop-blur-sm border border-white/60 shadow-lg rounded-full"
          style={{
            width: Math.random() * 20 + 10 + "px",
            height: Math.random() * 20 + 10 + "px",
            left: Math.random() * 100 + "%",
            top: Math.random() * 100 + "%",
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0.2, 0.6, 0.2],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 5
          }}
        />
      ))}

      {/* 5. THE ECG HEARTBEAT LINE (Subtle & High Tech) */}
      <div className="absolute top-[60%] left-0 w-full opacity-30">
        <svg className="w-full h-24" viewBox="0 0 1200 100" preserveAspectRatio="none">
          <motion.path
            d="M0,50 L200,50 L220,10 L240,90 L260,50 L400,50 L420,10 L440,90 L460,50 L600,50 L620,10 L640,90 L660,50 L800,50 L820,10 L840,90 L860,50 L1200,50"
            fill="none"
            stroke="url(#gradient-line)"
            strokeWidth="2"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
          <defs>
            <linearGradient id="gradient-line" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="50%" stopColor="#0ea5e9" /> {/* Medical Blue */}
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      
    </div>
  );
};
// --- ANIMATION SETTINGS ---
const pageTransition = {
  initial: { opacity: 0, scale: 0.95, filter: "blur(10px)" },
  animate: { opacity: 1, scale: 1, filter: "blur(0px)" },
  exit: { opacity: 0, scale: 1.05, filter: "blur(10px)" },
  transition: { duration: 0.6, ease: "easeOut" }
};
// --- SLIDE 1: INTRO HERO SLIDE (Aesthetic Version) ---
const WelcomeSlide1 = () => {
  return (
    <motion.div {...pageTransition} className="h-full flex flex-col items-center p-6 relative z-10 w-full font-sans">
      
      {/* 1. TOP RIGHT LOGO AREA */}
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="absolute top-6 right-6 z-20"
      >
        {/* --- REPLACE THIS DIV WITH YOUR LOGO IMAGE --- */}
       {/* Replace the placeholder div with this: */}
<img src="/logo.jpg" alt="JSS Logo" className="w-16 h-16 object-contain relative z-10" />
        {/* -------------------------------------------- */}
      </motion.div>

      {/* 2. MAIN HOSPITAL PHOTO AREA (Hero Section) */}
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, filter: "blur(10px)" }}
        animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
        transition={{ duration: 1, delay: 0.2, type: "spring", stiffness: 50 }}
        className="mt-12 mb-10 w-[85%] max-w-4xl h-[45vh] relative rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white/50 group"
      >
        {/* --- REPLACE THIS DIV WITH YOUR MAIN PHOTO --- */}
        {/* Use <img src="your-photo.jpg" className="w-full h-full object-cover" /> */}
        {/* Replace the placeholder div with this: */}
{/* Replace the placeholder div with this: */}
<img src="JSS_Hospita_Mysuru.jpg" alt="JSS Hospital Building" className="w-full h-full object-cover" />
        {/* -------------------------------------------- */}

        {/* Aesthetic Overlays (Scanline & Glow) */}
        <div className="absolute inset-0 bg-blue-900/10 mix-blend-overlay"></div>
        <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(14,165,233,0.3)] rounded-[3rem] z-10 pointer-events-none"></div>
        {/* Scanning Line Animation */}
        <motion.div 
          animate={{ top: ['0%', '100%'], opacity: [0, 1, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          className="absolute left-0 w-full h-[2px] bg-blue-400/50 blur-sm z-20"
        />
      </motion.div>

      {/* 3. TITLE & SUBTITLE */}
      <div className="text-center relative z-30">
        {/* Animated Title */}
        <motion.h1 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="text-6xl md:text-7xl font-extrabold mb-4 tracking-tight relative inline-block"
        >
          <span className="bg-gradient-to-r from-blue-800 via-blue-600 to-teal-600 bg-clip-text text-transparent drop-shadow-sm">
            JSS Hospital
          </span>
        </motion.h1>
        
        {/* Decorative Divider */}
        <motion.div 
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: "200px", opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="h-1.5 bg-gradient-to-r from-blue-400 to-teal-400 rounded-full mx-auto mb-6"
        />

        {/* Subtitle */}
        <motion.h2 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-xl md:text-2xl text-slate-700 font-semibold uppercase tracking-wider"
        >
          A STUDY OF INFORMATION SYSTEM IMPLEMENTATION
        </motion.h2>
      </div>
      
      {/* Navigation Hint (Delayed appearance) */}
      <motion.div 
         initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5 }}
         className="absolute bottom-6 text-slate-400 text-sm animate-bounce flex items-center gap-2"
      >
        Start Presentation <ArrowRight size={16} />
      </motion.div>

    </motion.div>
  );
};
// --- SLIDE 1: JSS HOSPITAL INTRO ---
const WelcomeSlide = () => {
  const stats = [
    { icon: <Building2 className="w-8 h-8 text-blue-500" />, title: "Tertiary Care", desc: "Teaching Hospital" },
    { icon: <HeartHandshake className="w-8 h-8 text-red-500" />, title: "Non-Profit", desc: "Healthcare Inst." },
    { icon: <BedDouble className="w-8 h-8 text-indigo-500" />, title: "1800+ Beds", desc: "High Patient Inflow" },
    { icon: <Users className="w-8 h-8 text-teal-500" />, title: "2000+ Staff", desc: "Clinical & Non-Clinical" },
    { icon: <Clock className="w-8 h-8 text-orange-500" />, title: "24x7 Ops", desc: "Critical IT Dependence" },
    { icon: <ShieldCheck className="w-8 h-8 text-emerald-500" />, title: "Secure Systems", desc: "Uninterrupted & Scalable" },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50 } }
  };

  return (
    <motion.div {...pageTransition} className="h-full flex flex-col items-center justify-center p-8 relative z-10">
      <div className="text-center mb-10">
        <motion.div 
          initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} 
          transition={{ type: "spring", stiffness: 100 }}
          className="inline-block p-5 rounded-full bg-white/80 backdrop-blur-sm shadow-xl mb-4 border border-blue-100"
        >
          <Activity size={56} className="text-medical-blue animate-pulse" />
        </motion.div>
        <h1 className="text-6xl font-extrabold text-slate-800 tracking-tight drop-shadow-sm">JSS Hospital</h1>
        <p className="text-2xl text-slate-600 mt-2 font-light">Information Systems Overview</p>
      </div>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl"
      >
        {stats.map((stat, idx) => (
          <motion.div 
            key={idx}
            variants={item}
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-white/50 flex items-center gap-4 select-none"
          >
            <div className="p-3 bg-blue-50 rounded-xl shadow-inner">{stat.icon}</div>
            <div>
              <h3 className="font-bold text-slate-800 text-lg">{stat.title}</h3>
              <p className="text-sm text-slate-500">{stat.desc}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5 }}
        className="absolute bottom-8 flex flex-col items-center gap-2 text-slate-400 text-sm"
      >
        <span className="animate-bounce">Use Arrow Keys ↔ or Click Sides</span>
      </motion.div>
    </motion.div>
  );
};

// --- SLIDE 2: THE PROBLEM (Placeholder) ---
// --- SLIDE 2: CURRENT SYSTEMS LANDSCAPE ---
const CurrentSystemsSlide = () => {
  const systems = [
    { 
      area: "Hospital Information System", 
      practice: "Backbone HIS (AOSTA) – 27+ integrated hospital modules",
      icon: <LayoutGrid className="text-blue-600" />,
      color: "border-blue-200 bg-blue-50/50"
    },
    { 
      area: "Finance & Accounting", 
      practice: "Tally integrated with HIS for billing & finance",
      icon: <Banknote className="text-emerald-600" />,
      color: "border-emerald-200 bg-emerald-50/50"
    },
    { 
      area: "IT Infrastructure", 
      practice: "On-premise DC (27+ servers), Hybrid Cloud, Disaster Recovery",
      icon: <Server className="text-slate-600" />,
      color: "border-slate-200 bg-slate-50/50"
    },
    { 
      area: "Security & Access", 
      practice: "Role-based access, Auto-logout (80m), 15-day pwd change",
      icon: <Lock className="text-red-500" />,
      color: "border-red-200 bg-red-50/50"
    },
    { 
      area: "Green IT", 
      practice: "Energy-efficient servers, Solar-powered hospital operations",
      icon: <Leaf className="text-green-500" />,
      color: "border-green-200 bg-green-50/50"
    },
    { 
      area: "Automation", 
      practice: "Pneumatic pipeline system for rapid lab sample transport",
      icon: <Zap className="text-yellow-500" />,
      color: "border-yellow-200 bg-yellow-50/50"
    },
    { 
      area: "Advanced Tech", 
      practice: "AI Radiology, IoT Monitoring, Voice Discharge, Facial Recog",
      icon: <BrainCircuit className="text-purple-600" />,
      color: "border-purple-200 bg-purple-50/50 md:col-span-2" // Spans full width at bottom
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const item = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0 }
  };

  return (
    <motion.div {...pageTransition} className="h-full flex flex-col items-center justify-center p-6 relative z-10">
      
      {/* Slide Title */}
      <div className="mb-8 text-center">
        <h2 className="text-4xl font-bold text-slate-800 flex items-center gap-3 justify-center">
          <Server className="text-medical-blue" size={32} />
          Operational Architecture
        </h2>
        <p className="text-slate-500 mt-2">Current Technical Infrastructure & Practices</p>
      </div>

      {/* The Holographic Grid */}
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-5xl"
      >
        {systems.map((sys, idx) => (
          <motion.div 
            key={idx}
            variants={item}
            whileHover={{ scale: 1.02, backgroundColor: "rgba(255, 255, 255, 0.95)" }}
            className={`
              ${sys.color} ${sys.area === "Advanced Tech" ? "md:col-span-2" : ""}
              p-5 rounded-xl border backdrop-blur-sm shadow-sm flex items-start gap-4 transition-colors
            `}
          >
            <div className="p-3 bg-white rounded-lg shadow-sm shrink-0">
              {React.cloneElement(sys.icon, { size: 24 })}
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-lg mb-1">{sys.area}</h3>
              <p className="text-sm text-slate-600 font-medium leading-relaxed">
                {sys.practice}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>

    </motion.div>
  );
};
// --- SLIDE 3: THE SOLUTION (Placeholder) ---
// --- SLIDE 3: PACADI PROBLEM IDENTIFICATION ---
const ProblemSlide = () => {
  const problems = [
    { 
      title: "Technologically Obsolete", 
      desc: "Deployed in 2013. System is now End-of-Life.", 
      icon: <AlertTriangle />, 
      delay: 0.1 
    },
    { 
      title: "Physical Dependency", 
      desc: "Pharmacy queues , RFID card paperworks and manual entry.", 
      icon: <Globe />, 
      delay: 0.2 
    },
    { 
      title: "Limited Vulnerabilities", 
      desc: "Minimal use of forecasting tools leading to inefficient warning indicators.", 
      icon: <ShieldAlert />, 
      delay: 0.3 
    },
    { 
      title: "Zero Mobility", 
      desc: "Failure in appointment bookings due to lack of convinience.", 
      icon: <MonitorOff />, 
      delay: 0.4 
    },
    { 
      title: "Workflow Bottlenecks", 
      desc: "Slow interface causes patient delays.", 
      icon: <Hourglass />, 
      delay: 0.5 
    },
    { 
      title: "Integration Failure", 
      desc: "Cannot talk to modern AI or new devices.", 
      icon: <Unplug />, 
      delay: 0.6 
    },
    
  ];

  return (
    <motion.div {...pageTransition} className="h-full flex flex-col items-center justify-center p-6 relative z-10">
      
      {/* Header with "Glitch" effect */}
      <div className="text-center mb-10">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-red-100 text-red-600 font-bold text-sm mb-4 border border-red-200"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
          </span>
          CRITICAL ANALYSIS DETECTED
        </motion.div>
        
        <h2 className="text-5xl font-extrabold text-slate-800">PACADI Analysis</h2>
        <p className="text-xl text-red-500 font-medium mt-2">Target System: Backbone v12</p>
      </div>

      {/* The "Error Cards" Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
        {problems.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: item.delay, type: "spring", stiffness: 120 }}
            whileHover={{ scale: 1.05, rotate: -1 }}
            className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-red-500 relative overflow-hidden group"
          >
            {/* Background Red Glow on Hover */}
            <div className="absolute inset-0 bg-red-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <div className="relative flex items-start gap-4">
              <div className="p-3 bg-red-100 text-red-600 rounded-lg group-hover:bg-red-600 group-hover:text-white transition-colors">
                {React.cloneElement(item.icon, { size: 28 })}
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-800">{item.title}</h3>
                <p className="text-slate-500 text-sm mt-1">{item.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

    </motion.div>
  );
};
// --- SLIDE 4: PACADI ALTERNATIVES (Interactive Flip Cards) ---
// --- SLIDE 4: PACADI ALTERNATIVES (Interactive Flip Cards) ---
const AlternativesSlide = () => {
  const [flipped, setFlipped] = useState([false, false, false]);

  const toggleFlip = (index) => {
    const newFlipped = [...flipped];
    newFlipped[index] = !newFlipped[index];
    setFlipped(newFlipped);
  };

  const alternatives = [
    {
      id: "A1",
      title: " Upgraded Version",
      subtitle: "Web Enterprise v15",
      icon: <Server size={40} />,
      features: ["Moderate one-time cost using existing infrastructure.", "Low migration risk with familiar workflows.", "Strong mobility and interoperability."],
      color: "from-blue-400 to-blue-600"
    },
    {
      id: "A2",
      title: "Backbone Gen-3",
      subtitle: "Mobile App & AI Integration",
      icon: <Cloud size={40} />,
      features: ["Low upfront cost with monthly subscription", "Moderate risk due to internet dependency.", "Very high mobility via mobile access.","Excellent API-based integration."],
      color: "from-cyan-400 to-cyan-600"
    },
    {
      id: "A3",
      title: "Global ERP",
      subtitle: "SAP / Oracle",
      icon: <Globe2 size={40} />,
      features: ["Very high cost and major implementation effort.", "High system overhaul risk.", "Low adaptability to local regulatory needs.","Strong enterprise-level integration but expensive."],
      color: "from-purple-400 to-purple-600"
    }
  ];

  return (
    <motion.div {...pageTransition} className="h-full flex flex-col items-center justify-center p-6 relative z-10">
      
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-slate-800">Proposed Alternatives</h2>
        <p className="text-slate-500 mt-2 flex items-center justify-center gap-2">
          <MousePointerClick size={16} /> Click cards to reveal details
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl px-4">
        {alternatives.map((alt, idx) => (
          <div 
            key={idx} 
            className="relative h-96 w-full perspective-1000 group cursor-pointer" 
            // THIS IS THE FIX BELOW:
            onClick={(e) => { e.stopPropagation(); toggleFlip(idx); }}
          >
            
            <motion.div
              className="w-full h-full relative preserve-3d transition-all duration-700"
              animate={{ rotateY: flipped[idx] ? 180 : 0 }}
            >
              
              {/* FRONT */}
              <div className="absolute inset-0 backface-hidden bg-white rounded-2xl shadow-xl border border-slate-100 flex flex-col items-center justify-center p-6 hover:shadow-2xl transition-shadow">
                <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${alt.color} flex items-center justify-center text-white mb-6 shadow-lg`}>
                  <span className="text-2xl font-bold">{alt.id}</span>
                </div>
                <h3 className="text-2xl font-bold text-slate-800">Alternative {idx + 1}</h3>
                <p className="text-slate-400 mt-2 text-sm">Tap to Reveal</p>
                <div className="absolute inset-0 rounded-2xl border-2 border-blue-400 opacity-0 hover:opacity-100 transition-opacity animate-pulse" />
              </div>

              {/* BACK */}
              <div 
                className="absolute inset-0 backface-hidden bg-white rounded-2xl shadow-xl border border-slate-100 p-8 flex flex-col items-center text-center rotate-y-180"
                style={{ transform: "rotateY(180deg)" }}
              >
                <div className={`p-4 rounded-full bg-gradient-to-br ${alt.color} text-white mb-4 shadow-md`}>
                  {alt.icon}
                </div>
                
                <h3 className="text-2xl font-bold text-slate-800">{alt.title}</h3>
                <div className="text-sm font-semibold text-blue-500 mb-6 bg-blue-50 px-3 py-1 rounded-full">
                  {alt.subtitle}
                </div>

                <ul className="space-y-3 text-left w-full">
                  {alt.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-2 text-slate-600 text-sm">
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${alt.color}`} />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>

            </motion.div>
          </div>
        ))}
      </div>

    </motion.div>
  );
};
// --- SLIDE 5: PACADI EVALUATION CRITERIA ---
// --- SLIDE 5: PACADI EVALUATION CRITERIA (Clean Version) ---
// --- SLIDE 5: EVALUATION CRITERIA (Big Screen Version) ---
const EvaluationSlide = () => {
  const criteria = [
    { 
      id: 1,
      title: "Total Cost of Ownership", 
      desc: "Initial CAPEX + 5-year OPEX Considerations",
      icon: <Banknote className="text-emerald-500" />,
      color: "bg-emerald-500",
    },
    { 
      id: 2,
      title: "Risk of Disruption", 
      desc: "Impact on 24x7 clinical services & uptime",
      icon: <AlertOctagon className="text-red-500" />,
      color: "bg-red-500",
    },
    { 
      id: 3,
      title: "Ease of Implementation", 
      desc: "Data migration complexity & training needs",
      icon: <BarChart3 className="text-blue-500" />,
      color: "bg-blue-500",
    },
    { 
      id: 4,
      title: "Regulatory Compliance", 
      desc: "GST, NABH, & Indian Healthcare Laws",
      icon: <Scale className="text-orange-500" />,
      color: "bg-orange-500",
    },
    { 
      id: 5,
      title: "Clinical Mobility", 
      desc: "Support for tablets & mobile rounds",
      icon: <Smartphone className="text-purple-500" />,
      color: "bg-purple-500",
    },
    { 
      id: 6,
      title: "Future Readiness", 
      desc: "Scalability for AI & IoT expansion",
      icon: <Rocket className="text-pink-500" />,
      color: "bg-pink-500",
    },
  ];

  return (
    <motion.div {...pageTransition} className="h-full flex flex-col items-center justify-center p-6 relative z-10 w-full">
      
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-5xl font-extrabold text-slate-800 mb-4">Evaluation Metrics</h2>
        <div className="flex items-center justify-center gap-3 text-slate-500 text-xl font-mono">
          <span className="w-4 h-4 rounded-full bg-blue-500 animate-pulse"></span>
          SUCCESS FACTORS
        </div>
      </div>

      {/* The Grid - Now uses 90% of screen */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-[90%] max-w-[1800px]">
        {criteria.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-md border border-slate-100 flex flex-col gap-6 group hover:shadow-xl hover:scale-[1.01] transition-all"
          >
            <div className="flex items-center gap-6">
              {/* Big Icon */}
              <div className="p-4 bg-slate-50 rounded-2xl group-hover:scale-110 transition-transform shadow-sm">
                {React.cloneElement(item.icon, { size: 48 })}
              </div>
              
              {/* Big Text */}
              <div>
                <h3 className="font-bold text-slate-800 text-2xl mb-2 leading-tight">{item.title}</h3>
                <p className="text-lg text-slate-600 font-medium">{item.desc}</p>
              </div>
            </div>

            {/* Decorative Bar */}
            <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden relative">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.2, delay: idx * 0.1 + 0.3, ease: "easeOut" }}
                className={`h-full ${item.color} rounded-full relative`}
              >
                 <div className="absolute top-0 right-0 h-full w-20 bg-white/30 blur-[4px]"></div>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>

    </motion.div>
  );
};
// --- SLIDE 6: DETAILED ANALYSIS (Tabbed Interface) ---
// --- SLIDE 6: DETAILED ANALYSIS (Big Screen Version) ---
// --- SLIDE 6: DETAILED ANALYSIS (Aesthetic Glass Version) ---
const AnalysisSlide = () => {
  const [activeTab, setActiveTab] = useState("A1");

  const alternatives = {
    "A1": {
      title: "Alternative A1: Backbone Gen-2",
      subtitle: "Web Enterprise v15 (On-Premise Upgrade)",
      theme: "blue",
      gradient: "from-blue-600 to-indigo-600",
      shadow: "shadow-blue-500/30",
      data: [
        { label: "Total Cost", text: "Moderate one-time cost. Uses existing hardware. Low long-term OpEx.", icon: <Banknote /> },
        { label: "Risk of Disruption", text: "Very low. Same vendor, familiar workflows. Minimal downtime.", icon: <ShieldCheck /> },
        { label: "Implementation", text: "Simple migration. No major redesign. Fast staff adoption.", icon: <CheckCircle2 /> },
        { label: "Regulations", text: "Strong GST compliance via Tally. Data stays local (Data Localization safe).", icon: <Scale /> },
        { label: "Mobility", text: "Web-based access from any device. Solves desktop dependency.", icon: <Smartphone /> },
        { label: "Future Ready", text: "Supports AI & LIS integrations. Balanced modernization.", icon: <Rocket /> }
      ]
    },
    "A2": {
      title: "Alternative A2: Backbone Gen-3",
      subtitle: "BBonCloud (SaaS / Cloud Model)",
      theme: "cyan",
      gradient: "from-cyan-500 to-teal-500",
      shadow: "shadow-cyan-500/30",
      data: [
        { label: "Total Cost", text: "Low initial cost, but high monthly subscription (Continuous OpEx).", icon: <Banknote /> },
        { label: "Risk of Disruption", text: "Moderate. Dependent on internet stability & cloud uptime.", icon: <AlertTriangle /> },
        { label: "Implementation", text: "Requires training. Platform change. Vendor-controlled timeline.", icon: <Clock /> },
        { label: "Regulations", text: "Good compliance, but requires strict cloud data policy monitoring.", icon: <Scale /> },
        { label: "Mobility", text: "Excellent. Mobile apps for remote consults anywhere.", icon: <Smartphone /> },
        { label: "Future Ready", text: "Highly scalable infrastructure. API-friendly for aggressive expansion.", icon: <Cloud /> }
      ]
    },
    "A3": {
      title: "Alternative A3: Global ERP",
      subtitle: "SAP / Oracle (Complete Replacement)",
      theme: "purple",
      gradient: "from-purple-600 to-fuchsia-600",
      shadow: "shadow-purple-500/30",
      data: [
        { label: "Total Cost", text: "Extremely High. Expensive licenses & consulting. Not for non-profits.", icon: <Banknote /> },
        { label: "Risk of Disruption", text: "Very High. Complete replacement. Potential safety risks during shift.", icon: <AlertOctagon /> },
        { label: "Implementation", text: "Complex & slow. Requires total workflow redesign & massive retraining.", icon: <MonitorOff /> },
        { label: "Regulations", text: "Rigid global structures. Slow adaptation to Indian GST changes.", icon: <Scale /> },
        { label: "Mobility", text: "Advanced but expensive. Often sold as separate, complex modules.", icon: <Smartphone /> },
        { label: "Future Ready", text: "Enterprise-grade but overkill. Designed for multinational corps.", icon: <Rocket /> }
      ]
    }
  };

  const activeData = alternatives[activeTab];

  return (
    <motion.div {...pageTransition} className="h-full flex flex-col items-center justify-center p-4 relative z-10 w-full">
      
      {/* Animated Attractive Header */}
      <div className="text-center mb-10 relative">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-block mb-2 p-3 bg-white/50 rounded-2xl backdrop-blur-md shadow-sm border border-white/40"
        >
           <ScanSearch size={32} className="text-blue-600" />
        </motion.div>
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, type: "spring" }}
          className="text-5xl font-extrabold mb-2 bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 bg-clip-text text-transparent drop-shadow-sm"
        >
          Strategic Analysis Console
        </motion.h2>
        <p className="text-slate-500 text-xl font-medium">Select an alternative to activate detailed assessment</p>
      </div>

      {/* Glassmorphism TABS Navigation */}
      <div className="flex flex-wrap justify-center gap-6 mb-12 p-2 rounded-full relative z-20">
        {Object.keys(alternatives).map((key) => (
          <button
            key={key}
            onClick={(e) => { e.stopPropagation(); setActiveTab(key); }}
            className={`
              relative px-12 py-5 rounded-full text-xl font-bold transition-all duration-500 overflow-hidden group
              ${activeTab === key 
                ? `text-white shadow-[0_0_40px_rgba(0,0,0,0.2)] ${alternatives[key].shadow} border-opacity-50` 
                : 'text-slate-600 hover:text-slate-800 hover:bg-white/40 border-opacity-20'}
              border-2 border-white backdrop-blur-xl
            `}
          >
            {/* The Active Glass Glow Effect */}
            <div className={`absolute inset-0 transition-opacity duration-500 ${activeTab === key ? 'opacity-100' : 'opacity-0'}`}>
               <div className={`absolute inset-0 bg-gradient-to-br ${alternatives[key].gradient} opacity-90`}></div>
               {/* Subtle diagonal shine animation */}
               <div className="absolute top-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 animate-[shimmer_3s_infinite]"></div>
            </div>

            {/* Tab Text */}
            <span className="relative z-10 drop-shadow-sm">{key}</span>
          </button>
        ))}
      </div>

      {/* CONTENT AREA (Deep Glass Effect) */}
      <AnimatePresence mode='wait'>
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 40, scale: 0.96, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -30, scale: 0.96, filter: "blur(10px)" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} // Nice snappy spring curve
          className="w-[92%] max-w-[1800px]"
        >
          {/* Dynamic Header */}
          <div className={`text-center mb-8 p-6 rounded-3xl bg-white/40 backdrop-blur-xl border-2 border-${activeData.theme}-200/50 shadow-lg relative overflow-hidden`}>
             <div className={`absolute inset-0 bg-gradient-to-r ${activeData.gradient} opacity-5`}></div>
             <h3 className="text-4xl font-extrabold text-slate-800 mb-2 relative">{activeData.title}</h3>
             <p className={`text-${activeData.theme}-700 text-2xl font-bold relative`}>{activeData.subtitle}</p>
          </div>

          {/* Grid of Data Points */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeData.data.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08 + 0.2 }}
                whileHover={{ y: -8, scale: 1.02, boxShadow: "0 20px 30px -10px rgba(0,0,0,0.1)" }}
                className="bg-white/70 backdrop-blur-[12px] p-6 rounded-2xl border-2 border-white/60 shadow-md flex gap-5 items-start group transition-all duration-300"
              >
                {/* Scaled Up Icons with glow */}
                <div className={`
                  p-4 rounded-2xl bg-gradient-to-br from-white to-${activeData.theme}-50 
                  text-${activeData.theme}-600 shadow-inner border border-${activeData.theme}-100
                  group-hover:scale-110 transition-transform duration-300
                `}>
                  {React.cloneElement(item.icon, { size: 36 })} 
                </div>
                
                {/* Text */}
                <div>
                  <h4 className="font-bold text-slate-800 text-xl mb-2">{item.label}</h4>
                  <p className="text-lg text-slate-600 leading-snug font-medium">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
};
// --- SLIDE 7: WEIGHTAGE MATRIX (Big Screen Version) ---
// --- SLIDE 7: WEIGHTAGE MATRIX (Balanced Size) ---
// --- SLIDE 7: WEIGHTAGE MATRIX (Compact Fit) ---
const WeightageSlide = () => {
  const data = [
    { 
      criteria: "Risk of Disruption", weight: 25, 
      reason: "Patient safety is non-negotiable (24×7 ops).",
      color: "bg-red-500", text: "text-red-600", bg: "bg-red-50"
    },
    { 
      criteria: "Total Cost of Ownership", weight: 20, 
      reason: "Strict budget control for capital & recurring expenses.",
      color: "bg-emerald-500", text: "text-emerald-600", bg: "bg-emerald-50"
    },
    { 
      criteria: "Ease of Implementation", weight: 15, 
      reason: "Faster setup reduces staff resistance & operational stress.",
      color: "bg-blue-500", text: "text-blue-600", bg: "bg-blue-50"
    },
    { 
      criteria: "Regulatory Compliance", weight: 15, 
      reason: "Must adapt quickly to frequent GST & Healthcare laws.",
      color: "bg-orange-500", text: "text-orange-600", bg: "bg-orange-50"
    },
    { 
      criteria: "Clinical Mobility", weight: 15, 
      reason: "Direct impact on doctor efficiency and patient care quality.",
      color: "bg-purple-500", text: "text-purple-600", bg: "bg-purple-50"
    },
    { 
      criteria: "Future Readiness", weight: 10, 
      reason: "Important, but secondary to immediate safety & cost.",
      color: "bg-cyan-500", text: "text-cyan-600", bg: "bg-cyan-50"
    },
  ];

  return (
    <motion.div {...pageTransition} className="h-full flex flex-col items-center justify-center p-2 relative z-10 w-full">
      
      <div className="text-center mb-6">
        <h2 className="text-3xl font-extrabold text-slate-800 mb-1">Decision Weights</h2>
        <p className="text-base text-slate-500">Prioritization Logic</p>
      </div>

      {/* Reduced width to 80% and gap to 3 for better fit */}
      <div className="flex flex-col gap-3 w-[85%] max-w-[1200px]">
        {data.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="flex items-center gap-4 bg-white/90 backdrop-blur-md p-3 pr-4 rounded-xl shadow-sm border border-slate-100 hover:scale-[1.01] transition-all"
          >
            {/* Smaller Circle (w-14) */}
            <div className={`${item.bg} ${item.text} w-14 h-14 rounded-xl flex items-center justify-center shrink-0 shadow-inner`}>
              <span className="text-xl font-black">{item.weight}%</span>
            </div>

            <div className="flex-1">
              <div className="flex justify-between items-end mb-1">
                <h3 className="text-lg font-bold text-slate-800">{item.criteria}</h3>
              </div>
              
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(item.weight / 25) * 100}%` }}
                  transition={{ duration: 1, delay: idx * 0.1 + 0.3 }}
                  className={`h-full ${item.color}`}
                />
              </div>
            </div>

            {/* Compact Text */}
            <div className="w-[45%] pl-4 border-l-2 border-slate-100">
              <p className="text-sm text-slate-600 font-medium leading-tight">
                {item.reason}
              </p>
            </div>

          </motion.div>
        ))}

        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
          className="flex justify-end mt-1 pr-2"
        >
          <div className="text-slate-400 font-mono text-xs">TOTAL: 100%</div>
        </motion.div>
      </div>
    </motion.div>
  );
};
// --- SLIDE 8: COMPARISON MATRIX (Winner Takes All) ---
// --- SLIDE 8: COMPARISON MATRIX (Compact Fit) ---
const ComparisonSlide = () => {
  const rows = [
    { label: "Risk of Clinical Disruption", scores: [5, 3, 1] },
    { label: "Total Cost of Ownership", scores: [4, 3, 1] },
    { label: "Ease of Implementation", scores: [5, 3, 1] },
    { label: "Indian Regulatory Fit", scores: [5, 4, 2] },
    { label: "Clinical Mobility", scores: [4, 5, 4] },
    { label: "Future Readiness", scores: [4, 5, 5] },
  ];

  const getStatus = (rowScores, myScore) => {
    const maxScore = Math.max(...rowScores);
    return myScore === maxScore ? "winner" : "loser";
  };

  return (
    <motion.div {...pageTransition} className="h-full flex flex-col items-center justify-center p-2 relative z-10 w-full">
      
      <div className="text-center mb-6">
        <h2 className="text-3xl font-extrabold text-slate-800 mb-1">Final Comparison</h2>
        <p className="text-base text-slate-500">Benchmarking Alternatives</p>
      </div>

      <div className="w-[90%] max-w-[1200px] bg-white/60 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 overflow-hidden">
        
        {/* Compact Header */}
        <div className="grid grid-cols-4 bg-slate-50/80 border-b border-slate-200 p-4">
          <div className="text-sm font-bold text-slate-400 uppercase tracking-wider flex items-center">Criteria</div>
          <div className="text-center leading-tight">
            <div className="text-xl font-black text-blue-600">A1</div>
            <div className="text-xs font-bold text-blue-400">Gen-2 Web</div>
          </div>
          <div className="text-center leading-tight">
            <div className="text-xl font-black text-cyan-600">A2</div>
            <div className="text-xs font-bold text-cyan-400">Cloud SaaS</div>
          </div>
          <div className="text-center leading-tight">
            <div className="text-xl font-black text-purple-600">A3</div>
            <div className="text-xs font-bold text-purple-400">Global ERP</div>
          </div>
        </div>

        {/* Compact Rows */}
        <div className="flex flex-col">
          {rows.map((row, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="grid grid-cols-4 p-3 items-center border-b border-slate-100 last:border-0 hover:bg-white/80 transition-colors"
            >
              <div className="text-base font-bold text-slate-700 pr-2 leading-tight">{row.label}</div>
              <div className="flex justify-center"><ScoreIndicator status={getStatus(row.scores, row.scores[0])} /></div>
              <div className="flex justify-center"><ScoreIndicator status={getStatus(row.scores, row.scores[1])} /></div>
              <div className="flex justify-center"><ScoreIndicator status={getStatus(row.scores, row.scores[2])} /></div>
            </motion.div>
          ))}
        </div>

        {/* Compact Footer */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }}
          className="bg-slate-900 p-4 flex items-center justify-between text-white"
        >
          <div className="flex items-center gap-2">
            
             <Trophy className="text-yellow-400" size={20} />
             <span className="text-sm font-bold">WINNER:</span>
          </div>
          <div className="text-lg font-black tracking-widest text-blue-400">ALTERNATIVE A1</div>
        </motion.div>

      </div>
    </motion.div>
  );
};

// Smaller Score Indicator
const ScoreIndicator = ({ status }) => {
  return status === "winner" ? (
    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center shadow-sm">
      <Check size={20} className="text-green-600 stroke-[3px]" />
    </motion.div>
  ) : (
    <div className="w-8 h-8 flex items-center justify-center opacity-20 grayscale">
       <X size={20} className="text-red-400" />
    </div>
  );
};
// --- SLIDE 9: IMPLEMENTATION ROADMAP (Interactive Timeline) ---
const RoadmapSlide = () => {
  const [activeMonth, setActiveMonth] = useState(0);

  const phases = [
    {
      month: "Month 1",
      title: "Infrastructure & Readiness",
      icon: <Server className="text-blue-500" />,
      focus: "Hardware & Network",
      tasks: [
        "Direct cutover (plunge)",
        "In that we are shifting to Version 15 of Backbone (HMS). Training for internal staff.",
        "On a fixed go-live date, the old Backbone HMS version is completely switched off, and Version 15 becomes the only live system for all hospital operations.",
        
        
      ]
    },
    {
      month: "Month 2",
      title: "Deployment & Data Migration",
      icon: <Database className="text-cyan-500" />,
      focus: "Installation & Master Data",
      tasks: [
        " Pilot Implementation",
        "Where we test our application (Mobile app) with customers for smoother process throughout their business process",
        "Pilot implementation is a controlled deployment where the mobile application is released to a small, selected group of real customers to test the app across end-to-end business processes before a full-scale rollout",
        
      ]
    },
    {
      month: "Month 3",
      title: "Parallel Run & Validation",
      icon: <Activity className="text-emerald-500" />,
      focus: "Testing & Feedback",
      tasks: [
        "Run v12 and v15 in parallel (Twin-Run)",
        "Compare Billing totals & Lab reports",
        "Collect clinical feedback on usability",
        "Resolve workflow gaps & config issues",
        "Formal sign-off from Department Heads"
      ]
    },
    {
      month: "Month 4",
      title: "Training & Change Mgmt",
      icon: <GraduationCap className="text-purple-500" />,
      focus: "People & Adoption",
      tasks: [
        "Role-based training (Doctors, Nurses, Billing)",
        "Focus on Web Access & Mobility features",
        "Train Residents/Interns (Primary users)",
        "Distribute Quick-Ref Manuals & SOPs",
        "Establish Helpdesk & Escalation matrix"
      ]
    },
    {
      month: "Month 5",
      title: "Phased Go-Live",
      icon: <Rocket className="text-orange-500" />,
      focus: "Live Rollout",
      tasks: [
        "Execute Go-Live during low-load periods",
        "Phased Rollout: OPD → IPD → Critical Care",
        "Monitor Response Time & Error Rates",
        "24×7 On-site Vendor & IT Support",
        "Keep Rollback mechanisms active"
      ]
    },
    {
      month: "Month 6",
      title: "Optimization",
      icon: <Settings className="text-pink-500" />,
      focus: "Future Enablement",
      tasks: [
        "Fine-tune workflows based on usage data",
        "Enable Voice-to-Text & Mobile Dashboards",
        "Strengthen AI Integrations (Radiology)",
        "Post-implementation Audit & Compliance",
        "Define roadmap for future upgrades"
      ]
    }
  ];

  return (
    <motion.div {...pageTransition} className="h-full flex flex-col items-center justify-center p-4 relative z-10 w-full">
      
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-4xl font-extrabold text-slate-800 mb-2">Implementation Roadmap</h2>
        <div className="inline-flex items-center gap-2 bg-blue-50 px-4 py-1 rounded-full text-blue-600 font-bold border border-blue-100">
          <Clock size={18} />
          <span>Total Duration: 6 Months</span>
        </div>
      </div>

      <div className="flex w-[95%] max-w-[1600px] gap-8 h-[60vh]">
        
        {/* LEFT SIDE: Navigation Timeline */}
        <div className="w-1/3 flex flex-col justify-between relative">
          {/* The Vertical Line */}
          <div className="absolute left-8 top-4 bottom-4 w-1 bg-slate-200 rounded-full -z-10" />

          {phases.map((phase, idx) => (
            <button
              key={idx}
              onClick={(e) => { e.stopPropagation(); setActiveMonth(idx); }}
              className={`
                group flex items-center gap-6 p-4 rounded-xl text-left transition-all duration-300 w-full
                ${activeMonth === idx ? 'bg-white shadow-lg scale-105 border border-blue-100' : 'hover:bg-white/50'}
              `}
            >
              {/* The "Dot" on the timeline */}
              <div className={`
                w-16 h-16 rounded-full flex items-center justify-center shrink-0 border-4 transition-all z-10
                ${activeMonth === idx ? 'bg-white border-blue-500 shadow-md scale-110' : 'bg-slate-100 border-white text-slate-400'}
              `}>
                <span className="text-sm font-bold">{phase.month}</span>
              </div>

              {/* Text Label */}
              <div>
                <h3 className={`font-bold text-lg ${activeMonth === idx ? 'text-slate-800' : 'text-slate-500'}`}>
                  {phase.title}
                </h3>
              </div>
            </button>
          ))}
        </div>

        {/* RIGHT SIDE: The Detail Card (Animated) */}
        <div className="w-2/3 relative">
          <AnimatePresence mode='wait'>
            <motion.div
              key={activeMonth}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="absolute inset-0 bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/60 p-10 flex flex-col justify-center overflow-hidden"
            >
              {/* Decorative Background Icon */}
              <div className="absolute -right-10 -bottom-10 opacity-5 transform rotate-12">
                {React.cloneElement(phases[activeMonth].icon, { size: 400 })}
              </div>

              {/* Content Header */}
              <div className="flex items-center gap-6 mb-8">
                <div className="p-5 bg-slate-50 rounded-2xl shadow-inner">
                  {React.cloneElement(phases[activeMonth].icon, { size: 48 })}
                </div>
                <div>
                  <h3 className="text-4xl font-extrabold text-slate-800">{phases[activeMonth].title}</h3>
                  <div className="text-xl font-semibold text-blue-500 mt-1 uppercase tracking-wider">
                    Focus: {phases[activeMonth].focus}
                  </div>
                </div>
              </div>

              {/* Task List */}
              <div className="space-y-4 relative z-10">
                {phases[activeMonth].tasks.map((task, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 + 0.2 }} // Stagger effect
                    className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                      <CheckSquare size={14} className="text-green-600" />
                    </div>
                    <span className="text-xl text-slate-600 font-medium">{task}</span>
                  </motion.div>
                ))}
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </motion.div>
  );
};

// --- SLIDE 10: CONCLUSION (Strategic Synthesis) ---
const ConclusionSlide = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemLeft = {
    hidden: { opacity: 0, x: -50 },
    show: { opacity: 1, x: 0, transition: { type: "spring", damping: 12 } }
  };

  const itemRight = {
    hidden: { opacity: 0, x: 50 },
    show: { opacity: 1, x: 0, transition: { type: "spring", damping: 12 } }
  };

  return (
    <motion.div {...pageTransition} className="h-full flex flex-col items-center justify-center p-4 relative z-10 w-full">
      
      {/* Header */}
      <div className="text-center mb-10">
        <motion.div
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5, type: "spring" }}
          className="inline-block p-3 bg-blue-100 rounded-full text-blue-600 mb-4 shadow-sm"
        >
          <Lightbulb size={32} className="animate-pulse" />
        </motion.div>
        <h2 className="text-5xl font-extrabold text-slate-800 mb-2">Conclusion</h2>
        <p className="text-xl text-slate-500">The Path to Smarter Healthcare</p>
      </div>

      {/* MAIN CONTENT: SPLIT LAYOUT */}
      <motion.div 
        variants={container} initial="hidden" animate="show"
        className="flex flex-col md:flex-row gap-8 w-[90%] max-w-[1400px] items-stretch"
      >
        
        {/* --- LEFT COLUMN: THE REALITY CHECK (Challenges) --- */}
        <div className="flex-1 flex flex-col gap-4">
          <h3 className="text-xl font-bold text-slate-700 mb-2 uppercase tracking-wider text-center md:text-left">Current Landscape</h3>
          
          {/* Point 1: Foundation */}
          <motion.div variants={itemLeft} className="bg-white/80 backdrop-blur p-5 rounded-xl border-l-4 border-blue-400 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-blue-50 text-blue-500 rounded-lg"><Clock size={24} /></div>
            <p className="text-lg text-slate-700 font-medium">Strong HIS is the bedrock of 24×7 healthcare operations.</p>
          </motion.div>

          {/* Point 2: The Bottleneck */}
          <motion.div variants={itemLeft} className="bg-white/80 backdrop-blur p-5 rounded-xl border-l-4 border-orange-400 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-orange-50 text-orange-500 rounded-lg"><Hand size={24} /></div>
            <p className="text-lg text-slate-700 font-medium">Manual dependency currently limits digital capabilities.</p>
          </motion.div>

          {/* Point 3: The Insight */}
          <motion.div variants={itemLeft} className="bg-white/80 backdrop-blur p-5 rounded-xl border-l-4 border-red-400 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-red-50 text-red-500 rounded-lg"><Puzzle size={24} /></div>
            <p className="text-lg font-bold text-slate-800">Core issue lies in <span className="underline decoration-red-300">system usage</span>, not system availability.</p>
          </motion.div>
        </div>


        {/* --- RIGHT COLUMN: THE STRATEGIC PATH (Solution & Future) --- */}
        <div className="flex-1 flex flex-col gap-4 mt-8 md:mt-0 relative">
          {/* Glowing Background Effect for the solution side */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 blur-3xl -z-10 rounded-full"></div>
          
          <h3 className="text-xl font-bold text-blue-700 mb-2 uppercase tracking-wider text-center md:text-left">Strategic Imperative</h3>

          {/* Point 4: The Solution (A1) */}
          <motion.div variants={itemRight} className="bg-gradient-to-r from-blue-50 to-white backdrop-blur p-6 rounded-2xl border-2 border-blue-200 shadow-md flex items-center gap-5 relative overflow-hidden group">
            <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-blue-100/50 to-transparent skew-x-12 group-hover:translate-x-full transition-transform duration-700"></div>
            <div className="p-4 bg-blue-500 text-white rounded-xl shadow-lg"><TrendingUp size={32} /></div>
            <div>
              <h4 className="text-xl font-bold text-blue-800 mb-1">The Recommendation</h4>
              <p className="text-lg text-slate-700 leading-tight">Enhancing the existing HMS (Alternative A1) is the most <span className="font-bold">cost-effective and low-risk</span> path.</p>
            </div>
          </motion.div>

          {/* Point 5: The High Note (Future) */}
          <motion.div 
            variants={itemRight} 
            className="flex-1 bg-gradient-to-br from-indigo-600 to-purple-600 p-8 rounded-3xl shadow-2xl text-white flex flex-col justify-center items-center text-center relative overflow-hidden"
          >
            {/* Pulsing brain effect */}
            <div className="absolute inset-0 bg-indigo-500 animate-pulse opacity-20"></div>
            <BrainCircuit size={64} className="mb-4 text-indigo-200 relative z-10" />
            <h4 className="text-3xl font-extrabold mb-3 relative z-10">The Future State</h4>
            <p className="text-xl font-medium leading-relaxed text-indigo-100 relative z-10">
              Unlocking <span className="text-white font-bold">Automation & Analytics</span> for truly efficient, data-driven healthcare delivery.
            </p>
          </motion.div>
        </div>

      </motion.div>

      {/* Final Closing Statement */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.5, duration: 1 }}
        className="mt-12 text-center"
      >
        <p className="text-2xl text-slate-600 font-light italic">
          "The goal is not just a better system, but better care through smarter system usage."
        </p>
        <div className="mt-6 text-slate-400 text-sm uppercase tracking-widest">Thank You</div>
      </motion.div>

    </motion.div>
  );
};
// --- MAIN APP CONTROLLER ---
function App() {
  const [slide, setSlide] = useState(0);
  const slides = [<WelcomeSlide1 />,<WelcomeSlide />, <CurrentSystemsSlide />, <ProblemSlide />,<AlternativesSlide />,<EvaluationSlide />,<AnalysisSlide />,<WeightageSlide />,<ComparisonSlide />,<RoadmapSlide />,<ConclusionSlide />];

  const nextSlide = () => setSlide((curr) => (curr + 1 < slides.length ? curr + 1 : curr));
  const prevSlide = () => setSlide((curr) => (curr - 1 >= 0 ? curr - 1 : curr));

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleScreenClick = (e) => {
    const screenWidth = window.innerWidth;
    if (e.clientX > screenWidth / 2) nextSlide();
    else prevSlide();
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden cursor-pointer font-sans" onClick={handleScreenClick}>
      
      {/* THE NEW BACKGROUND LAYER */}
      <BioBackground />

      <AnimatePresence mode='wait'>
        <div key={slide} className="w-full h-full">
          {slides[slide]}
        </div>
      </AnimatePresence>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 h-1.5 bg-gradient-to-r from-blue-400 to-teal-400 transition-all duration-500" 
           style={{ width: `${((slide + 1) / slides.length) * 100}%` }} />
    </div>
  );
}

export default App;
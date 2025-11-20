import React, { useRef, useEffect, useState } from 'react';
import { Navigation } from './components/Navigation';
import { SocialGenerator } from './components/SocialGenerator';
import { ArrowRight, ArrowUpRight, Star, Hexagon, Sparkles, Zap, Mail, MapPin, Instagram, Linkedin, Twitter, Globe, Layers, Play, Send } from 'lucide-react';
import { CaseStudy, Client, ServiceItem, StatItem } from './types';

const caseStudies: CaseStudy[] = [
  {
    id: 1,
    client: "Oud & Musk Co.",
    title: "Scent of Heritage",
    // Abstract dark perfume/smoke shot
    image: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=2070&auto=format&fit=crop",
    category: "Rebranding"
  },
  {
    id: 2,
    client: "The Majlis Cafe",
    title: "Modern Gatherings",
    // Architectural interior, warm lighting
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop",
    category: "Social Strategy"
  },
  {
    id: 3,
    client: "Dune Kinetics",
    title: "Desert Speed",
    // Cinematic desert landscape
    image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?q=80&w=2070&auto=format&fit=crop",
    category: "Motion Design"
  },
  {
    id: 4,
    client: "Urban Abaya",
    title: "Modest Future",
    // High fashion editorial
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop",
    category: "Campaign"
  }
];

const clients: Client[] = [
  { name: "Ghaf Tree", role: "Art Direction", description: "Visual identity", icon: "G" },
  { name: "Falcon", role: "B2B Social", description: "Logistics", icon: "F" },
  { name: "Pearl", role: "Heritage", description: "Storytelling", icon: "P" },
  { name: "SandScript", role: "Publishing", description: "Magazine", icon: "S" },
  { name: "Oasis", role: "Real Estate", description: "Luxury", icon: "O" },
];

const services: ServiceItem[] = [
  {
    id: '01',
    title: "Cultural Translation",
    description: "We don't just translate language; we translate vibes. Making your brand speak 'Khaleeji' naturally without losing its global appeal.",
    tags: ["Localization", "Dialect Copy", "Heritage"]
  },
  {
    id: '02',
    title: "Boutique Production",
    description: "High-end visual storytelling. From the dunes of Liwa to the skyscrapers of DIFC, we shoot content that stops the scroll.",
    tags: ["Photography", "Cinematography", "Drone"]
  },
  {
    id: '03',
    title: "Community Majlis",
    description: "Building digital communities that actually engage. We manage the conversation so you don't have to.",
    tags: ["Community Management", "Engagement", "Events"]
  },
];

const stats: StatItem[] = [
  { value: "35+", label: "Active Clients" },
  { value: "100%", label: "Regional" },
  { value: "24/7", label: "Support" },
];

// Data for the interactive stack section
const stackItems = [
  { 
    id: 1, 
    word: "Raw", 
    image: "https://images.unsplash.com/photo-1536566482680-fca31930a0bd?q=80&w=1974&auto=format&fit=crop", // Dark Abstract Texture (No people)
    color: "text-white"
  },
  { 
    id: 2, 
    word: "Real", 
    image: "https://images.unsplash.com/photo-1589118949245-7d38baf380d6?q=80&w=2070&auto=format&fit=crop", // Authentic Texture
    color: "text-white"
  },
  { 
    id: 3, 
    word: "Rare", 
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1964&auto=format&fit=crop", // Abstract/Art
    color: "text-brand-red"
  }
];

const App: React.FC = () => {
  // State for the "The Stack" interactive section
  const [activeStackItem, setActiveStackItem] = useState<number | null>(null);
  const imageOverlayRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // State for Footer Animation
  const [footerHovered, setFooterHovered] = useState(false);
  const footerRef = useRef<HTMLElement>(null);
  const footerImageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Logic for "Raw Real Rare" section
    const section = sectionRef.current;
    const overlay = imageOverlayRef.current;

    const handleStackMove = (e: MouseEvent) => {
      if (overlay && section) {
        const rect = section.getBoundingClientRect();
        const x = e.clientX; // relative to viewport
        const y = e.clientY; // relative to viewport
        overlay.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      }
    };

    // Logic for Footer "Let's Talk" section
    const footer = footerRef.current;
    const footerImg = footerImageRef.current;

    const handleFooterMove = (e: MouseEvent) => {
        if (footerImg && footer) {
            // Simple follow cursor logic relative to viewport
             footerImg.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
        }
    };

    if (section) section.addEventListener('mousemove', handleStackMove);
    if (footer) footer.addEventListener('mousemove', handleFooterMove);

    return () => {
      if (section) section.removeEventListener('mousemove', handleStackMove);
      if (footer) footer.removeEventListener('mousemove', handleFooterMove);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden font-sans selection:bg-brand-red selection:text-white">
      <Navigation />

      {/* === HERO SECTION === */}
      <header className="relative min-h-screen pt-32 pb-10 px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center lg:items-end">
        {/* Left: Typography */}
        <div className="lg:col-span-8 h-full flex flex-col justify-center items-center lg:items-start text-center lg:text-left relative z-10 lg:pl-10">
           <div className="mb-8 inline-flex items-center gap-3 bg-zinc-900/50 px-4 py-2 rounded-full border border-white/10 backdrop-blur-md">
              <span className="w-2 h-2 bg-brand-red rounded-full animate-pulse"></span>
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-gray-300">Dubai • Riyadh • Doha</span>
           </div>
           
           <h1 className="text-[15vw] lg:text-[9vw] font-display uppercase leading-[0.85] lg:leading-[0.8] tracking-tighter mb-8 text-white mix-blend-exclusion">
              Social<br/>
              <span className="text-transparent text-stroke opacity-50">Born &</span><br/>
              Bred.
           </h1>

           <p className="text-lg md:text-2xl text-gray-400 max-w-xl font-light leading-relaxed mb-12 px-4 lg:px-0 lg:border-l-2 lg:border-brand-red/50 lg:pl-6">
              The boutique creative house bridging the gap between <span className="text-white font-medium">Global Standards</span> and <span className="text-white font-medium">Local Culture</span>.
           </p>

           <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-4 px-4 lg:px-0">
              <a href="#work" className="group relative w-full sm:w-auto text-center px-8 py-4 bg-white text-black rounded-lg font-bold uppercase tracking-widest overflow-hidden">
                <span className="relative z-10 group-hover:text-white transition-colors duration-300">View Work</span>
                <div className="absolute inset-0 bg-brand-red transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
              </a>
              <a href="#contact" className="w-full sm:w-auto text-center px-8 py-4 border border-white/20 rounded-lg font-bold uppercase tracking-widest hover:bg-white/10 transition-all text-white">
                Contact Us
              </a>
           </div>
        </div>

        {/* Right: Visual Abstract Card (Hidden on Mobile, visible Desktop) */}
        <div className="hidden lg:flex lg:col-span-4 h-[80vh] bg-zinc-900/50 rounded-t-[40px] rounded-b-lg border-t border-x border-white/10 relative overflow-hidden flex-col justify-between p-8">
           <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518553636345-92f6df39636d?q=80&w=1944&auto=format&fit=crop')] bg-cover bg-center opacity-40 grayscale mix-blend-luminosity hover:scale-105 transition-transform duration-[20s]"></div>
           <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0a]/50 to-[#0a0a0a]"></div>
           
           <div className="relative z-10 flex justify-end">
              <Hexagon className="text-white w-12 h-12 animate-spin-slow" strokeWidth={1}/>
           </div>
           
           <div className="relative z-10">
              <h3 className="font-display text-4xl uppercase text-white mb-2">The<br/>Majlis</h3>
              <p className="text-xs text-gray-400 uppercase tracking-widest">Digital Hospitality</p>
           </div>
        </div>
      </header>

      {/* === TICKER STRIP === */}
      <div className="border-y border-white/10 bg-black py-4 overflow-hidden relative z-20">
         <div className="animate-marquee whitespace-nowrap flex gap-16 text-zinc-500 font-display uppercase text-2xl tracking-widest opacity-50">
            <span>• Strategy • Content • Production • Social •</span>
            <span>• Strategy • Content • Production • Social •</span>
            <span>• Strategy • Content • Production • Social •</span>
            <span>• Strategy • Content • Production • Social •</span>
         </div>
      </div>

      {/* === WHO WE ARE (Original Section) === */}
      <section id="agency" className="py-24 md:py-32 px-6 container mx-auto">
         <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div className="text-center md:text-left">
               <span className="block text-brand-red font-bold uppercase tracking-widest text-xs mb-6">Who We Are</span>
               <h2 className="text-5xl md:text-7xl font-display uppercase leading-[0.9]">
                  Not just translating words. Translating <span className="italic text-zinc-500">Vibes</span>.
               </h2>
            </div>
            <div className="pt-4 md:pl-10 text-center md:text-left">
               <p className="text-lg md:text-xl text-gray-400 leading-relaxed mb-12">
                  We are a small team of storytellers based in Dubai Design District. We understand that talking to an audience in Riyadh is different from Doha. We craft bespoke social strategies that feel authentic, premium, and locally rooted.
               </p>
               <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-6">
                  {stats.map((stat, idx) => (
                     <div key={idx} className="border-t pt-4 md:border-t-0 md:pt-0 md:border-l border-white/20 md:pl-6 flex flex-col items-center md:items-start">
                        <div className="text-3xl font-display text-white">{stat.value}</div>
                        <div className="text-xs text-gray-500 uppercase tracking-widest mt-1">{stat.label}</div>
                     </div>
                  ))}
               </div>
            </div>
         </div>
      </section>

      {/* === THE METHOD (Text Heavy / Statement) === */}
      <section className="py-24 bg-zinc-900/10 border-y border-white/5">
         <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
                <div className="md:col-span-7 text-center md:text-left">
                    <h2 className="text-4xl md:text-6xl font-display uppercase leading-none mb-8">
                        Data Meets <br/>
                        <span className="text-transparent text-stroke">Instinct.</span>
                    </h2>
                    <p className="text-gray-400 text-lg font-light leading-relaxed max-w-2xl mx-auto md:mx-0">
                        Algorithms are great, but they don't have a pulse. We combine deep social analytics with raw creative intuition to build campaigns that don't just reach people—they move them.
                    </p>
                </div>
                <div className="md:col-span-5 space-y-6">
                    {[
                        { title: "Discovery", desc: "Deep dive into niche subcultures." },
                        { title: "Creation", desc: "High-fidelity production at speed." },
                        { title: "Amplification", desc: "Strategic distribution across channels." }
                    ].map((step, i) => (
                        <div key={i} className="flex items-center gap-6 p-6 bg-black/40 border border-white/5 rounded-xl hover:border-brand-red/30 transition-colors group">
                            <div className="text-2xl font-display text-zinc-600 group-hover:text-brand-red transition-colors">0{i+1}</div>
                            <div>
                                <h4 className="text-lg font-bold uppercase">{step.title}</h4>
                                <p className="text-sm text-gray-500">{step.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
         </div>
      </section>

      {/* === NEW SECTION: THE STACK (Interactive) === */}
      <section 
        ref={sectionRef}
        className="py-32 bg-[#050505] overflow-hidden relative cursor-none"
        onMouseLeave={() => setActiveStackItem(null)}
      >
         {/* Floating Image Layer */}
         <div 
            ref={imageOverlayRef}
            className="fixed w-[300px] h-[400px] pointer-events-none z-20 transition-opacity duration-300 mix-blend-difference hidden md:block left-0 top-0"
            style={{ 
               opacity: activeStackItem ? 1 : 0
            }}
         >
            {stackItems.map((item) => (
               <img 
                  key={item.id}
                  src={item.image} 
                  className={`absolute inset-0 w-full h-full object-cover rounded-lg transition-all duration-300 ease-out ${activeStackItem === item.id ? 'opacity-100 scale-100' : 'opacity-0 scale-110'}`}
                  alt=""
               />
            ))}
         </div>

         <div className="container mx-auto px-6 relative z-30">
            <div className="flex flex-col font-display uppercase text-[13vw] leading-[0.75] tracking-tighter text-center md:text-left">
               {stackItems.map((item) => (
                  <div 
                     key={item.id}
                     className={`relative transition-all duration-500 ease-out ${activeStackItem && activeStackItem !== item.id ? 'opacity-20 blur-sm scale-95' : 'opacity-100 scale-100'}`}
                     onMouseEnter={() => setActiveStackItem(item.id)}
                  >
                     <div className={`flex items-center gap-4 justify-center md:justify-start ${item.id === 2 ? 'md:pl-[10vw]' : item.id === 3 ? 'md:pl-[20vw]' : ''}`}>
                        <span 
                           className={`
                              transition-all duration-300
                              ${activeStackItem === item.id ? item.color : 'text-transparent text-stroke'}
                           `}
                        >
                           {item.word}
                        </span>
                        {/* Red dash line only appears on hover */}
                        <span className={`hidden md:block h-2 bg-brand-red transition-all duration-500 ease-out origin-left ${activeStackItem === item.id ? 'w-32 opacity-100' : 'w-0 opacity-0'}`}></span>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* === THE VISUAL TRILOGY (Visual Break) === */}
      <section className="grid grid-cols-1 md:grid-cols-3 h-auto md:h-[70vh]">
         {/* Panel 1 */}
         <div className="relative h-[50vh] md:h-full group overflow-hidden border-b md:border-b-0 md:border-r border-white/10">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1565058221602-62773b67741d?q=80&w=1974&auto=format&fit=crop')] bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-700 opacity-60 group-hover:opacity-100 group-hover:scale-110"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-8 z-10">
               <div className="text-brand-red mb-2"><Zap size={20}/></div>
               <h3 className="text-3xl font-display uppercase text-white">The Pulse</h3>
               <p className="text-sm text-gray-400 mt-2 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0 duration-500">Always on. Always moving.</p>
            </div>
         </div>
         {/* Panel 2 */}
         <div className="relative h-[50vh] md:h-full group overflow-hidden border-b md:border-b-0 md:border-r border-white/10">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518416177382-75200302751c?q=80&w=2054&auto=format&fit=crop')] bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-700 opacity-60 group-hover:opacity-100 group-hover:scale-110"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-8 z-10">
               <div className="text-brand-red mb-2"><Layers size={20}/></div>
               <h3 className="text-3xl font-display uppercase text-white">The Roots</h3>
               <p className="text-sm text-gray-400 mt-2 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0 duration-500">Deeply grounded in culture.</p>
            </div>
         </div>
         {/* Panel 3 */}
         <div className="relative h-[50vh] md:h-full group overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop')] bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-700 opacity-60 group-hover:opacity-100 group-hover:scale-110"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-8 z-10">
               <div className="text-brand-red mb-2"><Star size={20}/></div>
               <h3 className="text-3xl font-display uppercase text-white">The Future</h3>
               <p className="text-sm text-gray-400 mt-2 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0 duration-500">Setting the new standard.</p>
            </div>
         </div>
      </section>

      {/* === WORK SECTION: Bento Grid Layout === */}
      <section id="work" className="py-20 px-6 bg-zinc-900/20">
         <div className="container mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 border-b border-white/10 pb-6 text-center md:text-left">
               <h2 className="text-6xl md:text-8xl font-display uppercase text-white mb-4 md:mb-0">Selected<br/>Work</h2>
               <a href="#" className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:text-brand-red transition-colors">
                  Full Archive <ArrowRight size={16} />
               </a>
            </div>

            {/* Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-auto md:h-[800px]">
               
               {/* Large Main Item */}
               <div className="md:col-span-2 md:row-span-2 relative group rounded-3xl overflow-hidden bg-zinc-900 min-h-[400px]">
                  <img src={caseStudies[0].image} alt={caseStudies[0].title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 group-hover:opacity-60 opacity-80" />
                  <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 bg-gradient-to-t from-black/90 to-transparent">
                     <div className="flex justify-between items-end">
                        <div>
                           <span className="text-brand-red text-xs font-bold uppercase tracking-widest mb-2 block">{caseStudies[0].client}</span>
                           <h3 className="text-4xl md:text-6xl font-display uppercase text-white mb-2">{caseStudies[0].title}</h3>
                           <p className="text-gray-300 text-sm opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity duration-300 md:transform md:translate-y-2 md:group-hover:translate-y-0">{caseStudies[0].category}</p>
                        </div>
                        <div className="bg-white text-black rounded-full p-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0 hidden md:block">
                           <ArrowUpRight size={24} />
                        </div>
                     </div>
                  </div>
               </div>

               {/* Tall Side Item */}
               <div className="md:col-span-1 md:row-span-1 relative group rounded-3xl overflow-hidden bg-zinc-900 min-h-[300px]">
                  <img src={caseStudies[1].image} alt={caseStudies[1].title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 group-hover:opacity-60 opacity-80" />
                   <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/90 to-transparent">
                     <span className="text-brand-red text-xs font-bold uppercase tracking-widest mb-1 block">{caseStudies[1].client}</span>
                     <h3 className="text-2xl font-display uppercase text-white">{caseStudies[1].title}</h3>
                   </div>
               </div>

               {/* Wide Bottom Item */}
               <div className="md:col-span-1 md:row-span-1 relative group rounded-3xl overflow-hidden bg-zinc-900 min-h-[300px]">
                  <img src={caseStudies[2].image} alt={caseStudies[2].title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 group-hover:opacity-60 opacity-80" />
                  <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/90 to-transparent">
                     <span className="text-brand-red text-xs font-bold uppercase tracking-widest mb-1 block">{caseStudies[2].client}</span>
                     <h3 className="text-2xl font-display uppercase text-white">{caseStudies[2].title}</h3>
                  </div>
               </div>

            </div>
         </div>
      </section>

      {/* === VISUAL BREAK (Banner Style) === */}
      <section className="relative h-[60vh] md:h-[80vh] flex items-center justify-center overflow-hidden border-y border-white/10">
         <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-50 grayscale"></div>
         <div className="absolute inset-0 bg-black/60"></div>
         <div className="relative z-10 text-center px-6">
            <div className="inline-block p-4 border border-white/20 rounded-full mb-8 backdrop-blur-sm">
               <Globe className="w-6 h-6 text-white animate-pulse" />
            </div>
            <h2 className="text-[10vw] md:text-[8vw] font-display uppercase leading-[0.8] text-white mb-4 mix-blend-overlay">
               Global<br/>Vision
            </h2>
            <p className="text-white font-light tracking-[0.2em] uppercase text-sm md:text-lg">Local Execution</p>
         </div>
      </section>

      {/* === SERVICES SECTION === */}
      <section className="py-24 px-6 container mx-auto">
         <div className="mb-16 max-w-2xl mx-auto md:mx-0 text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-display uppercase mb-6">Our Craft</h2>
            <p className="text-gray-400 text-lg font-light">We don't do everything. We do a few things exceptionally well.</p>
         </div>

         <div className="grid grid-cols-1 gap-4">
            {services.map((service, idx) => (
               <div key={idx} className="group relative bg-zinc-900/40 border border-white/5 rounded-2xl p-8 md:p-12 hover:bg-zinc-900 hover:border-white/10 transition-all duration-500 overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-brand-red/5 rounded-full blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none transform translate-x-1/2 -translate-y-1/2"></div>
                  
                  <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 relative z-10 text-center md:text-left">
                     <div className="font-display text-4xl text-zinc-700 group-hover:text-brand-red transition-colors duration-300">
                        {service.id}
                     </div>
                     <div className="flex-1">
                        <h3 className="text-3xl font-display uppercase mb-4">{service.title}</h3>
                        <p className="text-gray-400 max-w-2xl text-lg font-light leading-relaxed mb-6 group-hover:text-gray-300 transition-colors">
                           {service.description}
                        </p>
                        <div className="flex flex-wrap justify-center md:justify-start gap-2">
                           {service.tags.map(tag => (
                              <span key={tag} className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded border border-white/10 text-gray-500 group-hover:border-white/20 group-hover:text-white transition-all">
                                 {tag}
                              </span>
                           ))}
                        </div>
                     </div>
                     <div className="hidden md:block self-center">
                        <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-4 group-hover:translate-x-0">
                           <ArrowRight size={20} />
                        </div>
                     </div>
                  </div>
               </div>
            ))}
         </div>
      </section>

      {/* === SOCIAL PLAYGROUND (AI) === */}
      <SocialGenerator />

      {/* === FOOTER === */}
      <footer 
        id="contact" 
        ref={footerRef}
        className="bg-black pt-32 pb-12 border-t border-white/10 relative overflow-hidden cursor-default"
      >
         {/* Background Grid Effect */}
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay pointer-events-none"></div>
         
         {/* Footer Floating Image */}
         <div 
            ref={footerImageRef}
            className="fixed w-[300px] h-[200px] pointer-events-none z-20 transition-opacity duration-300 hidden md:block left-0 top-0"
            style={{ 
               opacity: footerHovered ? 1 : 0,
               mixBlendMode: 'difference'
            }}
         >
            <img 
               src="https://images.unsplash.com/photo-1500051638674-ff996a0ec29e?q=80&w=2104&auto=format&fit=crop"
               className="absolute inset-0 w-full h-full object-cover rounded-full grayscale contrast-150"
               alt="Let's Talk"
            />
         </div>

         <div className="container mx-auto px-6 relative z-10">
            
            {/* Massive CTA with Hover Effect */}
            <div 
                className="mb-32 text-center md:text-left group relative inline-block"
                onMouseEnter={() => setFooterHovered(true)}
                onMouseLeave={() => setFooterHovered(false)}
            >
               <p className="text-gray-400 uppercase tracking-widest mb-4 flex items-center justify-center md:justify-start gap-3">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  Open for new collaborations
               </p>
               <a href="mailto:hello@thatlot.clone" className="block relative">
                  <h2 className="text-[12vw] font-display uppercase leading-[0.8] text-white group-hover:text-transparent group-hover:text-stroke transition-colors duration-500 selection:bg-transparent">
                     Let's Talk
                  </h2>
                  <ArrowUpRight className="absolute right-0 top-0 w-[6vw] h-[6vw] text-brand-red opacity-0 group-hover:opacity-100 group-hover:translate-x-4 group-hover:-translate-y-4 transition-all duration-500 hidden md:block" />
               </a>
            </div>

            {/* Footer Grid - Updated to be 2 columns on mobile */}
            <div className="grid grid-cols-2 md:grid-cols-12 gap-x-8 gap-y-12 border-t border-white/10 pt-16">
               
               {/* Brand Column - Full width on mobile, 4 cols on desktop */}
               <div className="col-span-2 md:col-span-4">
                  <div className="text-3xl font-display tracking-tighter uppercase text-white mb-6">
                     THAT LOT
                  </div>
                  <p className="text-gray-500 leading-relaxed max-w-sm">
                     A next-generation creative agency bridging the gap between global standards and local nuance. Based in Dubai, serving the region.
                  </p>
               </div>

               {/* Address - Left col on mobile */}
               <div className="col-span-1 md:col-span-3">
                  <h4 className="text-white font-bold uppercase tracking-widest mb-6 text-sm">Headquarters</h4>
                  <address className="not-italic text-gray-500 leading-loose text-sm md:text-base">
                     Dubai Design District<br/>
                     Building 7, Office 402<br/>
                     Dubai, UAE
                  </address>
               </div>

               {/* Sitemap - Right col on mobile */}
               <div className="col-span-1 md:col-span-2">
                  <h4 className="text-white font-bold uppercase tracking-widest mb-6 text-sm">Explore</h4>
                  <ul className="space-y-3 text-gray-500">
                     {['Work', 'Agency', 'AI Lab', 'Contact'].map((item) => (
                         <li key={item}>
                             <a href={`#${item.toLowerCase().replace(' ', '')}`} className="hover:text-brand-red transition-colors flex items-center gap-2 group">
                                 <span className="w-0 group-hover:w-2 h-[1px] bg-brand-red transition-all duration-300"></span>
                                 {item}
                             </a>
                         </li>
                     ))}
                  </ul>
               </div>

               {/* Socials - Full width on mobile for better icon spacing, or keep 2 cols. Let's do full to look premium */}
               <div className="col-span-2 md:col-span-3 flex flex-col justify-start">
                  <div>
                     <h4 className="text-white font-bold uppercase tracking-widest mb-6 text-sm">Connect</h4>
                     <div className="flex gap-4">
                        {[
                           { icon: Instagram, link: "#" },
                           { icon: Linkedin, link: "#" },
                           { icon: Twitter, link: "#" },
                        ].map((social, i) => (
                           <a key={i} href={social.link} className="w-12 h-12 rounded-full bg-white/5 hover:bg-brand-red flex items-center justify-center text-white transition-all duration-300 hover:-translate-y-1 group border border-white/5 hover:border-brand-red">
                              <social.icon size={20} className="group-hover:scale-110 transition-transform" />
                           </a>
                        ))}
                     </div>
                  </div>
               </div>
            </div>

            {/* Bottom Bar */}
            <div className="flex flex-col md:flex-row justify-between items-center pt-16 pb-8 text-xs text-gray-600 uppercase tracking-widest border-t border-white/5 mt-16">
               <p>&copy; 2024 That Lot Clone. All rights reserved.</p>
               <p className="mt-4 md:mt-0 flex items-center gap-1">
                  Made with <span className="text-brand-red">♥</span> in Dubai
               </p>
            </div>
         </div>
      </footer>
    </div>
  );
};

export default App;
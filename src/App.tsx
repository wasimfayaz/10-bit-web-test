/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import CinematicBackground from "./components/PlexusBackground";
import ProjectModal from "./components/ProjectModal";
import { 
  Video, 
  Wand2, 
  Box, 
  Layers, 
  Cpu, 
  AudioWaveform, 
  Globe, 
  Podcast, 
  Clapperboard,
  ArrowRight,
  Menu,
  X
} from "lucide-react";

const FadeInWhenVisible = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();

  React.useEffect(() => {
    return scrollY.on("change", (latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="max-w-[1920px] mx-auto min-h-screen overflow-x-hidden">
      {/* Project Modal */}
      <ProjectModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-maroon z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <nav className={`modular-grid sticky top-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? "bg-white/40 backdrop-blur-2xl border-b border-white/10 shadow-sm" 
          : "bg-white/95 backdrop-blur-md border-b border-transparent"
      }`}>
        <div className="col-span-9 md:col-span-3 modular-block p-6 flex items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xl font-bold tracking-tighter uppercase"
          >
            10Bit <span className="text-maroon">Productions</span>
          </motion.div>
        </div>
        
        {/* Desktop Links */}
        <div className="hidden md:flex md:col-span-6 modular-block p-6 justify-center gap-8 items-center whitespace-nowrap">
          {["Services", "Pricing", "Engagement", "Work"].map((item, i) => (
            <motion.a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-[11px] font-bold uppercase tracking-[0.2em] hover:text-maroon transition-colors"
            >
              {item}
            </motion.a>
          ))}
        </div>

        {/* Desktop Button / Mobile Toggle */}
        <div className="col-span-3 md:col-span-3 modular-block p-0 flex items-center justify-center overflow-hidden">
          <motion.button 
            onClick={() => setIsModalOpen(true)}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="hidden md:flex w-full h-full bg-charcoal-brown text-white py-6 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-maroon transition-all cursor-pointer items-center justify-center gap-2 group relative overflow-hidden"
          >
            <span className="relative z-10">Get Started</span>
            <ArrowRight className="w-3 h-3 relative z-10 group-hover:translate-x-1 transition-transform" />
            <motion.div 
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
              style={{ skewX: -20 }}
            />
          </motion.button>
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-4 text-charcoal-brown hover:text-maroon transition-colors cursor-pointer"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "100vh" }}
              exit={{ opacity: 0, height: 0 }}
              className="col-span-12 md:hidden bg-white border-b border-charcoal-brown overflow-hidden fixed top-[73px] left-0 right-0 z-[60]"
            >
              <div className="flex flex-col items-center justify-center h-full p-12 gap-8">
                {["Services", "Pricing", "Engagement", "Work"].map((item, i) => (
                  <motion.a 
                    key={item} 
                    href={`#${item.toLowerCase()}`} 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-4xl font-black uppercase tracking-tighter hover:text-maroon transition-colors"
                  >
                    {item}
                  </motion.a>
                ))}
                
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="flex gap-12 mt-12"
                >
                  <Globe className="w-10 h-10 text-charcoal-brown hover:text-maroon cursor-pointer transition-colors" />
                  <Podcast className="w-10 h-10 text-charcoal-brown hover:text-maroon cursor-pointer transition-colors" />
                  <Clapperboard className="w-10 h-10 text-charcoal-brown hover:text-maroon cursor-pointer transition-colors" />
                </motion.div>

                <motion.button 
                  onClick={() => {
                    setIsMenuOpen(false);
                    setIsModalOpen(true);
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="w-full bg-maroon text-white py-6 text-sm font-bold uppercase tracking-[0.3em] mt-8"
                >
                  Get Started
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="modular-grid min-h-[90vh] relative">
        <div className="col-span-12 lg:col-span-8 modular-block p-12 lg:p-24 flex flex-col justify-center bg-maroon text-white relative overflow-hidden">
          <CinematicBackground />
          <div className="relative z-10">
            <motion.span 
              initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1.2, ease: [0.2, 0.65, 0.3, 0.9] }}
              className="text-white/80 text-[11px] font-bold tracking-[0.4em] uppercase mb-8 block"
            >
              Cinematic Precision
            </motion.span>
            <h1 className="text-5xl md:text-8xl lg:text-9xl leading-[0.9] tracking-tight uppercase mb-16">
              <motion.span 
                initial={{ opacity: 0, y: 40, filter: "blur(20px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 1.2, delay: 0.1, ease: [0.2, 0.65, 0.3, 0.9] }}
                className="font-light block"
              >
                We Build Brands
              </motion.span>
              <motion.span 
                initial={{ opacity: 0, y: 40, filter: "blur(20px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 1.2, delay: 0.3, ease: [0.2, 0.65, 0.3, 0.9] }}
                className="font-black block text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
              >
                Through Precision
              </motion.span>
            </h1>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-4 modular-block flex flex-col">
          <div className="flex-1 p-12 flex flex-col justify-center items-center border-b border-charcoal-brown bg-white">
            <motion.button 
              onClick={() => setIsModalOpen(true)}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ 
                scale: 1, 
                opacity: 1,
                boxShadow: ["0px 0px 0px rgba(128, 0, 0, 0)", "0px 0px 20px rgba(128, 0, 0, 0.3)", "0px 0px 0px rgba(128, 0, 0, 0)"]
              }}
              transition={{ 
                scale: { duration: 0.5, delay: 0.5 },
                opacity: { duration: 0.5, delay: 0.5 },
                boxShadow: { duration: 2, repeat: Infinity, ease: "easeInOut" }
              }}
              whileHover={{ scale: 1.05, backgroundColor: "#000" }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-maroon text-white py-12 text-xs font-bold uppercase tracking-[0.4em] transition-all cursor-pointer shadow-2xl relative overflow-hidden group"
            >
              <span className="relative z-10 flex items-center justify-center gap-4">
                Start Project
                <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </span>
              <motion.div 
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear", repeatDelay: 1 }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-20deg]"
              />
            </motion.button>
          </div>
          <div className="flex-1 p-12 flex items-center justify-center group bg-light-beige">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex items-center"
            >
              <span className="text-xs font-bold uppercase tracking-[0.2em] mr-4">Digital Excellence</span>
              <div className="w-12 h-[1px] bg-charcoal-brown group-hover:w-20 transition-all"></div>
            </motion.div>
          </div>
          <div className="p-8 flex items-center justify-end bg-white">
            <span className="text-[10px] font-bold uppercase tracking-widest rotate-90 origin-right translate-y-8">Established 2026</span>
            <div className="h-24 w-[1px] bg-charcoal-brown ml-4"></div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="modular-grid">
        <div className="col-span-12 modular-block p-12 lg:p-24 bg-light-beige text-center">
          <FadeInWhenVisible>
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight leading-none mb-8">
              <span className="font-thin block">Core</span> Services
            </h2>
            <p className="max-w-2xl mx-auto text-base text-warm-gray leading-relaxed font-medium">
              Merging technical mastery with artistic vision to redefine digital presence through high-fidelity visual storytelling.
            </p>
          </FadeInWhenVisible>
        </div>
        
        {[
          { icon: Video, title: "Shooting", desc: "Full-scale cinematic production utilizing state-of-the-art spatial capture and lighting arrays." },
          { icon: Wand2, title: "Editing", desc: "High-velocity post-production workflows optimized for immediate digital resonance and clarity." },
          { icon: Box, title: "3D Capture", desc: "Advanced LiDAR and photogrammetry for spatial intelligence and immersive digital twins." },
          { icon: Layers, title: "Branding", desc: "Strategic visual identity design that translates core brand values into architectural visual systems." },
          { icon: Cpu, title: "Digital Architecture", desc: "Headless commerce implementations and bespoke engineering for high-performance ecosystems." },
          { icon: AudioWaveform, title: "Sound Design", desc: "Immersive sonic branding and acoustic landscapes designed for emotional depth and precision." }
        ].map((cap, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: i * 0.1 }}
            className="col-span-12 md:col-span-6 lg:col-span-4 modular-block p-16 text-center hover:bg-light-beige transition-colors group"
          >
            <cap.icon className="w-10 h-10 text-maroon mx-auto mb-6 group-hover:scale-110 transition-transform" strokeWidth={1.5} />
            <h3 className="text-xl font-bold uppercase tracking-wider mb-4">{cap.title}</h3>
            <p className="text-sm text-warm-gray leading-relaxed">{cap.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Visual Abstract Section */}
      <section className="modular-grid min-h-[600px] relative overflow-hidden">
        <div className="absolute inset-0 abstract-pattern opacity-20 pointer-events-none"></div>
        <div className="col-span-12 modular-block flex items-center justify-center bg-white/50 backdrop-blur-sm p-24">
          <FadeInWhenVisible>
            <div className="text-center z-10">
              <span className="text-maroon text-[11px] font-bold tracking-[0.4em] uppercase mb-8 block">Visual Abstract</span>
              <div className="relative flex items-center justify-center">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] border border-warm-gray/20 rounded-full flex items-center justify-center"
                >
                  <motion.div 
                    animate={{ rotate: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="w-60 h-60 md:w-80 md:h-80 border border-warm-gray/40 rounded-full flex items-center justify-center"
                  >
                    <div className="w-40 h-40 md:w-56 md:h-56 border border-maroon/60 rounded-full"></div>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </FadeInWhenVisible>
        </div>
      </section>

      {/* Engagement Model Section */}
      <section id="engagement" className="modular-grid">
        <div className="col-span-12 modular-block p-12 bg-white">
          <FadeInWhenVisible>
            <span className="text-maroon text-[11px] font-bold tracking-[0.4em] uppercase mb-4 block">Engagement Model</span>
            <h2 className="text-4xl font-black uppercase tracking-tight leading-none">How to Start with Us</h2>
          </FadeInWhenVisible>
        </div>
        
        {[
          { step: "01", title: "Book Your Shoot", desc: "Secure your position within our global production pipeline via our streamlined booking interface." },
          { step: "02", title: "Select Package", desc: "Curate your service suite from our modular tiers, designed for scalability and impact." },
          { step: "03", title: "Shoot Day", desc: "Professional execution by veteran directors using the highest industry standard equipment." },
          { step: "04", title: "Media Delivery", desc: "Receive your fully mastered cinematic assets, optimized for cross-platform deployment." }
        ].map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.1 }}
            className="col-span-12 md:col-span-3 modular-block p-12 flex flex-col group hover:bg-maroon hover:text-white transition-all duration-300 cursor-default"
          >
            <span className="text-6xl font-thin text-warm-gray group-hover:text-white/50 mb-8 transition-colors">{item.step}</span>
            <div>
              <h4 className="text-xl font-bold uppercase tracking-widest mb-4">{item.title}</h4>
              <p className="text-sm text-warm-gray group-hover:text-white/80 leading-relaxed transition-colors">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="modular-grid">
        <div className="col-span-12 modular-block p-12 lg:p-24 bg-matte-black text-white text-center">
          <FadeInWhenVisible>
            <span className="text-maroon text-[11px] font-bold tracking-[0.4em] uppercase mb-8 block">Investment Tiers</span>
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight leading-none">
              Strategic <span className="font-thin">Packages</span>
            </h2>
          </FadeInWhenVisible>
        </div>
        
        {[
          { 
            tier: "Genesis", 
            target: "Start-to-Finish", 
            desc: "Complete architectural build for emerging brands ready to dominate their digital space.",
            features: ["Brand Identity Design", "Cinematic Production", "Full Post-Production", "Digital Architecture"],
            price: "$15,000+"
          },
          { 
            tier: "Refinement", 
            target: "Brand Evolution", 
            desc: "Precision optimization for established entities seeking high-fidelity visual resonance.",
            features: ["Visual Identity Audit", "3D Spatial Capture", "Content Refresh", "Sound Design"],
            price: "$8,000+"
          },
          { 
            tier: "Precision", 
            target: "Enterprise / Custom", 
            desc: "Bespoke engineering and global production for large-scale industrial impact.",
            features: ["Custom Engineering", "Global Production", "Spatial Intelligence", "Priority Support"],
            price: "Custom"
          }
        ].map((pkg, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.1 }}
            className={`col-span-12 lg:col-span-4 modular-block p-12 lg:p-16 flex flex-col justify-between group transition-all duration-500 ${
              i === 0 ? 'bg-maroon text-white' : 'bg-white text-charcoal-brown hover:bg-light-beige'
            }`}
          >
            <div>
              <div className="flex justify-between items-start mb-12">
                <div>
                  <h3 className="text-3xl font-black uppercase tracking-tight mb-2">{pkg.tier}</h3>
                  <span className={`text-[10px] font-bold uppercase tracking-[0.3em] block ${i === 0 ? 'text-white/80' : 'text-maroon'}`}>
                    {pkg.target}
                  </span>
                </div>
                <span className="text-xl font-thin tracking-tighter">{pkg.price}</span>
              </div>
              <p className={`text-sm leading-relaxed mb-12 ${i === 0 ? 'text-white/80' : 'text-warm-gray'}`}>
                {pkg.desc}
              </p>
              <ul className="space-y-4 mb-12">
                {pkg.features.map((feat, j) => (
                  <li key={j} className="flex items-center gap-3">
                    <div className={`w-1.5 h-1.5 rounded-full ${i === 0 ? 'bg-white' : 'bg-maroon'}`}></div>
                    <span className="text-[11px] font-bold uppercase tracking-widest">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button 
              onClick={() => setIsModalOpen(true)}
              className={`w-full py-6 text-[10px] font-bold uppercase tracking-[0.3em] transition-all ${
                i === 0 
                  ? 'bg-white text-maroon hover:bg-matte-black hover:text-white' 
                  : 'bg-maroon text-white hover:bg-matte-black'
              }`}
            >
              Select Tier
            </button>
          </motion.div>
        ))}
      </section>

      {/* Stats Section */}
      <section className="modular-grid bg-charcoal-brown text-white">
        {[
          { label: "Avg Growth", value: "128%" },
          { label: "System Latency", value: "42ms" },
          { label: "Partners", value: "500+" }
        ].map((stat, i) => (
          <div key={i} className="col-span-12 md:col-span-4 modular-block p-20 text-center border-white/10">
            <motion.span 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="text-7xl font-thin tracking-tighter block mb-4"
            >
              {stat.value}
            </motion.span>
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-warm-gray">{stat.label}</p>
          </div>
        ))}
      </section>

      {/* CTA Section */}
      <section className="modular-grid">
        <div className="col-span-12 lg:col-span-8 modular-block p-12 lg:p-32 flex flex-col justify-center text-left">
          <FadeInWhenVisible>
            <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tight leading-none">
              Ready to join <br/> <span className="font-thin">the pulse?</span>
            </h2>
          </FadeInWhenVisible>
        </div>
        <div className="col-span-12 lg:col-span-4 modular-block flex flex-col">
          <motion.button 
            onClick={() => setIsModalOpen(true)}
            whileHover={{ backgroundColor: "#000" }}
            className="flex-1 bg-maroon text-white p-12 text-xs font-bold uppercase tracking-[0.3em] transition-all border-b border-charcoal-brown cursor-pointer group flex items-center justify-center gap-4"
          >
            Start Project
            <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
          </motion.button>
          <div className="flex-1 bg-white text-charcoal-brown p-12 text-xs font-bold uppercase tracking-[0.3em] flex items-center justify-center">
            Engagement Model
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="modular-grid bg-white">
        <div className="col-span-12 lg:col-span-6 modular-block p-12 lg:p-16">
          <div className="text-xl font-bold uppercase tracking-tighter mb-8">
            10Bit <span className="text-maroon">Productions</span>
          </div>
          <p className="text-sm text-warm-gray max-w-sm leading-relaxed">
            Architecting the future of cinematic marketing through radical precision and technical mastery.
          </p>
        </div>
        <div className="col-span-6 lg:col-span-3 modular-block p-12 lg:p-16">
          <h5 className="text-[11px] font-bold uppercase tracking-widest mb-8">Navigation</h5>
          <ul className="space-y-4 text-sm text-warm-gray">
            {["Services", "Pricing", "Engagement", "Work"].map((item) => (
              <li key={item}><a className="hover:text-maroon transition-colors" href={`#${item.toLowerCase()}`}>{item}</a></li>
            ))}
          </ul>
        </div>
        <div className="col-span-6 lg:col-span-3 modular-block p-12 lg:p-16">
          <h5 className="text-[11px] font-bold uppercase tracking-widest mb-8">Social</h5>
          <div className="flex gap-8">
            <Globe className="w-6 h-6 text-warm-gray hover:text-maroon cursor-pointer transition-colors" />
            <Podcast className="w-6 h-6 text-warm-gray hover:text-maroon cursor-pointer transition-colors" />
            <Clapperboard className="w-6 h-6 text-warm-gray hover:text-maroon cursor-pointer transition-colors" />
          </div>
        </div>
        <div className="col-span-12 lg:col-span-6 modular-block p-8 flex items-center bg-light-beige">
          <p className="text-[10px] text-warm-gray font-bold uppercase tracking-[0.2em]">
            © 2026 10Bit Productions. All rights reserved.
          </p>
        </div>
        <div className="col-span-12 lg:col-span-6 modular-block p-8 flex gap-12 items-center justify-end bg-light-beige">
          <a className="text-[10px] text-warm-gray font-bold uppercase tracking-[0.2em] hover:text-maroon transition-colors" href="#">Privacy Policy</a>
          <a className="text-[10px] text-warm-gray font-bold uppercase tracking-[0.2em] hover:text-maroon transition-colors" href="#">Terms of Service</a>
        </div>
      </footer>
    </div>
  );
}

"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { 
  Zap, 
  Layers, 
  Globe, 
  Coins, 
  Menu, 
  X, 
  ChevronRight, 
  ArrowUpRight, 
  Github, 
  Twitter, 
  Cpu,
  ShieldCheck,
  ZapOff
} from "lucide-react";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Ecosystem", href: "#ecosystem" },
    { name: "Snacks", href: "#snacks" },
    { name: "Governance", href: "#governance" },
    { name: "Docs", href: "#docs" },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? "bg-black/80 backdrop-blur-xl border-b border-orange-500/20 py-4" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-yellow-400 rounded-lg flex items-center justify-center rotate-3 group-hover:rotate-12 transition-transform">
            <Zap className="text-black fill-current" size={24} />
          </div>
          <span className="text-2xl font-black tracking-tighter text-white uppercase italic">
            Stacks<span className="text-orange-500">Snacks</span>
          </span>
        </motion.div>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-gray-400 hover:text-orange-500 transition-colors uppercase tracking-widest"
            >
              {link.name}
            </a>
          ))}
          <button className="px-6 py-2 bg-white text-black font-bold rounded-full hover:bg-orange-500 hover:text-white transition-all transform hover:-translate-y-1 active:scale-95">
            LAUNCH APP
          </button>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black border-b border-orange-500/20 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-6">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className="text-2xl font-bold text-white hover:text-orange-500" onClick={() => setIsOpen(false)}>
                  {link.name}
                </a>
              ))}
              <button className="w-full py-4 bg-orange-500 text-white font-black rounded-xl">LAUNCH APP</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-black">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 text-orange-400 text-xs font-bold tracking-[0.2em] mb-8 uppercase">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
            </span>
            Bitcoin Layer 2 Fuel
          </div>
          
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white leading-none mb-8 tracking-tighter">
            THE FASTEST <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-yellow-400 to-orange-600">
              BITCOIN SNACKS
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl mb-12 font-light leading-relaxed">
            DeFi on Stacks made bite-sized. Yield, swap, and stake your assets 
            with the security of Bitcoin and the speed of modern primitives.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-5 bg-orange-500 text-black font-black text-lg rounded-2xl flex items-center justify-center gap-3 shadow-[0_0_40px_rgba(249,115,22,0.3)]"
            >
              START SNACKING <ArrowUpRight size={24} />
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-5 bg-white/5 border border-white/10 text-white font-bold text-lg rounded-2xl backdrop-blur-md hover:bg-white/10 transition-colors"
            >
              VIEW ANALYTICS
            </motion.button>
          </div>
        </motion.div>
      </div>

      <motion.div 
        style={{ y: y1 }}
        className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-full max-w-5xl opacity-20 pointer-events-none"
      >
        <div className="aspect-square bg-orange-500 rounded-full blur-[160px]" />
      </motion.div>
    </section>
  );
};

const FeatureCard = ({ icon: Icon, title, desc, delay }: { icon: any, title: string, desc: string, delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    whileHover={{ y: -10 }}
    className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-orange-500/50 transition-all group"
  >
    <div className="w-14 h-14 rounded-2xl bg-orange-500/10 flex items-center justify-center mb-6 text-orange-500 group-hover:bg-orange-500 group-hover:text-black transition-colors">
      <Icon size={28} />
    </div>
    <h3 className="text-2xl font-bold text-white mb-4 italic">{title}</h3>
    <p className="text-gray-400 leading-relaxed">{desc}</p>
  </motion.div>
);

const Features = () => {
  const features = [
    {
      icon: Cpu,
      title: "Smart Snacks",
      desc: "Optimized smart contracts on the Stacks layer ensuring atomic swaps with near-zero latency."
    },
    {
      icon: ShieldCheck,
      title: "Bitcoin Security",
      desc: "Every transaction is settled on the Bitcoin blockchain through the Clarity language and PoX."
    },
    {
      icon: Coins,
      title: "Yield Buffets",
      desc: "Automated yield compounding for your SIP-10 tokens and native STX holdings."
    }
  ];

  return (
    <section id="ecosystem" className="py-32 bg-black relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <FeatureCard key={f.title} {...f} delay={i * 0.2} />
          ))}
        </div>
      </div>
    </section>
  );
};

const Stats = () => {
  const stats = [
    { label: "Total Value Locked", value: "$420.6M" },
    { label: "Active Snackers", value: "85,000+" },
    { label: "BTC Finalized", value: "1.2M+" }
  ];

  return (
    <section className="py-20 border-y border-white/5 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
        {stats.map((stat, i) => (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            key={stat.label}
          >
            <div className="text-5xl font-black text-white mb-2 tracking-tighter italic">
              {stat.value}
            </div>
            <div className="text-orange-500 font-bold uppercase tracking-widest text-xs">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section className="py-32 bg-black overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="bg-gradient-to-r from-orange-600 to-orange-400 rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden group">
          <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-white/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
          
          <h2 className="text-4xl md:text-7xl font-black text-black mb-8 tracking-tighter leading-none">
            READY TO TAKE A <br />BITE OF DEFI?
          </h2>
          <p className="text-black/80 text-xl font-medium max-w-xl mx-auto mb-10">
            Join thousands of users building the future of Bitcoin finance on StacksSnacks.
          </p>
          <button className="px-12 py-5 bg-black text-white font-black text-xl rounded-2xl hover:bg-zinc-900 transition-colors">
            GET STARTED NOW
          </button>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center">
                <Zap className="text-black" size={18} fill="currentColor" />
              </div>
              <span className="text-xl font-black text-white tracking-tighter uppercase italic">
                Stacks<span className="text-orange-500">Snacks</span>
              </span>
            </div>
            <p className="text-gray-500 max-w-md leading-relaxed mb-8">
              The premier liquidity and yield layer on Stacks. Powered by Clarity smart contracts and secured by the Bitcoin blockchain.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white hover:bg-orange-500 hover:text-black transition-all">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white hover:bg-orange-500 hover:text-black transition-all">
                <Github size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Protocol</h4>
            <ul className="space-y-4 text-gray-500">
              <li><a href="#" className="hover:text-orange-500 transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Brand Assets</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Governance</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Security</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Community</h4>
            <ul className="space-y-4 text-gray-500">
              <li><a href="#" className="hover:text-orange-500 transition-colors">Discord</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Twitter/X</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Forum</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Blog</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-600 text-xs font-bold tracking-[0.2em] uppercase">
          <p>© 2024 StacksSnacks Labs. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function Page() {
  return (
    <main className="bg-black text-white selection:bg-orange-500 selection:text-black min-h-screen">
      <Navigation />
      <Hero />
      <Stats />
      <Features />
      
      {/* Dynamic Content Section */}
      <section id="snacks" className="py-32 bg-black relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1"
            >
              <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter italic">
                A NEW ERA FOR <br />
                <span className="text-orange-500">BITCOIN NATIVES</span>
              </h2>
              <div className="space-y-6">
                {[
                  "No more wrapping BTC. Stake natively.",
                  "Automated Clarity-based liquidations.",
                  "Zero-latency snack swaps with micro-blocks.",
                  "Governance driven by the Snacker community."
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-6 h-6 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-500">
                      <ChevronRight size={16} />
                    </div>
                    <span className="text-gray-300 font-medium text-lg">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex-1 relative"
            >
              <div className="relative z-10 p-4 bg-zinc-900 border border-white/10 rounded-[2rem] shadow-2xl">
                <div className="bg-black rounded-[1.5rem] p-8">
                  <div className="flex justify-between items-center mb-10">
                    <span className="text-orange-500 font-black">SNACK TERMINAL v2.0</span>
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500/50" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                      <div className="w-3 h-3 rounded-full bg-green-500/50" />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="h-12 bg-white/5 rounded-xl animate-pulse" />
                    <div className="grid grid-cols-2 gap-4">
                      <div className="h-24 bg-white/5 rounded-xl animate-pulse" />
                      <div className="h-24 bg-white/5 rounded-xl animate-pulse" />
                    </div>
                    <div className="h-40 bg-orange-500/10 border border-orange-500/20 rounded-xl flex items-center justify-center">
                      <ZapOff className="text-orange-500 animate-bounce" size={48} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-orange-500/10 blur-[100px] -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      <CTA />
      <Footer />
    </main>
  );
}
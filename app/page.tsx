"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  Zap, 
  Lock, 
  Layers, 
  Twitter, 
  Menu, 
  X, 
  ArrowRight, 
  ExternalLink, 
  ShieldCheck, 
  Cpu, 
  Globe 
} from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Ecosystem', href: '#' },
    { name: 'Developers', href: '#' },
    { name: 'Governance', href: '#' },
    { name: 'Docs', href: '#' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center">
            <Layers className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold tracking-tighter text-white">STACKS</span>
        </div>

        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">
              {link.name}
            </a>
          ))}
          <a 
            href="https://x.com/stacks" 
            target="_blank" 
            className="bg-white text-black px-5 py-2 rounded-full text-sm font-bold hover:bg-indigo-500 hover:text-white transition-all duration-300"
          >
            Connect
          </a>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-zinc-900 border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className="text-xl font-medium text-zinc-300">
                  {link.name}
                </a>
              ))}
              <a href="https://x.com/stacks" className="flex items-center gap-2 text-indigo-400 font-bold pt-4">
                Follow on X <Twitter size={18} />
              </a>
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
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-50 contrast-150" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-indigo-400 text-xs font-bold tracking-widest uppercase mb-6 inline-block">
            Bitcoin Layer 2 Protocol
          </span>
          <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter mb-8 leading-[0.9]">
            ACTIVATE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
              BITCOIN
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-zinc-400 text-lg md:text-xl mb-10 leading-relaxed">
            Stacks makes Bitcoin programmable, enabling smart contracts and decentralized applications that settle on the world's most secure blockchain.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="group bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-500 transition-all active:scale-95">
              Start Building <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="bg-white/5 border border-white/10 text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-all">
              Explore Ecosystem
            </button>
          </div>
        </motion.div>
      </div>

      <motion.div 
        style={{ y: y1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block"
      >
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
          <motion.div 
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-1 h-2 bg-indigo-500 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
};

const FeatureCard = ({ icon: Icon, title, desc, delay }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    whileHover={{ y: -10 }}
    className="p-8 rounded-3xl bg-zinc-900/50 border border-white/5 hover:border-indigo-500/50 transition-all group"
  >
    <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center mb-6 group-hover:bg-indigo-500 transition-colors">
      <Icon className="text-indigo-500 group-hover:text-white transition-colors" size={28} />
    </div>
    <h3 className="text-2xl font-bold text-white mb-4">{title}</h3>
    <p className="text-zinc-400 leading-relaxed">{desc}</p>
  </motion.div>
);

const Features = () => {
  const data = [
    {
      icon: Lock,
      title: "Bitcoin Security",
      desc: "Transactions are secured by the full hash power of the Bitcoin network through Proof of Transfer.",
      delay: 0.1
    },
    {
      icon: Zap,
      title: "Fast Blocks",
      desc: "Experience high-throughput transactions with Nakamoto release, bringing sub-second latency.",
      delay: 0.2
    },
    {
      icon: Cpu,
      title: "Clarity Contracts",
      desc: "Decidable smart contracts that are predictable, secure, and purpose-built for high-stakes finance.",
      delay: 0.3
    }
  ];

  return (
    <section className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.map((item, idx) => (
            <FeatureCard key={idx} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

const InteractiveSection = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto bg-gradient-to-br from-indigo-900/20 to-zinc-950 border border-indigo-500/20 rounded-[40px] p-12 overflow-hidden relative">
        <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">The Power of <br /> sBTC</h2>
            <p className="text-zinc-400 text-lg mb-8">
              A trust-minimized 1:1 Bitcoin-backed asset on the Stacks layer. Move your BTC into smart contracts without intermediaries.
            </p>
            <ul className="space-y-4">
              {[
                "100% Open-source and decentralized",
                "Program Bitcoin into DeFi, NFTs, and DAOs",
                "Non-custodial peg-in and peg-out"
              ].map((text, i) => (
                <li key={i} className="flex items-center gap-3 text-zinc-200">
                  <div className="w-5 h-5 rounded-full bg-indigo-500 flex items-center justify-center">
                    <ShieldCheck size={12} className="text-white" />
                  </div>
                  {text}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-64 h-64 md:w-80 md:h-80 border-2 border-dashed border-indigo-500/30 rounded-full mx-auto flex items-center justify-center"
            >
              <div className="w-48 h-48 md:w-60 md:h-60 border-2 border-indigo-500/50 rounded-full flex items-center justify-center">
                <div className="w-32 h-32 md:w-40 md:h-40 bg-indigo-600 rounded-full blur-2xl opacity-40 animate-pulse" />
              </div>
            </motion.div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-zinc-950 p-6 rounded-3xl border border-white/10 shadow-2xl shadow-indigo-500/20">
              <Globe className="text-white" size={48} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="border-t border-white/5 py-20 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="flex flex-col items-center md:items-start">
          <div className="flex items-center gap-2 mb-4">
            <Layers className="text-indigo-500 w-8 h-8" />
            <span className="text-2xl font-bold text-white tracking-tighter">STACKS</span>
          </div>
          <p className="text-zinc-500 text-sm max-w-xs text-center md:text-left">
            Building the foundation for a decentralized economy on the world's most robust network.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-8">
          <a href="https://x.com/stacks" target="_blank" className="text-zinc-400 hover:text-white transition-colors flex items-center gap-2">
            <Twitter size={20} /> Twitter
          </a>
          <a href="#" className="text-zinc-400 hover:text-white transition-colors flex items-center gap-2">
             GitHub
          </a>
          <a href="#" className="text-zinc-400 hover:text-white transition-colors flex items-center gap-2">
             Discord
          </a>
        </div>

        <div className="text-zinc-500 text-sm">
          © {new Date().getFullYear()} Stacks Foundation.
        </div>
      </div>
    </footer>
  );
};

export default function Page() {
  return (
    <main className="bg-zinc-950 min-h-screen text-zinc-100 selection:bg-indigo-500 selection:text-white">
      <Navbar />
      <Hero />
      
      <section className="py-12 border-y border-white/5 bg-zinc-900/30 overflow-hidden whitespace-nowrap">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex gap-12 items-center"
        >
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex gap-12 items-center italic font-black text-4xl text-zinc-800 uppercase">
              <span>Bitcoin Layer 2</span>
              <div className="w-3 h-3 bg-indigo-500 rounded-full" />
              <span>Smart Contracts</span>
              <div className="w-3 h-3 bg-purple-500 rounded-full" />
              <span>Decentralized</span>
              <div className="w-3 h-3 bg-indigo-500 rounded-full" />
            </div>
          ))}
        </motion.div>
      </section>

      <Features />
      <InteractiveSection />

      <section className="py-24 px-6 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto bg-white p-12 md:p-20 rounded-[40px] text-black overflow-hidden relative"
        >
          <div className="absolute top-0 right-0 p-8">
            <ExternalLink className="text-zinc-200" size={100} strokeWidth={1} />
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-8 relative z-10">JOIN THE <br /> REVOLUTION</h2>
          <p className="text-lg md:text-xl font-medium text-zinc-600 mb-10 max-w-lg mx-auto relative z-10">
            Be part of the mission to unlock the full potential of Bitcoin. Follow us for the latest updates.
          </p>
          <a 
            href="https://x.com/stacks" 
            target="_blank"
            className="inline-flex items-center gap-3 bg-black text-white px-10 py-5 rounded-2xl font-bold hover:bg-zinc-800 transition-all transform hover:scale-105 active:scale-95 relative z-10"
          >
            Follow @stacks <Twitter fill="white" size={20} />
          </a>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
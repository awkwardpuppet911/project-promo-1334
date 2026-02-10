"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  Cpu, 
  Zap, 
  Shield, 
  Globe, 
  MessageCircle, 
  Twitter, 
  Youtube, 
  ExternalLink, 
  Menu, 
  X, 
  ChevronRight, 
  Layers, 
  Code2, 
  ArrowUpRight,
  Github
} from 'lucide-react';

const StacksBranding = {
  purple: "#5546FF",
  orange: "#F7931A", // Bitcoin Orange
  dark: "#050505",
};

export default function StacksPromoPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a 
      href={href} 
      className="text-sm font-medium text-gray-400 hover:text-white transition-colors duration-200"
    >
      {children}
    </a>
  );

  const stats = [
    { label: "Bitcoin Security", value: "100%", sub: "Settled on BTC" },
    { label: "Smart Contracts", value: "Clarity", sub: "Decidable Language" },
    { label: "Fast Blocks", value: "< 5s", sub: "Stacks Nakamoto" },
    { label: "Total TVL", value: "$500M+", sub: "Growing Ecosystem" },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-[#5546FF] selection:text-white overflow-x-hidden font-sans">
      {/* Grid Background Effect */}
      <div className="fixed inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${scrolled ? 'bg-black/80 backdrop-blur-md border-white/10 py-4' : 'bg-transparent border-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#5546FF] rounded-lg flex items-center justify-center transform rotate-12">
              <Layers size={18} className="text-white -rotate-12" />
            </div>
            <span className="text-xl font-bold tracking-tighter uppercase">Stacks</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <NavLink href="#features">Technology</NavLink>
            <NavLink href="#ecosystem">Ecosystem</NavLink>
            <NavLink href="https://www.stacks.co/">Website</NavLink>
            <a 
              href="https://discord.com/invite/XYdRyhf"
              target="_blank"
              className="px-5 py-2 bg-white text-black text-sm font-bold rounded-full hover:bg-[#5546FF] hover:text-white transition-all duration-300"
            >
              Build on Bitcoin
            </a>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-black pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-8 text-2xl font-bold">
              <a href="#features" onClick={() => setIsMenuOpen(false)}>Technology</a>
              <a href="#ecosystem" onClick={() => setIsMenuOpen(false)}>Ecosystem</a>
              <a href="https://twitter.com/Stacks" target="_blank">Twitter</a>
              <a href="https://t.me/StacksChat" target="_blank">Telegram</a>
              <a href="https://discord.com/invite/XYdRyhf" className="text-[#5546FF]">Discord Devs</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
          <motion.div 
            style={{ opacity, scale }}
            className="max-w-7xl mx-auto text-center relative"
          >
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#5546FF]/20 rounded-full blur-[120px] -z-10" />
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs font-medium text-gray-400 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-[#F7931A] animate-pulse" />
              Bitcoin Layer 2 is here
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-8xl font-black tracking-tight mb-8 leading-[0.9]"
            >
              ACTIVATE THE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5546FF] via-purple-400 to-[#F7931A]">
                BITCOIN ECONOMY
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl mb-12"
            >
              Stacks makes Bitcoin programmable, enabling smart contracts and decentralized applications that settle on the world's most secure blockchain.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <button className="px-8 py-4 bg-white text-black font-bold rounded-xl flex items-center gap-2 hover:bg-[#5546FF] hover:text-white transition-all group">
                Explore Ecosystem <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-xl hover:bg-white/10 transition-all">
                Read Whitepaper
              </button>
            </motion.div>
          </motion.div>
        </section>

        {/* Stats Grid */}
        <section className="px-6 py-20 border-y border-white/5 bg-white/[0.02]">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
              {stats.map((stat, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="space-y-1"
                >
                  <div className="text-3xl md:text-4xl font-black text-white">{stat.value}</div>
                  <div className="text-[#5546FF] font-bold text-sm uppercase tracking-widest">{stat.label}</div>
                  <div className="text-gray-500 text-xs">{stat.sub}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Features - Bento Style */}
        <section id="features" className="px-6 py-32 max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-4">ENGINEERED FOR DEFI</h2>
            <div className="w-20 h-1 bg-[#F7931A]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Large Feature */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="md:col-span-2 relative p-8 rounded-3xl bg-gradient-to-br from-[#111] to-black border border-white/10 overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:scale-110 transition-transform duration-500">
                <Cpu size={200} className="text-[#5546FF]" />
              </div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-[#5546FF]/20 flex items-center justify-center mb-6">
                  <Shield className="text-[#5546FF]" />
                </div>
                <h3 className="text-3xl font-bold mb-4">Bitcoin Security</h3>
                <p className="text-gray-400 max-w-md text-lg leading-relaxed">
                  Stacks uses a unique consensus mechanism called Proof of Transfer (PoX) that anchors every Stacks block to a Bitcoin transaction.
                </p>
                <div className="mt-8 flex gap-4">
                  <div className="px-3 py-1 bg-white/5 rounded border border-white/10 text-xs">Decidable Logic</div>
                  <div className="px-3 py-1 bg-white/5 rounded border border-white/10 text-xs">Clarity VM</div>
                </div>
              </div>
            </motion.div>

            {/* Small Feature */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl bg-[#5546FF] text-white flex flex-col justify-between"
            >
              <Zap size={40} fill="white" />
              <div>
                <h3 className="text-2xl font-bold mb-2">sBTC</h3>
                <p className="text-white/80">
                  Trust-minimized Bitcoin on Stacks. Move BTC into smart contracts without intermediaries.
                </p>
              </div>
            </motion.div>

            {/* Middle Feature */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl bg-gradient-to-br from-[#111] to-black border border-white/10"
            >
              <div className="w-12 h-12 rounded-xl bg-[#F7931A]/20 flex items-center justify-center mb-6">
                <Code2 className="text-[#F7931A]" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Clarity Lang</h3>
              <p className="text-gray-400 text-sm">
                A safe, decidable language for smart contracts. No more re-entrancy attacks or unpredictable behavior.
              </p>
            </motion.div>

            {/* Wide Feature */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="md:col-span-2 p-8 rounded-3xl bg-[#111] border border-white/10 flex flex-col md:flex-row items-center gap-8"
            >
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-4">Nakamoto Upgrade</h3>
                <p className="text-gray-400 text-sm mb-6">
                  Bringing 100% Bitcoin finality and fast block times. This is the largest upgrade in Stacks history, making it the premier L2.
                </p>
                <button className="flex items-center gap-2 text-[#5546FF] font-bold text-sm">
                  LEARN ABOUT NAKAMOTO <ArrowUpRight size={16} />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {[1,2,3,4].map(i => <div key={i} className="w-16 h-16 rounded-lg bg-white/5 animate-pulse" />)}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Community / Socials */}
        <section id="ecosystem" className="px-6 py-32 bg-gradient-to-b from-transparent to-[#0a0a0a]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-6xl font-black mb-6">JOIN THE REVOLUTION</h2>
              <p className="text-gray-400">Connect with the global community building on Bitcoin.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { label: "Twitter", icon: <Twitter />, link: "https://twitter.com/Stacks", color: "hover:bg-blue-500" },
                { label: "Telegram", icon: <MessageCircle />, link: "https://t.me/StacksChat", color: "hover:bg-sky-600" },
                { label: "Discord", icon: <Globe />, link: "https://discord.com/invite/XYdRyhf", color: "hover:bg-indigo-600" },
                { label: "YouTube", icon: <Youtube />, link: "https://www.youtube.com/channel/UC3J2iHnyt2JtOvtGVf_jpHQ", color: "hover:bg-red-600" },
              ].map((social, i) => (
                <a 
                  key={i}
                  href={social.link}
                  target="_blank"
                  className={`p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center gap-4 transition-all duration-300 ${social.color} group`}
                >
                  <div className="group-hover:scale-110 transition-transform">
                    {social.icon}
                  </div>
                  <span className="font-bold">{social.label}</span>
                </a>
              ))}
            </div>

            {/* Developer CTA */}
            <div className="mt-20 p-12 rounded-[40px] bg-gradient-to-r from-[#5546FF] to-purple-800 relative overflow-hidden group">
              <div className="absolute -right-20 -bottom-20 opacity-20 group-hover:rotate-12 transition-transform duration-700">
                <Github size={300} />
              </div>
              <div className="relative z-10 max-w-2xl">
                <h3 className="text-3xl md:text-5xl font-black mb-6 italic italic uppercase">Developer First</h3>
                <p className="text-white/80 text-lg mb-8">
                  Access the $1T+ Bitcoin liquidity. Start building decentralized apps with Clarity and our robust developer tools.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a 
                    href="https://discord.com/invite/XYdRyhf" 
                    className="px-8 py-3 bg-white text-[#5546FF] font-black rounded-xl hover:scale-105 transition-transform flex items-center gap-2"
                  >
                    Join Discord <ExternalLink size={16} />
                  </a>
                  <button className="px-8 py-3 bg-black/20 backdrop-blur-sm border border-white/20 text-white font-black rounded-xl hover:bg-black/40 transition-all">
                    Docs
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="px-6 py-20 border-t border-white/10">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-[#5546FF] rounded-lg flex items-center justify-center transform rotate-12">
                  <Layers size={18} className="text-white -rotate-12" />
                </div>
                <span className="text-xl font-bold tracking-tighter uppercase">Stacks</span>
              </div>
              <p className="text-gray-500 max-w-sm text-sm">
                The Stacks layer brings smart contracts and decentralized apps to Bitcoin, settled on the most secure blockchain in the world.
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
              <div>
                <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-gray-400">Resources</h4>
                <ul className="space-y-4 text-sm text-gray-500">
                  <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Stacks Whitepaper</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Clarity Guide</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-gray-400">Ecosystem</h4>
                <ul className="space-y-4 text-sm text-gray-500">
                  <li><a href="#" className="hover:text-white transition-colors">sBTC</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Explorer</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Wallets</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-gray-400">Community</h4>
                <ul className="space-y-4 text-sm text-gray-500">
                  <li><a href="https://twitter.com/Stacks" className="hover:text-white transition-colors">Twitter</a></li>
                  <li><a href="https://t.me/StacksChat" className="hover:text-white transition-colors">Telegram</a></li>
                  <li><a href="https://discord.com/invite/XYdRyhf" className="hover:text-white transition-colors">Discord</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-600 text-xs">
            <p>© {new Date().getFullYear()} Stacks Open Infrastructure. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Use</a>
            </div>
          </div>
        </footer>
      </main>

      {/* Floating Action Button for Mobile */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-6 right-6 z-50 md:hidden"
      >
        <button className="w-14 h-14 bg-[#5546FF] rounded-full flex items-center justify-center shadow-lg shadow-[#5546FF]/50 border border-white/20">
          <MessageCircle className="text-white" />
        </button>
      </motion.div>
    </div>
  );
}

// Add these custom styles to your global CSS or Tailwind config if needed:
// @layer base {
//   html {
//     scroll-behavior: smooth;
//   }
// }
"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  Shield, 
  Zap, 
  Layers, 
  Globe, 
  Menu, 
  X, 
  ArrowRight, 
  ChevronRight, 
  Github, 
  Twitter, 
  ExternalLink,
  Code2,
  Cpu,
  Lock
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
    { name: 'Build', href: '#' },
    { name: 'Ecosystem', href: '#' },
    { name: 'Technology', href: '#' },
    { name: 'Community', href: '#' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-tr from-[#5546FF] to-[#F7931A] rounded-lg flex items-center justify-center">
            <Layers className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-bold tracking-tighter text-white">STACKS</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-medium text-gray-400 hover:text-white transition-colors">
              {link.name}
            </a>
          ))}
          <button className="px-5 py-2 bg-white text-black text-sm font-bold rounded-full hover:bg-[#F7931A] transition-colors">
            Get Started
          </button>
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
            className="md:hidden bg-black border-b border-white/10 px-6 py-8"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className="text-lg font-medium text-gray-400">
                  {link.name}
                </a>
              ))}
              <button className="w-full py-4 bg-[#5546FF] text-white rounded-xl font-bold">
                Get Started
              </button>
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
      {/* Animated Background Grid */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#5546FF]/20 blur-[120px] rounded-full" />
        <div className="absolute top-1/2 left-1/3 -translate-x-1/2 w-[400px] h-[400px] bg-[#F7931A]/10 blur-[100px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-[#F7931A] text-xs font-bold tracking-widest uppercase mb-8 inline-block">
            Bitcoin L2 for Smart Contracts
          </span>
          <h1 className="text-6xl md:text-8xl font-black tracking-tight text-white mb-8 leading-[0.9]">
            ACTIVATE THE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5546FF] via-[#F7931A] to-[#5546FF] animate-gradient-x">
              BITCOIN ECONOMY
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-gray-400 mb-10 leading-relaxed">
            Unleash the full potential of Bitcoin with apps and smart contracts that use Bitcoin as a secure base layer. Secure, scalable, and decentralized.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="group px-8 py-4 bg-white text-black font-bold rounded-2xl flex items-center gap-2 hover:bg-[#F7931A] transition-all duration-300 transform hover:scale-105">
              Start Building <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-2xl hover:bg-white/10 transition-all">
              Explore Ecosystem
            </button>
          </div>
        </motion.div>

        <motion.div 
          style={{ y: y1 }}
          className="mt-20 relative max-w-5xl mx-auto"
        >
          <div className="rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl p-2 overflow-hidden shadow-2xl shadow-indigo-500/10">
            <div className="bg-[#0A0A0A] rounded-xl border border-white/5 p-4 md:p-8">
              <div className="flex items-center gap-2 mb-6 border-b border-white/5 pb-4">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/20" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                  <div className="w-3 h-3 rounded-full bg-green-500/20" />
                </div>
                <div className="text-[10px] text-gray-500 font-mono ml-4 uppercase tracking-widest">clarity-smart-contract.clar</div>
              </div>
              <pre className="text-left font-mono text-sm md:text-base leading-relaxed overflow-x-auto">
                <code className="text-gray-400">
                  <span className="text-purple-400">(define-public</span> (transfer-btc (amount uint) (recipient principal))<br />
                  &nbsp;&nbsp;<span className="text-purple-400">(begin</span><br />
                  &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-blue-400">(try!</span> (stx-transfer? amount tx-sender recipient))<br />
                  &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-orange-400">(print</span> <span className="text-green-400">"Bitcoin economy activated"</span>)<br />
                  &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-blue-400">(ok</span> true)<br />
                  &nbsp;&nbsp;<span className="text-purple-400">)</span><br />
                  <span className="text-purple-400">)</span>
                </code>
              </pre>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const FeatureCard = ({ icon: Icon, title, description, delay }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    viewport={{ once: true }}
    className="group p-8 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-300 relative overflow-hidden"
  >
    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#5546FF] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    <div className="w-14 h-14 rounded-2xl bg-[#5546FF]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
      <Icon className="w-7 h-7 text-[#5546FF]" />
    </div>
    <h3 className="text-2xl font-bold text-white mb-4">{title}</h3>
    <p className="text-gray-400 leading-relaxed">{description}</p>
  </motion.div>
);

const Features = () => {
  return (
    <section className="py-32 relative bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <FeatureCard 
            icon={Shield}
            title="Bitcoin Security"
            description="Inherit the massive hash power of Bitcoin. Stacks transactions are settled on the Bitcoin blockchain every single block."
            delay={0.1}
          />
          <FeatureCard 
            icon={Code2}
            title="Clarity Contracts"
            description="A decidable smart contract language that allows you to know exactly what will happen before you execute it."
            delay={0.2}
          />
          <FeatureCard 
            icon={Zap}
            title="sBTC Integration"
            description="A trust-minimized way to move BTC between layers, enabling a truly programmable Bitcoin layer for DeFi."
            delay={0.3}
          />
          <FeatureCard 
            icon={Layers}
            title="Subnets"
            description="Scale to millions of users with high-throughput subnets that settle back to the Stacks mainnet and Bitcoin."
            delay={0.4}
          />
          <FeatureCard 
            icon={Globe}
            title="Global Ecosystem"
            description="Join a massive community of builders, creators, and developers building the future of the decentralized web."
            delay={0.5}
          />
          <FeatureCard 
            icon={Cpu}
            title="Proof of Transfer"
            description="A unique consensus mechanism that connects Stacks and Bitcoin, rewarding STX holders in BTC."
            delay={0.6}
          />
        </div>
      </div>
    </section>
  );
};

const Stats = () => {
  const stats = [
    { label: 'Market Cap', value: '$2.4B+' },
    { label: 'Smart Contracts', value: '500k+' },
    { label: 'Network Nodes', value: '7,000+' },
    { label: 'BTC Secured', value: 'Unlimited' },
  ];

  return (
    <section className="py-20 border-y border-white/5 bg-black/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-black text-white mb-2">{stat.value}</div>
              <div className="text-sm font-bold text-gray-500 uppercase tracking-widest">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-[#5546FF]/10 blur-[150px] rounded-full translate-y-1/2" />
      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
        <div className="p-12 md:p-20 rounded-[40px] border border-white/10 bg-white/[0.02] backdrop-blur-3xl">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8">
            READY TO BUILD ON THE <br />
            MOST SECURE BLOCKCHAIN?
          </h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Get started with Clarity, explore our documentation, and join thousands of developers building the next generation of apps.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="w-full sm:w-auto px-10 py-5 bg-[#5546FF] text-white font-bold rounded-2xl hover:bg-[#6b5eff] transition-all flex items-center justify-center gap-2 group">
              Read the Docs <ExternalLink className="w-5 h-5" />
            </button>
            <button className="w-full sm:w-auto px-10 py-5 bg-white text-black font-bold rounded-2xl hover:bg-gray-200 transition-all flex items-center justify-center gap-2">
              Join Discord <Twitter className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-20 bg-black border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-[#5546FF] rounded-lg flex items-center justify-center">
                <Layers className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tighter text-white">STACKS</span>
            </div>
            <p className="text-gray-500 max-w-sm text-lg">
              Empowering developers to build the future of decentralized finance, identity, and apps on Bitcoin.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Resources</h4>
            <ul className="space-y-4 text-gray-500">
              <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Whitepapers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Clarity Guide</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Hiro Tools</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Connect</h4>
            <div className="flex gap-4">
              <a href="#" className="p-3 rounded-xl bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                <Github className="w-6 h-6" />
              </a>
              <a href="#" className="p-3 rounded-xl bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="#" className="p-3 rounded-xl bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                <Globe className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-white/5 flex flex-col md:row items-center justify-between gap-6 text-gray-500 text-sm">
          <p>© 2024 Stacks Open Internet Foundation. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function StacksPage() {
  return (
    <main className="bg-black text-white selection:bg-[#F7931A] selection:text-black min-h-screen">
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <CTA />
      <Footer />
      
      {/* Decorative Blobs */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10">
        <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-[#5546FF]/5 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[10%] right-[-10%] w-[500px] h-[500px] bg-[#F7931A]/5 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
      </div>
    </main>
  );
}
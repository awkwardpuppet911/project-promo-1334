import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  Terminal, 
  Cpu, 
  Layers, 
  Zap, 
  ChevronRight, 
  Menu, 
  X, 
  Github, 
  ExternalLink, 
  Code2, 
  ShieldCheck, 
  Globe 
} from 'lucide-react';

const CyberpunkButton = ({ children, primary = false, href = "#" }: { children: React.ReactNode, primary?: boolean, href?: string }) => (
  <motion.a
    href={href}
    whileHover={{ scale: 1.05, x: 5 }}
    whileTap={{ scale: 0.95 }}
    className={`relative px-8 py-4 font-mono font-bold uppercase tracking-widest transition-all duration-300 group ${
      primary 
        ? 'bg-[#ff4a00] text-black hover:bg-white' 
        : 'border-2 border-[#ff4a00] text-[#ff4a00] hover:bg-[#ff4a00]/10'
    }`}
  >
    <span className="relative z-10 flex items-center gap-2">
      {children}
      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
    </span>
    <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-white opacity-0 group-hover:opacity-100 transition-opacity" />
    <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-white opacity-0 group-hover:opacity-100 transition-opacity" />
  </motion.a>
);

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-black/90 backdrop-blur-md border-b border-[#ff4a00]/30 py-4' : 'bg-transparent py-8'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <div className="w-10 h-10 bg-[#ff4a00] flex items-center justify-center rotate-45">
            <Layers className="-rotate-45 text-black" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-white uppercase italic">Stacks<span className="text-[#ff4a00]">.</span>Build</span>
        </motion.div>

        <div className="hidden md:flex gap-10 font-mono text-sm uppercase tracking-widest">
          {['Ecosystem', 'Clarity', 'sBTC', 'Docs'].map((item) => (
            <a key={item} href="#" className="text-gray-400 hover:text-[#ff4a00] transition-colors relative group">
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#ff4a00] transition-all group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <CyberpunkButton primary href="https://www.stacks.co/build/get-started">Start Coding</CyberpunkButton>
        </div>

        <button className="md:hidden text-[#ff4a00]" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed inset-0 bg-black z-40 flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {['Ecosystem', 'Clarity', 'sBTC', 'Docs'].map((item) => (
              <a key={item} href="#" className="text-3xl font-black uppercase italic text-white hover:text-[#ff4a00]" onClick={() => setIsOpen(false)}>
                {item}
              </a>
            ))}
            <CyberpunkButton primary href="https://www.stacks.co/build/get-started">Get Started</CyberpunkButton>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const FeatureCard = ({ icon: Icon, title, desc, delay }: { icon: any, title: string, desc: string, delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    viewport={{ once: true }}
    className="group relative p-8 bg-zinc-900 border border-white/5 hover:border-[#ff4a00]/50 transition-all"
  >
    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 transition-opacity">
      <Icon size={48} className="text-[#ff4a00]" />
    </div>
    <Icon className="text-[#ff4a00] mb-6 group-hover:scale-110 transition-transform" size={40} />
    <h3 className="text-xl font-bold text-white mb-4 uppercase font-mono tracking-tight">{title}</h3>
    <p className="text-gray-400 leading-relaxed font-light">{desc}</p>
    <div className="mt-6 flex items-center gap-2 text-[#ff4a00] text-sm font-mono opacity-0 group-hover:opacity-100 transition-opacity">
      READ_SPEC.EXE <ChevronRight size={14} />
    </div>
  </motion.div>
);

const CodeSnippet = () => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    className="bg-[#0a0a0a] border border-[#ff4a00]/20 rounded-lg overflow-hidden shadow-2xl shadow-[#ff4a00]/5"
  >
    <div className="flex items-center gap-2 px-4 py-3 bg-zinc-900 border-b border-white/5">
      <div className="flex gap-1.5">
        <div className="w-3 h-3 rounded-full bg-red-500/50" />
        <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
        <div className="w-3 h-3 rounded-full bg-green-500/50" />
      </div>
      <span className="text-xs font-mono text-gray-500 ml-4">contract.clar</span>
    </div>
    <div className="p-6 font-mono text-sm leading-relaxed overflow-x-auto">
      <div className="text-pink-500">(define-public <span className="text-blue-400">(mint-sbtc)</span></div>
      <div className="pl-4 text-gray-400">
        <div className="text-zinc-600">;; Secure Bitcoin interaction via Clarity</div>
        <div className="flex gap-2"><span className="text-pink-500">(let</span> <span className="text-white">((caller tx-sender))</span></div>
        <div className="pl-4 flex gap-2"><span className="text-pink-500">(if</span> <span className="text-yellow-400">(is-eq caller contract-owner)</span></div>
        <div className="pl-8 text-green-400">(ok true)</div>
        <div className="pl-8 text-red-400">(err u403)</div>
        <div className="pl-4">)</div>
        <div className="">)</div>
      </div>
      <div className="text-pink-500">)</div>
    </div>
  </motion.div>
);

export default function PromoPage() {
  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-[#ff4a00] selection:text-black font-sans">
      <Head>
        <title>Stacks | Build on Bitcoin</title>
        <meta name="description" content="Begin building apps and smart contracts for the growing Bitcoin DeFi ecosystem." />
      </Head>

      <Nav />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <motion.div 
          style={{ y: backgroundY }}
          className="absolute inset-0 z-0 opacity-20"
        >
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        </motion.div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="inline-flex items-center gap-2 px-3 py-1 bg-[#ff4a00]/10 border border-[#ff4a00]/30 rounded-full text-[#ff4a00] text-xs font-mono mb-8 uppercase tracking-widest"
              >
                <Zap size={14} fill="currentColor" /> Bitcoin Layer 2 is Here
              </motion.div>
              <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter leading-none mb-8 uppercase">
                Build on <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff4a00] via-orange-400 to-white">
                  Bitcoin
                </span>
              </h1>
              <p className="text-xl text-gray-400 max-w-xl mb-10 leading-relaxed font-light">
                Unlock the $1T Bitcoin economy. Use Clarity to build smart contracts that 
                see Bitcoin state and settle on the most secure network in existence.
              </p>
              <div className="flex flex-wrap gap-6">
                <CyberpunkButton primary href="https://www.stacks.co/build/get-started">Initialize Contract</CyberpunkButton>
                <CyberpunkButton>View Ecosystem</CyberpunkButton>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotateY: 20 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 1 }}
              className="relative hidden lg:block"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-[#ff4a00] to-purple-600 rounded-lg blur opacity-20 animate-pulse" />
              <CodeSnippet />
              <div className="absolute -bottom-10 -left-10 bg-zinc-900 border border-white/10 p-6 rounded shadow-2xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-500/20 rounded flex items-center justify-center text-green-500">
                    <ShieldCheck size={28} />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 font-mono uppercase">Network Status</div>
                    <div className="text-lg font-bold uppercase tracking-tighter">Verified Secure</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Marquee */}
      <div className="border-y border-white/5 bg-zinc-950 py-10 overflow-hidden">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap gap-20"
        >
          {[1,2,3,4,5].map((i) => (
            <div key={i} className="flex gap-20 items-center">
              <span className="text-4xl font-black text-white/20 uppercase tracking-tighter italic flex items-center gap-4">
                <div className="w-4 h-4 bg-[#ff4a00] rotate-45" /> Fully Programmable Bitcoin
              </span>
              <span className="text-4xl font-black text-white/20 uppercase tracking-tighter italic flex items-center gap-4">
                <div className="w-4 h-4 bg-white rotate-45" /> sBTC Integration
              </span>
              <span className="text-4xl font-black text-white/20 uppercase tracking-tighter italic flex items-center gap-4">
                <div className="w-4 h-4 bg-[#ff4a00] rotate-45" /> Decidable Smart Contracts
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Features Grid */}
      <section className="py-32 relative">
        <div className="container mx-auto px-6">
          <div className="mb-20">
            <h2 className="text-4xl font-black uppercase italic mb-4">Core Infrastructure</h2>
            <div className="w-20 h-2 bg-[#ff4a00]" />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard 
              delay={0.1}
              icon={ShieldCheck}
              title="Bitcoin Finality"
              desc="Transactions are settled directly on the Bitcoin blockchain, inheriting its massive security and decentralization."
            />
            <FeatureCard 
              delay={0.2}
              icon={Cpu}
              title="Clarity Language"
              desc="A decidable, interpreted smart contract language that prevents common bugs and re-entrancy attacks by design."
            />
            <FeatureCard 
              delay={0.3}
              icon={Globe}
              title="sBTC Economy"
              desc="A trust-minimized way to move BTC in and out of Stacks layers to fuel DeFi, NFTs, and more."
            />
            <FeatureCard 
              delay={0.4}
              icon={Terminal}
              title="Developer SDKs"
              desc="Comprehensive toolkits for JavaScript, Rust, and Go to integrate Bitcoin features into any application stack."
            />
            <FeatureCard 
              delay={0.5}
              icon={Code2}
              title="Fast Blocks"
              desc="Get responsive user experiences with Nakamoto release speed, providing sub-5 second transaction confirmations."
            />
            <FeatureCard 
              delay={0.6}
              icon={ExternalLink}
              title="Open Ecosystem"
              desc="Join thousands of developers building Hiro, Xverse, Leather, and Alexandría on the most active Bitcoin L2."
            />
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#ff4a00] -skew-y-3 translate-y-20 origin-right transition-transform" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="bg-black p-12 md:p-24 border border-white/10 flex flex-col items-center text-center">
            <h2 className="text-5xl md:text-7xl font-black uppercase italic mb-8 tracking-tighter">
              Ready to <span className="text-[#ff4a00]">Evolve</span> Bitcoin?
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mb-12">
              The next generation of decentralized finance is being built on the foundation of the world's most trusted asset. Start your journey today.
            </p>
            <CyberpunkButton primary href="https://www.stacks.co/build/get-started">
              Get Started Now
            </CyberpunkButton>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 bg-zinc-950">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-8 h-8 bg-[#ff4a00] flex items-center justify-center rotate-45">
                  <Layers size={16} className="-rotate-45 text-black" />
                </div>
                <span className="text-xl font-black tracking-tighter text-white uppercase italic">Stacks</span>
              </div>
              <p className="text-gray-500 max-w-xs font-mono text-sm">
                Leading the charge in Bitcoin Layer 2 innovation. Build the future of the internet.
              </p>
            </div>
            <div>
              <h4 className="font-mono text-white mb-6 uppercase tracking-widest text-sm underline decoration-[#ff4a00] underline-offset-8">Resources</h4>
              <ul className="space-y-4 text-gray-500 font-mono text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">GitHub</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Grant Program</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-mono text-white mb-6 uppercase tracking-widest text-sm underline decoration-[#ff4a00] underline-offset-8">Community</h4>
              <ul className="space-y-4 text-gray-500 font-mono text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Discord</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Twitter / X</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Governance</a></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5 gap-6">
            <div className="text-gray-600 text-xs font-mono uppercase tracking-widest">
              © 2024 STACKS OPEN INFRASTRUCTURE. ALL RIGHTS RESERVED.
            </div>
            <div className="flex gap-6 text-gray-500">
              <Github className="cursor-pointer hover:text-white" size={20} />
              <Globe className="cursor-pointer hover:text-white" size={20} />
            </div>
          </div>
        </div>
      </footer>

      {/* Global Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-[#ff4a00] z-[100] origin-left"
        style={{ scaleX: scrollYProgress }}
      />
    </div>
  );
}
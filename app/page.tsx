import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { 
  Zap, 
  ChevronRight, 
  Cpu, 
  Globe, 
  Lock, 
  Menu, 
  X, 
  ArrowRight, 
  Layers, 
  Pizza, 
  Cookie, 
  Coffee,
  ExternalLink,
  Twitter,
  Github
} from 'lucide-react';

const Page = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Ecosystem', href: '#ecosystem' },
    { name: 'Snack-nomics', href: '#tokenomics' },
    { name: 'Whitepaper', href: '#' },
    { name: 'Launchpad', href: '#' },
  ];

  const features = [
    {
      title: "Bitcoin Settlement",
      desc: "Every bite is secured by the most powerful network on earth via Stacks layers.",
      icon: <Lock className="w-6 h-6" />,
      color: "from-orange-500 to-red-600"
    },
    {
      title: "Yield-Bearing Snacks",
      desc: "Turn your dormant appetite into productive capital with automated stacking vaults.",
      icon: <Zap className="w-6 h-6" />,
      color: "from-purple-500 to-indigo-600"
    },
    {
      title: "DeFi Nutrition",
      desc: "Smart contract-driven calorie tracking and decentralized snack governance.",
      icon: <Layers className="w-6 h-6" />,
      color: "from-cyan-500 to-blue-600"
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-slate-100 selection:bg-orange-500/30 overflow-x-hidden font-sans">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-purple-500 to-cyan-500 z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-purple-600 rounded-xl flex items-center justify-center rotate-3 group-hover:rotate-12 transition-transform">
              <Cookie className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tighter uppercase">Stacks<span className="text-orange-500">Snacks</span></span>
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button className="px-5 py-2.5 bg-white text-black rounded-full font-bold text-sm hover:bg-orange-500 hover:text-white transition-all transform active:scale-95">
              Enter App
            </button>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-2xl flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMenuOpen(false)}
                className="text-2xl font-bold hover:text-orange-500 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button className="mt-4 px-8 py-4 bg-orange-600 text-white rounded-full font-bold">
              Connect Wallet
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-orange-500/10 via-purple-500/5 to-transparent blur-3xl -z-10" />
          
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-6">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                  </span>
                  <span className="text-xs font-mono uppercase tracking-widest text-slate-400">Mainnet Live on Stacks</span>
                </div>
                <h1 className="text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter mb-8">
                  DEFI FOR YOUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600">APPETITE.</span>
                </h1>
                <p className="text-lg md:text-xl text-slate-400 max-w-lg mb-10 leading-relaxed">
                  The first snack-based liquidity layer built on Bitcoin. 
                  Stake, snack, and stack yield with the world's most delicious protocol.
                </p>
                <div className="flex flex-wrap gap-4">
                  <button className="group relative px-8 py-4 bg-orange-600 rounded-2xl font-bold overflow-hidden transition-all hover:scale-105 active:scale-95">
                    <span className="relative z-10 flex items-center gap-2">
                      Start Snacking <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-orange-700 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                  <button className="px-8 py-4 bg-white/5 border border-white/10 rounded-2xl font-bold hover:bg-white/10 transition-colors">
                    Explore Ecosystem
                  </button>
                </div>

                <div className="mt-12 flex items-center gap-6 grayscale opacity-50">
                  <div className="text-sm font-mono tracking-tighter">SECURED BY BITCOIN</div>
                  <div className="h-[1px] w-12 bg-white/20" />
                  <div className="text-sm font-mono tracking-tighter">POWERED BY STACKS</div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="relative"
              >
                <div className="relative z-10 w-full aspect-square bg-gradient-to-br from-white/5 to-transparent border border-white/10 rounded-[3rem] backdrop-blur-sm p-8">
                  {/* Mock UI Element */}
                  <div className="w-full h-full rounded-2xl bg-black/40 border border-white/5 flex flex-col p-6 overflow-hidden">
                    <div className="flex justify-between items-center mb-8">
                      <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/50" />
                        <div className="w-3 h-3 rounded-full bg-orange-500/50" />
                        <div className="w-3 h-3 rounded-full bg-green-500/50" />
                      </div>
                      <div className="text-[10px] font-mono text-slate-500">PROTCOL_V2.0.4</div>
                    </div>
                    
                    <div className="space-y-6">
                      <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                        <div className="flex justify-between text-xs mb-2">
                          <span className="text-slate-400">Total Value Snacked (TVS)</span>
                          <span className="text-orange-500">+$2.4M</span>
                        </div>
                        <div className="text-2xl font-bold">$142,842,069.00</div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                          <Coffee className="w-5 h-5 text-purple-500 mb-2" />
                          <div className="text-[10px] text-slate-500 uppercase">Espresso Pool</div>
                          <div className="text-lg font-bold">12.4% <span className="text-[10px] text-green-500">APY</span></div>
                        </div>
                        <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                          <Pizza className="w-5 h-5 text-orange-500 mb-2" />
                          <div className="text-[10px] text-slate-500 uppercase">Pepperoni LPs</div>
                          <div className="text-lg font-bold">48.2% <span className="text-[10px] text-green-500">APY</span></div>
                        </div>
                      </div>

                      <div className="mt-4 h-24 w-full bg-gradient-to-t from-orange-500/20 to-transparent rounded-lg relative overflow-hidden">
                         <motion.div 
                          className="absolute inset-0 border-t-2 border-orange-500"
                          animate={{ 
                            y: [0, 10, 5, 15, 0],
                            opacity: [0.5, 1, 0.8, 1, 0.5]
                          }}
                          transition={{ duration: 4, repeat: Infinity }}
                          style={{
                            clipPath: 'polygon(0 50%, 20% 40%, 40% 60%, 60% 30%, 80% 70%, 100% 50%, 100% 100%, 0% 100%)'
                          }}
                         />
                      </div>
                    </div>
                  </div>
                  
                  {/* Floating elements */}
                  <motion.div 
                    animate={{ y: [0, -20, 0] }}
                    transition={{ duration: 5, repeat: Infinity }}
                    className="absolute -top-10 -right-10 p-6 bg-slate-900 border border-white/10 rounded-3xl shadow-2xl"
                  >
                    <Cookie className="w-12 h-12 text-orange-500" />
                  </motion.div>
                </div>
                
                {/* Background Glow */}
                <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-purple-600/20 blur-[100px] -z-10" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Feature Grid */}
        <section id="ecosystem" className="py-24 bg-white/5">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col items-center mb-20 text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Why Stacks Snacks?</h2>
              <div className="w-20 h-1.5 bg-orange-500 rounded-full" />
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="group p-8 rounded-[2rem] bg-black border border-white/5 hover:border-white/20 transition-all"
                >
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    {f.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{f.title}</h3>
                  <p className="text-slate-400 leading-relaxed mb-6">{f.desc}</p>
                  <button className="flex items-center gap-2 text-sm font-bold text-orange-500 group-hover:gap-4 transition-all uppercase tracking-widest">
                    Learn More <ChevronRight className="w-4 h-4" />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Bento Stats Section */}
        <section className="py-24 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-auto md:h-[600px]">
              <div className="md:col-span-2 md:row-span-2 bg-gradient-to-br from-orange-500 to-purple-700 rounded-[3rem] p-12 flex flex-col justify-end relative group overflow-hidden">
                <div className="absolute top-10 right-10 opacity-20 group-hover:scale-110 transition-transform duration-700">
                  <Globe className="w-64 h-64 text-white" />
                </div>
                <h3 className="text-5xl font-bold text-white mb-4 relative z-10">Real Yield.<br/>Real Food.</h3>
                <p className="text-white/80 text-lg relative z-10 max-w-sm">
                  Our algorithm correlates local snack availability with block difficulty to ensure maximum satiety.
                </p>
              </div>
              
              <div className="bg-zinc-900 rounded-[2.5rem] p-8 border border-white/5 flex flex-col justify-between">
                <div className="text-slate-500 font-mono text-sm uppercase">Transactions</div>
                <div className="text-4xl font-black">1.2M+</div>
              </div>
              
              <div className="bg-zinc-900 rounded-[2.5rem] p-8 border border-white/5 flex flex-col justify-between">
                <div className="text-slate-500 font-mono text-sm uppercase">Snack Nodes</div>
                <div className="text-4xl font-black">8,402</div>
              </div>

              <div className="md:col-span-2 bg-zinc-900 rounded-[2.5rem] p-8 border border-white/5 flex items-center justify-between group cursor-pointer hover:bg-zinc-800 transition-colors">
                <div>
                  <div className="text-orange-500 font-mono text-sm uppercase mb-2">Community Governed</div>
                  <div className="text-2xl font-bold">Join the Snack DAO</div>
                </div>
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-orange-500 transition-colors">
                  <ExternalLink className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="bg-white rounded-[4rem] p-12 md:p-20 text-black overflow-hidden relative"
            >
              {/* Decorative background snacks */}
              <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 rotate-12 opacity-10">
                <Pizza size={200} />
              </div>
              <div className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 -rotate-12 opacity-10">
                <Cookie size={200} />
              </div>

              <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 relative z-10">
                HUNGRY FOR <br/>YIELD?
              </h2>
              <p className="text-xl text-black/60 mb-10 max-w-lg mx-auto relative z-10">
                The kitchen is open. Connect your Hiro or Xverse wallet to start earning $SNACK today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
                <button className="px-10 py-5 bg-black text-white rounded-2xl font-bold hover:scale-105 transition-all shadow-2xl">
                  Connect Wallet
                </button>
                <button className="px-10 py-5 bg-transparent border-2 border-black/10 rounded-2xl font-bold hover:bg-black/5 transition-all">
                  Read Litepaper
                </button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-white/5 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                  <Cookie className="text-white w-5 h-5" />
                </div>
                <span className="text-xl font-bold tracking-tighter uppercase">StacksSnacks</span>
              </div>
              <p className="text-slate-500 max-w-xs leading-relaxed">
                Reinventing the way the world snacks through the power of Bitcoin layers and smart-contract automation.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6">Product</h4>
              <ul className="space-y-4 text-slate-500 text-sm">
                <li><a href="#" className="hover:text-orange-500 transition-colors">Stacks Dex</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Liquidity Pools</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Yield Farm</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Snack NFTs</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Resources</h4>
              <ul className="space-y-4 text-slate-500 text-sm">
                <li><a href="#" className="hover:text-orange-500 transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Github</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Brand Assets</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Security Audit</a></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5 gap-6">
            <p className="text-slate-500 text-sm">
              © 2024 Stacks Snacks Protocol. All rights preserved (and stacked).
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><Github size={20} /></a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors">
                <div className="w-5 h-5 bg-slate-500 rounded-full" />
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Background Noise/Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[100] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
};

export default Page;
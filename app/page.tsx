import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { 
  ArrowRight, 
  Menu, 
  X, 
  Zap, 
  Layers, 
  Cpu, 
  Globe, 
  ChevronRight, 
  Twitter, 
  Github, 
  ExternalLink,
  Search,
  ArrowUpRight
} from 'lucide-react';

const FEATURED_POSTS = [
  {
    id: 1,
    category: "Ecosystem",
    title: "The Nakamoto Release: A New Era for Bitcoin Layer 2s",
    excerpt: "Exploring how the upcoming upgrade brings faster blocks and Bitcoin finality to the Stacks network.",
    author: "Stacks Foundation",
    date: "Oct 24, 2023",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=2000"
  },
  {
    id: 2,
    category: "Development",
    title: "Clarinet: Streamlining Clarity Smart Contract Testing",
    excerpt: "New features in the Clarinet toolchain make it easier than ever to ship secure Bitcoin apps.",
    author: "Hiro Systems",
    date: "Oct 21, 2023",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1644088379091-d574269d422f?auto=format&fit=crop&q=80&w=2000"
  },
  {
    id: 3,
    category: "Innovation",
    title: "sBTC: Bridging Bitcoin Liquidity to DeFi",
    excerpt: "How a trust-minimized 1:1 Bitcoin-backed asset unlocks $1T in latent capital for developers.",
    author: "Core Contributors",
    date: "Oct 18, 2023",
    readTime: "12 min read",
    image: "https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&q=80&w=2000"
  }
];

const CATEGORIES = ["All", "Ecosystem", "Engineering", "Community", "Governance", "Events"];

export default function StacksBlog() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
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

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 font-sans selection:bg-orange-500/30 selection:text-orange-200">
      <Head>
        <title>Stacks Blog | Content from the Ecosystem</title>
        <meta name="description" content="Learn about the latest updates on the leading Bitcoin Layer 2." />
      </Head>

      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-600 via-purple-600 to-orange-500 z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/10 py-4' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center space-x-2 group cursor-pointer">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-purple-700 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
              <Layers className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-bold tracking-tighter uppercase italic">Stacks <span className="text-orange-500">Blog</span></span>
          </div>

          <div className="hidden md:flex items-center space-x-10">
            {['Ecosystem', 'Developers', 'Community', 'About'].map((item) => (
              <a key={item} href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors tracking-widest uppercase">
                {item}
              </a>
            ))}
            <button className="px-6 py-2 bg-white text-black font-bold rounded-full hover:bg-orange-500 hover:text-white transition-all duration-300 flex items-center space-x-2">
              <span>Subscribe</span>
              <Zap size={16} fill="currentColor" />
            </button>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={30} /> : <Menu size={30} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-2xl md:hidden flex flex-col items-center justify-center space-y-8"
          >
            {['Ecosystem', 'Developers', 'Community', 'About'].map((item) => (
              <a key={item} href="#" className="text-3xl font-bold hover:text-orange-500 transition-colors" onClick={() => setIsMenuOpen(false)}>
                {item}
              </a>
            ))}
            <button className="mt-8 px-10 py-4 bg-orange-600 rounded-full font-bold">Subscribe Now</button>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section className="relative pt-44 pb-20 px-6 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-orange-500/10 blur-[120px] rounded-full -z-10" />
          <div className="absolute top-40 right-0 w-[400px] h-[400px] bg-purple-600/10 blur-[100px] rounded-full -z-10" />
          
          <div className="max-w-7xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-3xl"
            >
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-orange-500/30 bg-orange-500/5 text-orange-500 text-xs font-bold uppercase tracking-widest mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                </span>
                <span>The Ecosystem Update</span>
              </div>
              <h1 className="text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter mb-8">
                BITCOIN <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-white to-purple-500">INNOVATION</span> <br />
                UNLEASHED.
              </h1>
              <p className="text-xl text-slate-400 mb-10 max-w-xl leading-relaxed">
                Dive deep into the latest technical breakthroughs, ecosystem launches, and engineering updates on the leading Bitcoin Layer 2.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-orange-600 to-purple-600 rounded-full blur opacity-40 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                  <button className="relative px-8 py-4 bg-black rounded-full font-bold flex items-center space-x-3 leading-none">
                    <span>Read Latest News</span>
                    <ArrowUpRight size={20} className="text-orange-500" />
                  </button>
                </div>
                <button className="px-8 py-4 bg-white/5 border border-white/10 rounded-full font-bold hover:bg-white/10 transition-colors">
                  Submit a Project
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Categories Bar */}
        <section className="sticky top-[80px] z-30 bg-black/60 backdrop-blur-md border-y border-white/5 py-4">
          <div className="max-w-7xl mx-auto px-6 overflow-x-auto no-scrollbar flex items-center space-x-8">
            <Search className="text-slate-500 shrink-0" size={20} />
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-sm font-bold uppercase tracking-widest whitespace-nowrap transition-all ${
                  activeCategory === cat ? 'text-orange-500 border-b-2 border-orange-500' : 'text-slate-500 hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Featured Section */}
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              
              {/* Main Featured Card */}
              <motion.div 
                whileHover={{ y: -10 }}
                className="lg:col-span-8 group cursor-pointer relative"
              >
                <div className="relative h-[500px] w-full overflow-hidden rounded-[2rem] border border-white/10">
                  <img 
                    src={FEATURED_POSTS[0].image} 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60" 
                    alt="Main Post" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-10">
                    <span className="px-4 py-1 bg-orange-600 rounded-full text-xs font-bold mb-4 inline-block">{FEATURED_POSTS[0].category}</span>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 max-w-2xl leading-tight group-hover:text-orange-400 transition-colors">
                      {FEATURED_POSTS[0].title}
                    </h2>
                    <div className="flex items-center space-x-4 text-slate-300 text-sm">
                      <span className="font-bold text-white underline underline-offset-4 decoration-orange-500">{FEATURED_POSTS[0].author}</span>
                      <span>•</span>
                      <span>{FEATURED_POSTS[0].date}</span>
                      <span>•</span>
                      <span>{FEATURED_POSTS[0].readTime}</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Sidebar Cards */}
              <div className="lg:col-span-4 flex flex-col gap-6">
                {FEATURED_POSTS.slice(1, 3).map((post) => (
                  <motion.div 
                    key={post.id}
                    whileHover={{ x: 10 }}
                    className="flex-1 bg-white/5 rounded-3xl p-6 border border-white/10 hover:border-orange-500/50 transition-all cursor-pointer group"
                  >
                    <span className="text-orange-500 text-xs font-bold uppercase tracking-tighter mb-3 inline-block">
                      {post.category}
                    </span>
                    <h3 className="text-xl font-bold mb-4 group-hover:text-orange-400 transition-colors">{post.title}</h3>
                    <div className="flex items-center justify-between mt-auto">
                       <span className="text-xs text-slate-500">{post.readTime}</span>
                       <ArrowRight size={18} className="text-slate-500 group-hover:text-orange-500 group-hover:translate-x-2 transition-all" />
                    </div>
                  </motion.div>
                ))}
                
                <div className="flex-1 bg-gradient-to-br from-purple-900/40 to-orange-900/40 rounded-3xl p-8 border border-white/10 flex flex-col justify-center">
                  <h3 className="text-2xl font-bold mb-2">Build on Bitcoin</h3>
                  <p className="text-slate-400 text-sm mb-6">Ready to create the next generation of trustless applications?</p>
                  <button className="flex items-center space-x-2 text-white font-bold group">
                    <span>Developer Portal</span>
                    <ExternalLink size={16} className="group-hover:rotate-45 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Content Grid */}
        <section className="py-20 px-6 bg-[#080808]">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-end justify-between mb-16">
              <div>
                <h2 className="text-4xl font-bold mb-4">Latest Insights</h2>
                <div className="h-1 w-20 bg-orange-600" />
              </div>
              <div className="hidden md:flex space-x-2">
                <button className="p-3 border border-white/10 rounded-full hover:bg-white hover:text-black transition-colors">
                  <ChevronRight size={24} className="rotate-180" />
                </button>
                <button className="p-3 border border-white/10 rounded-full hover:bg-white hover:text-black transition-colors">
                  <ChevronRight size={24} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <motion.article 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <div className="relative aspect-video rounded-2xl overflow-hidden mb-6 border border-white/5">
                    <img 
                      src={`https://images.unsplash.com/photo-${1550000000000 + (i * 100000)}?auto=format&fit=crop&q=80&w=800`} 
                      className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                      alt="Article"
                    />
                    <div className="absolute top-4 left-4">
                      <div className="px-3 py-1 bg-black/80 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-widest border border-white/10">
                        Technical
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="text-orange-500 font-bold text-xs uppercase tracking-tighter">October 15, 2023</div>
                    <h3 className="text-2xl font-bold leading-tight group-hover:text-orange-400 transition-colors">
                      Unlocking the Power of Clarity: A Deep Dive into Post-Conditions
                    </h3>
                    <p className="text-slate-400 text-sm line-clamp-2">
                      Safety first. Learn how post-conditions provide an extra layer of security for users interacting with Stacks smart contracts.
                    </p>
                    <div className="pt-4 flex items-center space-x-4 border-t border-white/5">
                      <div className="w-8 h-8 rounded-full bg-slate-800" />
                      <span className="text-xs font-bold text-slate-300">Marvin Janssen</span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
            
            <div className="mt-20 flex justify-center">
               <button className="px-12 py-5 border-2 border-white/10 rounded-full font-bold hover:bg-white hover:text-black transition-all transform hover:scale-105">
                 View All Posts
               </button>
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-32 px-6 relative">
          <div className="max-w-5xl mx-auto rounded-[3rem] bg-gradient-to-br from-orange-600 to-purple-800 p-[1px]">
            <div className="bg-black rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 p-10 opacity-10">
                <BitcoinLogo className="w-64 h-64 rotate-12" />
              </div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl md:text-6xl font-black mb-6">DON'T MISS A <span className="text-orange-500 italic">BLOCK.</span></h2>
                <p className="text-slate-400 text-lg mb-12 max-w-2xl mx-auto">
                  Join 50,000+ developers and Bitcoin enthusiasts getting weekly insights delivered straight to their inbox.
                </p>
                <form className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
                  <input 
                    type="email" 
                    placeholder="satoshi@bitcoin.org" 
                    className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-orange-500 transition-colors"
                  />
                  <button className="px-8 py-4 bg-orange-500 text-white font-black rounded-2xl hover:bg-orange-400 transition-all flex items-center justify-center space-x-2">
                    <span>JOIN NOW</span>
                    <ArrowRight size={20} />
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-black pt-20 pb-10 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 md:col-span-1">
               <div className="flex items-center space-x-2 mb-8">
                <Layers className="text-orange-500 w-8 h-8" />
                <span className="text-xl font-black uppercase tracking-tighter">Stacks</span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed mb-8">
                The leading Bitcoin Layer 2. Enable smart contracts, DeFi, and apps on the world's most secure blockchain.
              </p>
              <div className="flex space-x-4">
                <Twitter className="text-slate-500 hover:text-white cursor-pointer" size={20} />
                <Github className="text-slate-500 hover:text-white cursor-pointer" size={20} />
                <Globe className="text-slate-500 hover:text-white cursor-pointer" size={20} />
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 uppercase text-xs tracking-[0.2em] text-orange-500">Ecosystem</h4>
              <ul className="space-y-4 text-slate-400 text-sm font-medium">
                <li className="hover:text-white cursor-pointer transition-colors">Explorer</li>
                <li className="hover:text-white cursor-pointer transition-colors">Hiro Wallet</li>
                <li className="hover:text-white cursor-pointer transition-colors">ALEX DeFi</li>
                <li className="hover:text-white cursor-pointer transition-colors">Gamma NFT Marketplace</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 uppercase text-xs tracking-[0.2em] text-orange-500">Developers</h4>
              <ul className="space-y-4 text-slate-400 text-sm font-medium">
                <li className="hover:text-white cursor-pointer transition-colors">Documentation</li>
                <li className="hover:text-white cursor-pointer transition-colors">Clarity Language</li>
                <li className="hover:text-white cursor-pointer transition-colors">Grants Program</li>
                <li className="hover:text-white cursor-pointer transition-colors">Mainnet Status</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 uppercase text-xs tracking-[0.2em] text-orange-500">Legal</h4>
              <ul className="space-y-4 text-slate-400 text-sm font-medium">
                <li className="hover:text-white cursor-pointer transition-colors">Privacy Policy</li>
                <li className="hover:text-white cursor-pointer transition-colors">Terms of Service</li>
                <li className="hover:text-white cursor-pointer transition-colors">Cookie Policy</li>
                <li className="hover:text-white cursor-pointer transition-colors">Disclaimer</li>
              </ul>
            </div>
          </div>
          
          <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-slate-600 text-[10px] font-bold tracking-widest uppercase">
            <div>© 2023 STACKS FOUNDATION. BUILT ON BITCOIN.</div>
            <div className="mt-4 md:mt-0 flex items-center space-x-6">
              <span className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span>Stacks Mainnet: Healthy</span>
              </span>
              <span className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span>Bitcoin: Block 813,421</span>
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Action Button */}
      <motion.button 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 w-14 h-14 bg-orange-600 rounded-full flex items-center justify-center shadow-2xl shadow-orange-600/40 z-50 md:hidden"
      >
        <Zap className="text-white" fill="white" />
      </motion.button>
      
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap');
        
        body {
          font-family: 'Space Grotesk', sans-serif;
          background-color: #050505;
        }

        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}

function BitcoinLogo({ className }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 64 64" 
      fill="currentColor" 
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M63.04 39.74c-4.27 17.16-21.73 27.65-38.92 23.36C6.93 58.85-3.56 41.38.74 24.22 5.01 7.04 22.47-3.45 39.66.84c17.18 4.29 27.67 21.76 23.38 38.9m-11.85-9.35c.78-5.21-3.21-8.01-8.67-9.88l1.77-7.1-4.32-1.08-1.72 6.91c-1.13-.28-2.31-.55-3.47-.81l1.73-6.95-4.32-1.08-1.77 7.1c-.94-.21-1.85-.43-2.73-.65l.01-.04-5.96-1.49-1.15 4.61s3.21.73 3.14.78c1.75.44 2.07 1.6 2.02 2.52l-2.03 8.13c.12.03.28.07.45.14-.15-.04-.31-.08-.47-.12l-2.84 11.39c-.21.53-.76 1.32-1.99.89.04.06-3.14-.78-3.14-.78l-2.15 4.96 5.62 1.4c1.04.26 2.07.54 3.08.8l-1.82 7.32 4.32 1.08 1.77-7.1c1.18.32 2.33.61 3.44.89l-1.76 7.07 4.32 1.08 1.82-7.3c7.38 1.4 12.92.83 15.25-5.84 1.88-5.37-.09-8.47-3.98-10.49 2.83-.65 4.96-2.51 5.53-6.35m-9.89 13.88c-1.34 5.37-10.37 2.47-13.3 1.74l2.37-9.51c2.93.73 12.31 2.18 10.93 7.77m1.34-13.97c-1.22 4.9-8.73 2.41-11.18 1.8l2.15-8.61c2.45.61 10.27 1.75 9.03 6.81" />
    </svg>
  );
}
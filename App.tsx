
import React, { useState, useEffect } from 'react';
import { AirdropCard } from './components/AirdropCard';
import { BrutalButton } from './components/BrutalButton';
import { GeminiScanner } from './components/GeminiScanner';
import { Ticker } from './components/Ticker';
import { LearnView } from './components/LearnView';
import { GuidesView } from './components/GuidesView';
import { ThemeToggle } from './components/ThemeToggle';
import { AirdropDetailModal } from './components/AirdropDetailModal';
import { SAMPLE_AIRDROPS } from './constants';
import { FilterType, Airdrop } from './types';
import { 
  Menu, 
  Target, 
  ArrowRight,
  Radio,
  Book,
  MousePointerClick,
  Zap
} from 'lucide-react';

type ViewState = 'home' | 'learn' | 'guides';

const App: React.FC = () => {
  const [filter, setFilter] = useState<FilterType>(FilterType.ALL);
  const [showScanner, setShowScanner] = useState(false);
  const [scannerQuery, setScannerQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [selectedAirdrop, setSelectedAirdrop] = useState<Airdrop | null>(null);

  // Update DOM class when dark mode changes
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const filteredAirdrops = SAMPLE_AIRDROPS.filter(drop => {
    if (filter === FilterType.ALL) return true;
    if (filter === FilterType.LIVE) return drop.status === 'Live';
    if (filter === FilterType.UPCOMING) return drop.status === 'Upcoming' || drop.status === 'Rumored';
    if (filter === FilterType.HIGH_POTENTIAL) return drop.potential === '$$$$';
    return true;
  });

  const handleAnalyze = (name: string) => {
    setScannerQuery(`Analyze the airdrop strategy for ${name}. Is it worth it?`);
    setShowScanner(true);
    // Scroll to scanner if on mobile
    if (window.innerWidth < 1024) {
      setTimeout(() => {
        document.getElementById('scanner-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  const handleViewDetails = (drop: Airdrop) => {
    setSelectedAirdrop(drop);
  };

  const navigateTo = (view: ViewState) => {
    setCurrentView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (currentView !== 'home') {
      setCurrentView('home');
      // Wait for render cycle to switch views before scrolling
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          const headerOffset = 80;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
          });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        const headerOffset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    }
  };

  return (
    // Added overflow-x-hidden and w-full to prevent horizontal scroll issues on mobile
    // Added pt-[62px] to compensate for the fixed header height
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-hidden flex flex-col relative transition-colors duration-300 pt-[62px]">
      
      {/* Detail Modal */}
      {selectedAirdrop && (
        <AirdropDetailModal 
          data={selectedAirdrop} 
          onClose={() => setSelectedAirdrop(null)} 
        />
      )}

      {/* Fixed Navbar - Explicit height 62px */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-black border-b-2 border-black dark:border-white h-[62px] brutal-shadow-sm transition-colors flex items-center">
        {/* Container ensures alignment matches the body content */}
        <div className="container mx-auto px-4 md:px-8 lg:px-12 flex justify-between items-center w-full">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigateTo('home')}>
            <div className="shrink-0 w-10 h-10 flex items-center justify-center overflow-hidden">
               <img 
                  src="https://github.com/rey-mystic/official-image/blob/main/Blue%20and%20White%20Modern%20Drop%20Typography%20Logo%20(1).png?raw=true" 
                  alt="Catch The Drops Logo" 
                  className="w-full h-full object-contain"
               />
            </div>
            <h1 className="text-xl sm:text-2xl font-black uppercase tracking-tighter block text-black dark:text-white truncate">
              Catch<span className="text-[#3B82F6]">The</span>Drops
            </h1>
          </div>

          {/* Desktop Menu - Hidden on Tablet (md), Visible on Large (lg) */}
          <div className="hidden lg:flex gap-4 items-center">
            <BrutalButton variant="outline" className="py-1 px-4 text-sm" onClick={() => handleNavClick('about-section')}>About</BrutalButton>
            <BrutalButton variant="outline" className="py-1 px-4 text-sm" onClick={() => handleNavClick('feed-section')}>Drops</BrutalButton>
            <BrutalButton variant="primary" className="py-1 px-4 text-sm flex items-center gap-2">
              Connect Wallet <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"/>
            </BrutalButton>
            
            <ThemeToggle darkMode={darkMode} toggleDarkMode={toggleDarkMode} className="ml-2" />
          </div>

          {/* Tablet & Mobile Menu Button - Visible on md, Hidden on lg */}
          <div className="flex gap-2 lg:hidden">
            <ThemeToggle darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
            <button 
              className={`
                relative overflow-hidden p-2 border-2 border-black dark:border-white 
                bg-white dark:bg-black 
                hover:bg-gray-100 dark:hover:bg-gray-800 
                transition-all duration-300 brutal-shadow-sm 
                w-10 h-10 flex items-center justify-center 
                active:scale-90 active:rotate-12
                group text-black dark:text-white
              `}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </nav>
      
      {/* Mobile/Tablet Menu Dropdown - Fixed positioning matching nav height */}
      {mobileMenuOpen && (
        <div className="fixed top-[62px] left-0 right-0 lg:hidden bg-[#3B82F6] border-b-2 border-black dark:border-white p-4 flex flex-col gap-2 z-40 shadow-xl">
           <BrutalButton variant="outline" fullWidth onClick={() => handleNavClick('about-section')}>About</BrutalButton>
           <BrutalButton variant="outline" fullWidth onClick={() => handleNavClick('feed-section')}>Drops</BrutalButton>
           <BrutalButton variant="secondary" fullWidth>Connect Wallet</BrutalButton>
        </div>
      )}

      {/* VIEW: HOME */}
      {currentView === 'home' && (
        <>
          {/* Hero Section */}
          <header className="bg-white dark:bg-black relative overflow-hidden transition-colors min-h-[calc(100vh-62px)] flex flex-col justify-center py-12">
            
            {/* --- CLEAN BACKGROUND ANIMATIONS --- */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
                
                {/* --- CELESTIAL ARC --- */}
                {/* 
                    Fixed Position: Top Left Edge (left-0)
                    Animation: 
                    - Sun: Slides DOWN (Sets) when Night
                    - Moon: Drops IN from Top when Night
                */}
                <div className="absolute top-[8%] left-0 z-10 w-40 h-40 md:w-56 md:h-56 flex items-center justify-center">
                   
                   {/* SUN: Large Yellow Circle (No Border, Heavy Glow) */}
                   {/* Animation: Rises from Bottom / Sets to Bottom */}
                   <div className={`
                      absolute inset-0 flex items-center justify-center
                      transition-all duration-[1200ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]
                      ${!darkMode 
                        ? 'translate-y-0 translate-x-[30%] opacity-100 rotate-0' // Day: Visible
                        : 'translate-y-[200%] translate-x-[30%] opacity-0 rotate-45'} // Night: Sets Down
                   `}>
                      {/* Sun Design: Yellow Circle, NO Border, Intense Glow */}
                      <div className="w-24 h-24 md:w-48 md:h-48 bg-[#EBF400] rounded-full shadow-[0_0_80px_20px_rgba(235,244,0,0.6)]"></div>
                   </div>

                   {/* MOON (NIGHT): Large Crescent (Bright White, Glowing) */}
                   {/* Animation: Drops from Top / Lifts to Top */}
                   <div className={`
                      absolute inset-0 flex items-center justify-center
                      transition-all duration-[1200ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]
                      ${darkMode 
                        ? 'translate-y-0 translate-x-[30%] opacity-100 rotate-0' // Night: Visible (Dropped in)
                        : '-translate-y-[200%] translate-x-[30%] opacity-0 -rotate-45'} // Day: Lifts Up
                   `}>
                      {/* Crescent Moon SVG */}
                      <svg 
                        viewBox="0 0 24 24" 
                        fill="currentColor" 
                        className="w-24 h-24 md:w-48 md:h-48 text-white drop-shadow-[0_0_50px_rgba(255,255,255,0.9)]"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                         <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                      </svg>
                   </div>
                </div>

                {/* --- NIGHT MODE: SCATTERED AESTHETIC STARS --- */}
                {/* Only visible in Dark Mode - They twinkle and fade in/out */}
                <div className={`absolute inset-0 transition-all duration-1000 ${darkMode ? 'opacity-100' : 'opacity-0 translate-y-[-20px]'}`}>
                   {/* Reusable Gemini Sparkle Path for Background Stars */}
                   {[
                     // Top Right Area
                     { t: '10%', l: '80%', s: 'w-6 h-6', d: '0s' },
                     { t: '20%', l: '90%', s: 'w-4 h-4', d: '1.5s' },
                     { t: '5%', l: '60%', s: 'w-3 h-3', d: '0.5s' },
                     
                     // Top Left Area
                     { t: '15%', l: '10%', s: 'w-4 h-4', d: '2s' },
                     { t: '25%', l: '25%', s: 'w-5 h-5', d: '0.8s' },
                     
                     // Bottom Left Area
                     { t: '70%', l: '15%', s: 'w-8 h-8', d: '1.2s' },
                     { t: '80%', l: '5%', s: 'w-4 h-4', d: '0.3s' },
                     { t: '60%', l: '10%', s: 'w-3 h-3', d: '1.8s' },

                     // Bottom Right Area
                     { t: '65%', l: '85%', s: 'w-6 h-6', d: '0.7s' },
                     { t: '85%', l: '75%', s: 'w-5 h-5', d: '1.1s' },
                     { t: '75%', l: '95%', s: 'w-4 h-4', d: '2.2s' },

                     // Center / Random
                     { t: '40%', l: '40%', s: 'w-4 h-4', d: '1.6s' },
                     { t: '50%', l: '90%', s: 'w-3 h-3', d: '0.4s' },
                     { t: '30%', l: '50%', s: 'w-5 h-5', d: '2.5s' },
                     { t: '55%', l: '20%', s: 'w-3 h-3', d: '0.9s' },
                   ].map((star, i) => (
                      <div 
                        key={i} 
                        className="absolute text-white animate-pulse" 
                        style={{ top: star.t, left: star.l, animationDelay: star.d }}
                      >
                        <svg viewBox="0 0 24 24" fill="currentColor" className={`${star.s} drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]`}>
                          <path d="M12 0C13.5 7 17 10.5 24 12C17 13.5 13.5 17 12 24C10.5 17 7 13.5 0 12C7 10.5 10.5 7 12 0Z" />
                        </svg>
                      </div>
                   ))}
                </div>

                {/* Grid of small Plus signs (Kept as subtle texture) */}
                <div className="absolute top-[5%] right-[5%] text-gray-300 dark:text-gray-800 opacity-30">
                   <div className="w-4 h-4 border-l border-t border-current"></div>
                </div>
                <div className="absolute bottom-[5%] left-[5%] text-gray-300 dark:text-gray-800 opacity-30">
                   <div className="w-4 h-4 border-r border-b border-current"></div>
                </div>

            </div>

            {/* Background Grid Pattern (Subtle) - Behind everything */}
            <div className="absolute inset-0 opacity-10 dark:opacity-20 pointer-events-none z-0" 
                style={{backgroundImage: `linear-gradient(${darkMode ? '#fff' : '#000'} 2px, transparent 2px), linear-gradient(90deg, ${darkMode ? '#fff' : '#000'} 2px, transparent 2px)`, backgroundSize: '40px 40px' }}>
            </div>

            <div className="container mx-auto px-4 md:px-8 lg:px-12 relative z-20">
              <div className="max-w-4xl mx-auto text-center">
                <div className="inline-block bg-[#FF4D4D] text-white px-3 py-1 mb-6 border-2 border-black dark:border-white font-mono font-bold transform -rotate-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]">
                  BETA V.1.0
                </div>
                <h1 className="text-5xl md:text-7xl lg:text-9xl font-black mb-8 uppercase tracking-tight leading-[0.9] text-black dark:text-white">
                  Don't Miss <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3B82F6] to-[#EBF400] 
                    drop-shadow-[1px_1px_0_rgba(0,0,0,1)] dark:drop-shadow-[1px_1px_0_rgba(255,255,255,1)]
                    lg:drop-shadow-[2px_2px_0_rgba(0,0,0,1)] lg:dark:drop-shadow-[2px_2px_0_rgba(255,255,255,1)]
                    [-webkit-text-stroke:1px_black] dark:[-webkit-text-stroke:1px_white] 
                    md:[-webkit-text-stroke:2px_black] md:dark:[-webkit-text-stroke:2px_white]
                    lg:[-webkit-text-stroke:3px_black] lg:dark:[-webkit-text-stroke:3px_white]"
                  >
                    The Next Big
                  </span>
                  <br/> Drop
                </h1>
                <p className="text-lg md:text-2xl font-bold font-mono mb-10 max-w-2xl mx-auto text-black dark:text-gray-300 leading-normal">
                  The brutalist airdrop aggregator. AI-powered analysis. Zero fluff.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <BrutalButton 
                    variant="outline" 
                    className="w-full sm:w-auto text-lg px-8 py-4 flex items-center justify-center gap-2"
                    onClick={() => navigateTo('learn')}
                  >
                      Learn It First <Book />
                  </BrutalButton>
                  <BrutalButton 
                    className="w-full sm:w-auto text-lg px-8 py-4 flex items-center justify-center gap-2 border-black dark:border-white"
                    onClick={() => handleNavClick('feed-section')}
                  >
                      Start Hunting <Target />
                  </BrutalButton>
                </div>
              </div>
            </div>

            {/* OCEAN WAVES ANIMATION - REVISED SEAMLESS LOOP & VISIBLE ON HERO */}
            {/* Placed absolute bottom so it's visible on load. Transparent bg to show grid. */}
            <div className="absolute bottom-0 left-0 w-full h-24 md:h-32 lg:h-48 overflow-hidden z-10 pointer-events-none">
              {/* Layer 1: Back Wave (Slower, Lighter Blue) */}
              <div className="absolute bottom-0 left-0 w-[200%] h-full flex animate-wave-slow">
                  <svg className="w-1/2 h-full" viewBox="0 0 1440 320" preserveAspectRatio="none">
                    {/* Seamless Path: Start Y(220) == End Y(220) */}
                    <path fill="#60A5FA" fillOpacity="1" d="M0,220 C350,150 500,300 720,270 C950,240 1150,150 1440,220 V320 H0 Z"></path>
                  </svg>
                  <svg className="w-1/2 h-full" viewBox="0 0 1440 320" preserveAspectRatio="none">
                    <path fill="#60A5FA" fillOpacity="1" d="M0,220 C350,150 500,300 720,270 C950,240 1150,150 1440,220 V320 H0 Z"></path>
                  </svg>
              </div>

              {/* Layer 2: Front Wave (Faster, Main Blue) */}
              <div className="absolute bottom-0 left-0 w-[200%] h-full flex animate-wave z-10">
                  <svg className="w-1/2 h-full" viewBox="0 0 1440 320" preserveAspectRatio="none">
                    {/* Seamless Path: Start Y(256) == End Y(256) */}
                    <path fill="#3B82F6" fillOpacity="1" d="M0,256 C300,350 500,150 720,200 C950,250 1200,350 1440,256 V320 H0 Z"></path>
                  </svg>
                  <svg className="w-1/2 h-full" viewBox="0 0 1440 320" preserveAspectRatio="none">
                    <path fill="#3B82F6" fillOpacity="1" d="M0,256 C300,350 500,150 720,200 C950,250 1200,350 1440,256 V320 H0 Z"></path>
                  </svg>
              </div>
            </div>
          </header>

          {/* About Section (Replaces Dashboard Intro) */}
          <section id="about-section" className="bg-[#EBF400] text-black border-b-2 border-black dark:border-white py-16">
            <div className="container mx-auto px-4 md:px-8 lg:px-12">
               <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  <div className="lg:col-span-5 flex flex-col items-center text-center">
                     <div className="w-28 h-28 mb-6">
                        <img 
                          src="https://github.com/rey-mystic/official-image/blob/main/Blue%20and%20White%20Modern%20Drop%20Typography%20Logo%20(1).png?raw=true" 
                          alt="Catch The Drops" 
                          className="w-full h-full object-contain"
                        />
                     </div>
                     <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tight mb-4 leading-none">
                        We Catch.<br/> You Hunt.
                     </h2>
                     <div className="w-24 h-2 bg-black mb-6"></div>
                  </div>
                  <div className="lg:col-span-7 font-mono text-lg md:text-xl font-bold leading-relaxed">
                     <p className="mb-6">
                        CATCH THE DROPS is the <span className="bg-black text-white px-1">anti-noise</span> aggregator for airdrop hunters. 
                        We filter out the scams, the rug-pulls, and the time-wasters.
                     </p>
                     <p className="mb-8">
                        Our platform uses AI to analyze protocols, assess risk, and calculate potential payoff. 
                        Stop scrolling Twitter. Start hunting signal.
                     </p>
                     {/* Added flex-wrap and justify-center to prevent cutoff on mobile */}
                     <div className="flex gap-4 flex-wrap justify-center lg:justify-start">
                        <div className="flex items-center gap-2 border-2 border-black px-3 py-1 bg-white">
                           <MousePointerClick size={16} /> Curated Lists
                        </div>
                        <div className="flex items-center gap-2 border-2 border-black px-3 py-1 bg-white">
                           <Zap size={16} /> AI Analysis
                        </div>
                        <div className="flex items-center gap-2 border-2 border-black px-3 py-1 bg-white">
                           <Target size={16} /> Strategy Guides
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          </section>

          <Ticker />

          {/* Main Content Grid */}
          <main className="flex-grow container mx-auto px-4 md:px-8 lg:px-12 py-12 md:py-20" id="feed-section">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Sidebar Filters */}
              <aside className="lg:col-span-3">
                <div className="sticky top-20">
                  <div className="bg-white dark:bg-black border-2 border-black dark:border-white p-4 brutal-shadow mb-8 transition-colors">
                    <h3 className="font-bold text-xl mb-4 border-b-2 border-black dark:border-white pb-2 flex items-center gap-2 text-black dark:text-white">
                      <Radio className="animate-pulse text-red-500"/> FILTERS
                    </h3>
                    <div className="space-y-2">
                      {[
                        { label: 'All Protocols', type: FilterType.ALL },
                        { label: 'Live Now', type: FilterType.LIVE },
                        { label: 'Upcoming', type: FilterType.UPCOMING },
                        { label: 'High Potential', type: FilterType.HIGH_POTENTIAL },
                      ].map((f) => (
                        <button
                          key={f.type}
                          onClick={() => setFilter(f.type)}
                          className={`
                            w-full text-left font-mono font-bold p-2 border-2 transition-all
                            ${filter === f.type 
                              ? 'bg-[#121212] text-white border-black dark:border-white translate-x-1 translate-y-1' 
                              : 'bg-white dark:bg-gray-800 text-black dark:text-white border-black dark:border-white hover:bg-gray-100 dark:hover:bg-gray-700 hover:translate-x-1 hover:translate-y-1'}
                          `}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Promo Box */}
                  <div className="bg-[#EBF400] border-2 border-black dark:border-white p-4 text-black brutal-shadow">
                    <h3 className="font-bold text-2xl uppercase mb-2">Pro Access</h3>
                    <p className="font-mono text-sm mb-4">Unlock automated hunting scripts and wallet clustering.</p>
                    <BrutalButton variant="outline" fullWidth className="text-black dark:text-white dark:bg-black dark:border-white">Upgrade Now</BrutalButton>
                  </div>
                </div>
              </aside>

              {/* Feed */}
              <section className="lg:col-span-6 space-y-8">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end border-b-2 border-black dark:border-white pb-2 gap-2">
                    <h2 className="text-3xl md:text-4xl font-black uppercase text-black dark:text-white">Active Drops</h2>
                    <span className="font-mono font-bold bg-[#3B82F6] text-white px-2 border-2 border-black dark:border-white w-fit">{filteredAirdrops.length} DETECTED</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredAirdrops.map((drop) => (
                    <AirdropCard 
                      key={drop.id} 
                      data={drop} 
                      onAnalyze={handleAnalyze} 
                      onDetails={handleViewDetails}
                    />
                  ))}
                </div>
                
                <div className="flex justify-center pt-8">
                  <BrutalButton variant="outline" className="gap-2 flex items-center">
                    Load More Protocols <ArrowRight />
                  </BrutalButton>
                </div>
              </section>

              {/* Right Panel / Scanner */}
              <aside className="lg:col-span-3" id="scanner-section">
                <div className={`sticky top-20 transition-all duration-500 h-[600px] ${showScanner ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-50'}`}>
                    {showScanner ? (
                      <GeminiScanner initialQuery={scannerQuery} onClose={() => setShowScanner(false)} />
                    ) : (
                      <div 
                        className="bg-[#121212] border-2 border-black dark:border-white h-full flex flex-col items-center justify-center text-white cursor-pointer hover:bg-[#222] transition-colors brutal-shadow p-6 text-center"
                        onClick={() => setShowScanner(true)}
                      >
                        <Target size={64} className="mb-4 text-[#3B82F6]" />
                        <h3 className="text-2xl font-bold uppercase mb-2">AI Analyst Offline</h3>
                        <p className="font-mono text-sm text-gray-400">Click to activate Gemini Neural Link</p>
                      </div>
                    )}
                </div>
              </aside>

            </div>
          </main>
        </>
      )}

      {/* VIEW: LEARN */}
      {currentView === 'learn' && (
        <LearnView onNavigate={navigateTo} />
      )}

      {/* VIEW: GUIDES */}
      {currentView === 'guides' && (
        <GuidesView onNavigate={navigateTo} />
      )}

      {/* Footer */}
      <footer className="bg-black text-white border-t-2 border-white py-12 mt-auto">
        <div className="container mx-auto px-4 md:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h2 className="text-3xl font-black uppercase mb-4 text-[#3B82F6]">Catch The Drops</h2>
            <p className="font-mono text-sm text-gray-400 max-w-md">
              The premier brutalist dashboard for hunting crypto airdrops. 
              Powered by advanced AI to help you find signal in the noise.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-xl uppercase mb-4 border-b-2 border-white inline-block">Links</h4>
            <ul className="space-y-2 font-mono text-sm">
              <li><button onClick={() => navigateTo('learn')} className="hover:text-[#3B82F6]">Education</button></li>
              <li><button onClick={() => navigateTo('guides')} className="hover:text-[#3B82F6]">Strategy Guides</button></li>
              <li><a href="#" className="hover:text-[#3B82F6]">API Access</a></li>
            </ul>
          </div>
          <div>
             <h4 className="font-bold text-xl uppercase mb-4 border-b-2 border-white inline-block">Social</h4>
             <div className="flex gap-4">
                <div className="w-10 h-10 bg-white border-2 border-[#3B82F6] hover:bg-[#3B82F6] transition-colors"></div>
                <div className="w-10 h-10 bg-white border-2 border-[#3B82F6] hover:bg-[#3B82F6] transition-colors"></div>
                <div className="w-10 h-10 bg-white border-2 border-[#3B82F6] hover:bg-[#3B82F6] transition-colors"></div>
             </div>
          </div>
        </div>
        <div className="container mx-auto px-4 md:px-8 lg:px-12 mt-12 pt-8 border-t border-gray-800 text-center font-mono text-xs text-gray-500">
           © 2024 CATCH THE DROPS. ALL RIGHTS RESERVED. DO NOT GET REKT.
        </div>
      </footer>
    </div>
  );
};

export default App;

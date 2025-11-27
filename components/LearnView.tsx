
import React from 'react';
import { BrutalButton } from './BrutalButton';
import { Gift, Target, Users, Zap, HelpCircle, ArrowRight, MessageSquare, AlertTriangle } from 'lucide-react';

interface LearnViewProps {
  onNavigate: (view: 'home' | 'learn' | 'guides') => void;
}

export const LearnView: React.FC<LearnViewProps> = ({ onNavigate }) => {
  return (
    <div className="container mx-auto px-4 md:px-8 lg:px-12 py-12 md:py-20 animate-in fade-in slide-in-from-bottom-4 duration-500 min-h-[85vh]">
      {/* Header */}
      <div className="mb-12 md:mb-20 text-center">
        <div className="inline-block bg-[#EBF400] px-4 py-2 border-2 border-black dark:border-white mb-4 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]">
           <span className="font-mono font-bold uppercase text-black">Airdrop Academy 101</span>
        </div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase text-black dark:text-white mb-6 leading-tight">
          WTF Is An <span className="text-[#3B82F6] underline decoration-4 decoration-black dark:decoration-white underline-offset-8">Airdrop?</span>
        </h1>
        <p className="text-xl md:text-2xl font-mono max-w-3xl mx-auto text-gray-700 dark:text-gray-300">
          Free money? Marketing stunt? Decentralization mechanism? <br/>
          <span className="font-bold bg-black text-white dark:bg-white dark:text-black px-1">Yes.</span>
        </p>
      </div>

      {/* Definition & Objectives Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 md:mb-24">
        {/* Definition Card */}
        <div className="bg-white dark:bg-[#121212] border-2 border-black dark:border-white p-8 lg:p-12 brutal-shadow relative overflow-hidden group">
           <HelpCircle className="absolute -right-4 -bottom-4 w-32 h-32 text-gray-100 dark:text-gray-800 transform rotate-12 group-hover:rotate-0 transition-transform duration-500" />
           <h2 className="text-3xl font-black uppercase mb-4 relative z-10 text-black dark:text-white">The Definition</h2>
           <p className="font-mono text-sm md:text-base leading-relaxed relative z-10 text-gray-800 dark:text-gray-200">
             An airdrop is the free distribution of tokens from a crypto project to users as a reward for helping build, test, or use its product. It typically involves activities such as testnet participation, bridging, staking, providing liquidity, running nodes or validators, engaging on platforms like X (Kaito, Cookie, etc.), or obtaining specific roles in the project's Discord community. Beyond these, airdrops can also be given to users who meet certain snapshot criteria, hold specific tokens, use partner ecosystems, contribute content, report bugs, support community growth, or simply interact with the project early without realizing they are eligible. In many cases, projects use airdrops to recognize early adopters and encourage broader on-chain engagement across their entire ecosystem.
           </p>
        </div>
        
        {/* Objective Card (Updated Content) */}
        <div className="bg-[#3B82F6] border-2 border-black dark:border-white p-8 lg:p-12 brutal-shadow flex flex-col justify-center text-white">
           <h2 className="text-3xl font-black uppercase mb-6 border-b-2 border-black inline-block w-fit">The Objective</h2>
           <div className="space-y-6">
             <div className="relative">
               <h3 className="text-xl font-black uppercase text-black mb-1 flex items-center gap-2">
                 <Target size={24} className="shrink-0" /> Expand User Adoption
               </h3>
               <p className="font-mono text-sm md:text-base pl-8 font-medium opacity-90">
                 Attract new users and increase on-chain activity through active participation.
               </p>
             </div>
             <div className="relative">
               <h3 className="text-xl font-black uppercase text-black mb-1 flex items-center gap-2">
                 <Users size={24} className="shrink-0" /> Reward Early Supporters
               </h3>
               <p className="font-mono text-sm md:text-base pl-8 font-medium opacity-90">
                 Appreciate early contributors who help grow and test the ecosystem.
               </p>
             </div>
             <div className="relative">
                <h3 className="text-xl font-black uppercase text-black mb-1 flex items-center gap-2">
                  <Zap size={24} className="shrink-0" /> Strengthen Ecosystem Growth
                </h3>
                <p className="font-mono text-sm md:text-base pl-8 font-medium opacity-90">
                  Introduce the product broadly and solidify the ecosystem ahead of the token launch.
                </p>
             </div>
           </div>
        </div>
      </div>

      {/* Types Grid (Updated Content) */}
      <h2 className="text-4xl md:text-5xl font-black uppercase text-center mb-10 text-black dark:text-white">
        Know Your <span className="bg-[#EBF400] text-black px-2">Drops</span>
      </h2>
      
      {/* Changed to grid-cols-3 to accommodate 5 items nicely */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16 md:mb-24">
        {[
          { 
            icon: <Zap size={32} />, 
            title: 'Testnet Airdrop', 
            desc: 'Reward for testing the project on trial networks using free faucet tokens.', 
            color: 'bg-white dark:bg-gray-800' 
          },
          { 
            icon: <Target size={32} />, 
            title: 'Mainnet Airdrop', 
            desc: 'Reward for using the live product with real assets, usually giving bigger returns for active users.', 
            color: 'bg-white dark:bg-gray-800' 
          },
          { 
            icon: <Gift size={32} />, 
            title: 'Retroactive Airdrop', 
            desc: 'Rewards given unexpectedly to early users based on past activity without prior notice.', 
            color: 'bg-white dark:bg-gray-800' 
          },
          { 
            icon: <Users size={32} />, 
            title: 'Task / Hold / Referral Airdrop', 
            desc: 'Rewards from completing quests, staking or holding certain tokens, or inviting new users through referral programs.', 
            color: 'bg-white dark:bg-gray-800' 
          },
          { 
            icon: <MessageSquare size={32} />, 
            title: 'Social / Yapping Airdrop', 
            desc: 'Rewards for engaging publicly on platforms like X, Kaito, Cookie, or Phaver to support the project’s visibility and growth.', 
            color: 'bg-white dark:bg-gray-800' 
          },
        ].map((item, i) => (
          <div key={i} className={`${item.color} border-2 border-black dark:border-white p-6 brutal-shadow hover:-translate-y-2 transition-transform h-full flex flex-col`}>
            <div className="mb-4 text-[#3B82F6]">{item.icon}</div>
            <h3 className="text-xl font-black uppercase mb-3 text-black dark:text-white leading-tight min-h-[3rem] flex items-center">{item.title}</h3>
            <p className="font-mono text-sm text-gray-700 dark:text-gray-300 leading-relaxed flex-grow">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* --- AIRDROP GUIDE ROADMAP --- */}
      <div className="max-w-3xl mx-auto mb-20 md:mb-32">
        <div className="bg-[#4ADE80] border-2 border-black dark:border-white p-4 mb-10 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] transform -rotate-1">
           <h2 className="text-2xl md:text-4xl font-black uppercase text-center text-black flex items-center justify-center gap-3">
             <span className="text-3xl md:text-4xl"></span> Airdrop Guide Roadmap
           </h2>
        </div>

        <div className="relative pl-8 md:pl-12 space-y-12">
           {/* Vertical Line */}
           <div className="absolute left-[15px] md:left-[19px] top-4 bottom-0 w-1 bg-black dark:bg-white"></div>

           {/* Step 1 */}
           <div className="relative">
              <div className="absolute -left-[30px] md:-left-[36px] w-8 h-8 md:w-10 md:h-10 bg-black text-white flex items-center justify-center font-bold text-lg border-2 border-black dark:border-white z-10 shadow-[2px_2px_0px_0px_#888]">1</div>
              <div className="bg-white dark:bg-[#121212] border-2 border-black dark:border-white p-6 brutal-shadow group hover:translate-x-1 transition-transform">
                 <h3 className="text-xl font-black uppercase mb-4 border-b-2 border-black dark:border-white pb-2 inline-block text-black dark:text-white">PREPARE TOOLS (OPTIONAL)</h3>
                 <ul className="list-disc pl-5 space-y-2 font-mono text-sm md:text-base mb-4 text-gray-800 dark:text-gray-300">
                    <li><span className="font-bold bg-gray-200 dark:bg-gray-800 px-1">Device:</span> Smartphone or Laptop/PC (recommended).</li>
                    <li><span className="font-bold bg-gray-200 dark:bg-gray-800 px-1">Email:</span> New gmail for airdrop only.</li>
                    <li><span className="font-bold bg-gray-200 dark:bg-gray-800 px-1">Wallet:</span> MetaMask, Rabby, Keplr, OKX.</li>
                    <li><span className="font-bold bg-gray-200 dark:bg-gray-800 px-1">Global Exchange:</span> Bitget/Binance/OKX/Bybit etc.</li>
                    <li><span className="font-bold bg-gray-200 dark:bg-gray-800 px-1">Local Exchange:</span> Pintu/Bittime/Tokocrypto etc.</li>
                    <li><span className="font-bold bg-gray-200 dark:bg-gray-800 px-1">Funds:</span> Prepare required funds per project guidelines.</li>
                 </ul>
                 <div className="border-2 border-dashed border-black dark:border-white p-3 bg-gray-50 dark:bg-gray-900 font-mono text-xs md:text-sm text-black dark:text-white">
                    <span className="font-bold">💡 Tips:</span> Use a separate wallet specifically for airdrops.
                 </div>
              </div>
           </div>

           {/* Step 2 */}
           <div className="relative">
              <div className="absolute -left-[30px] md:-left-[36px] w-8 h-8 md:w-10 md:h-10 bg-white text-black border-2 border-black flex items-center justify-center font-bold text-lg z-10 shadow-[2px_2px_0px_0px_#000]">2</div>
              <div className="bg-white dark:bg-[#121212] border-2 border-black dark:border-white p-6 brutal-shadow group hover:translate-x-1 transition-transform">
                 <h3 className="text-xl font-black uppercase mb-4 text-black dark:text-white">FOLLOW OFFICIAL SOURCES</h3>
                 <p className="font-mono mb-4 text-sm md:text-base text-gray-700 dark:text-gray-300">Look for projects with strong funding & big partners.</p>
                 <div className="bg-blue-50 dark:bg-blue-900/20 border-2 border-[#3B82F6] p-3 font-bold text-sm md:text-base text-[#3B82F6]">
                    Legit Sources: X/Twitter, Official Discord, Galxe, Zealy, Dropstab.
                 </div>
              </div>
           </div>

           {/* Step 3 */}
           <div className="relative">
              <div className="absolute -left-[30px] md:-left-[36px] w-8 h-8 md:w-10 md:h-10 bg-white text-black border-2 border-black flex items-center justify-center font-bold text-lg z-10 shadow-[2px_2px_0px_0px_#000]">3</div>
              <div className="bg-white dark:bg-[#121212] border-2 border-black dark:border-white p-6 brutal-shadow group hover:translate-x-1 transition-transform">
                 <h3 className="text-xl font-black uppercase mb-4 text-black dark:text-white">PERFORM ORGANIC ACTIVITIES</h3>
                 <div className="space-y-3 font-mono text-sm md:text-base text-gray-800 dark:text-gray-300">
                    <div className="flex items-start gap-3">
                       <div className="w-5 h-5 border-2 border-black dark:border-white flex items-center justify-center shrink-0 font-bold bg-[#EBF400] text-black">✓</div>
                       <span><span className="font-bold">On-chain:</span> Swap, Bridge, Mint NFT, Stake.</span>
                    </div>
                    <div className="flex items-start gap-3">
                       <div className="w-5 h-5 border-2 border-black dark:border-white flex items-center justify-center shrink-0 font-bold bg-[#EBF400] text-black">✓</div>
                       <span><span className="font-bold">Testnet:</span> Claim faucet, try features, report bugs.</span>
                    </div>
                    <div className="flex items-start gap-3">
                       <div className="w-5 h-5 border-2 border-black dark:border-white flex items-center justify-center shrink-0 font-bold bg-[#EBF400] text-black">✓</div>
                       <span><span className="font-bold">Off-chain:</span> Join Discord, verify, Galxe quests.</span>
                    </div>
                 </div>
              </div>
           </div>

           {/* Step 4 */}
           <div className="relative">
              <div className="absolute -left-[30px] md:-left-[36px] w-8 h-8 md:w-10 md:h-10 bg-white text-black border-2 border-black flex items-center justify-center font-bold text-lg z-10 shadow-[2px_2px_0px_0px_#000]">4</div>
              <div className="bg-white dark:bg-[#121212] border-2 border-black dark:border-white p-6 brutal-shadow group hover:translate-x-1 transition-transform">
                 <h3 className="text-xl font-black uppercase mb-4 text-black dark:text-white">RECORD ALL ACTIVITIES</h3>
                 <p className="font-mono mb-4 text-sm md:text-base text-gray-700 dark:text-gray-300">Use Google Sheet / Notion.</p>
                 <div className="border-2 border-black dark:border-white p-4 text-sm md:text-base font-mono bg-[#EBF400] text-black transform rotate-1">
                    <span className="font-bold border-b-2 border-black">RECORD:</span> Wallet, Chain, Date, Activity, & Points. <br/>
                    Important to not forget and track easily when claiming.
                 </div>
              </div>
           </div>

           {/* Step 5 */}
            <div className="relative">
              <div className="absolute -left-[30px] md:-left-[36px] w-8 h-8 md:w-10 md:h-10 bg-white text-black border-2 border-black flex items-center justify-center font-bold text-lg z-10 shadow-[2px_2px_0px_0px_#000]">5</div>
              <div className="bg-white dark:bg-[#121212] border-2 border-black dark:border-white p-6 brutal-shadow group hover:translate-x-1 transition-transform">
                 <h3 className="text-xl font-black uppercase mb-4 text-black dark:text-white">NATURAL ACTIVITY</h3>
                 <p className="font-mono mb-4 text-sm md:text-base text-gray-700 dark:text-gray-300">Airdrops count organic activity, not spam.</p>
                 <div className="bg-black text-white p-2 font-bold font-mono mb-3 inline-block border-2 border-white dark:border-gray-500">
                    Target: 4-10 transactions per week.
                 </div>
                 <p className="font-mono text-sm text-[#FF4D4D] font-bold flex items-center gap-2">
                    <AlertTriangle size={16} /> Use different features, don't spam 50 tx in 3 minutes!
                 </p>
              </div>
           </div>

           {/* Step 6 */}
           <div className="relative">
              <div className="absolute -left-[30px] md:-left-[36px] w-8 h-8 md:w-10 md:h-10 bg-black text-white border-2 border-black dark:border-white flex items-center justify-center font-bold text-lg z-10 shadow-[2px_2px_0px_0px_#888]">6</div>
              <div className="bg-white dark:bg-[#121212] border-2 border-black dark:border-white p-6 brutal-shadow group hover:translate-x-1 transition-transform">
                 <h3 className="text-xl font-black uppercase mb-4 text-black dark:text-white">CHECK SNAPSHOT & CLAIM</h3>
                 <ul className="list-disc pl-5 space-y-2 font-mono text-sm md:text-base text-gray-800 dark:text-gray-300">
                    <li>Check snapshot requirements.</li>
                    <li>Ensure correct wallet.</li>
                    <li className="font-bold text-[#FF4D4D] bg-red-50 dark:bg-red-900/20 px-1 inline-block">Claim only via official website!</li>
                 </ul>
              </div>
           </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-black dark:bg-white text-white dark:text-black border-2 border-black dark:border-white p-8 md:p-16 text-center relative overflow-hidden">
        <div className="relative z-10 flex flex-col items-center">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6">Ready to go deeper?</h2>
          <p className="font-mono text-lg mb-8 max-w-xl mx-auto">
            Understanding the basics is just step one. Learn the advanced strategies to hunt efficiently and avoid getting Sybil flagged.
          </p>
          <BrutalButton 
            variant="secondary" 
            className="text-xl px-12 py-4 flex items-center gap-3 animate-pulse"
            onClick={() => onNavigate('guides')}
          >
            Learn It More! <ArrowRight strokeWidth={3} />
          </BrutalButton>
        </div>
        
        {/* Background Pattern */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" 
             style={{backgroundImage: 'repeating-linear-gradient(45deg, #333 0, #333 1px, transparent 0, transparent 50%)', backgroundSize: '10px 10px'}}>
        </div>
      </div>
    </div>
  );
};

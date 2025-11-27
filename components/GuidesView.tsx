
import React from 'react';
import { BrutalButton } from './BrutalButton';
import { ArrowLeft, Lock, Activity, Search, AlertTriangle, Wallet, Layers, ShieldAlert } from 'lucide-react';

interface GuidesViewProps {
  onNavigate: (view: 'home' | 'learn' | 'guides') => void;
}

export const GuidesView: React.FC<GuidesViewProps> = ({ onNavigate }) => {
  const guides = [
    {
      title: "Wallet Hygiene 101",
      icon: <Wallet className="text-[#3B82F6]" size={32} />,
      difficulty: "Essential",
      desc: "Never use your main holding wallet for airdrop hunting. Create specialized 'Burner' wallets. Revoke approvals regularly using Revoke.cash to prevent drains.",
      tags: ["Security", "Setup"]
    },
    {
      title: "The Sybil Defense",
      icon: <Lock className="text-[#EBF400]" size={32} />,
      difficulty: "Advanced",
      desc: "Protocols hate bots. Avoid 'Sybil' detection by varying your transaction amounts, days of activity, and avoiding sending funds between your own hunting wallets.",
      tags: ["Strategy", "Safety"]
    },
    {
      title: "Volume & Frequency",
      icon: <Activity className="text-[#FF4D4D]" size={32} />,
      difficulty: "Medium",
      desc: "Most retroactive or mainnet drops have tiers. more volume and more unique active days/months are common cutoffs. Don't just swap once and leave.",
      tags: ["Hunting", "Criteria"]
    },
    {
      title: "Finding Alpha",
      icon: <Search className="text-[#3B82F6]" size={32} />,
      difficulty: "Hard",
      desc: "Don't wait for influencers. Check DefiLlama 'Raises' section to see which protocols raised VC money but don't have a token yet. That is your target list.",
      tags: ["Research", "Alpha"]
    },
    {
      title: "SCAM ALERT!",
      icon: <ShieldAlert className="text-[#FF4D4D]" size={32} />,
      difficulty: "CRITICAL",
      desc: "Never share your wallet’s seed phrase with anyone, it gives full access to your wallet. Ignore fake “admin” DMs; real admins or moderators will never message you first. Always double-check links to make sure they come from the official domain, not a fake one. Be cautious of wallet drainers, often triggered by suspicious smart contracts, review every on-chain transaction carefully before signing.",
      tags: ["Security", "Warning"]
    }
  ];

  return (
    <div className="container mx-auto px-4 md:px-8 lg:px-12 py-12 md:py-20 animate-in slide-in-from-right-8 duration-500 min-h-[85vh]">
      
      <div className="flex items-center gap-4 mb-8 md:mb-12">
        <button 
          onClick={() => onNavigate('learn')} 
          className="bg-white dark:bg-black border-2 border-black dark:border-white p-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          <ArrowLeft size={24} className="text-black dark:text-white" />
        </button>
        <h1 className="text-3xl md:text-5xl font-black uppercase text-black dark:text-white">
          Hunter's <span className="text-[#3B82F6]">Manual</span>
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Main Content: Guides List */}
        <div className="md:col-span-2 space-y-6">
          {guides.map((guide, idx) => (
            <div key={idx} className={`bg-white dark:bg-[#121212] border-l-8 ${guide.difficulty === 'CRITICAL' ? 'border-l-[#FF4D4D]' : 'border-l-[#3B82F6]'} border-y-2 border-r-2 border-black dark:border-white p-6 md:p-8 brutal-shadow hover:translate-x-2 transition-transform`}>
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-4">
                  <div className="bg-black dark:bg-white p-2 border-2 border-black dark:border-white">{guide.icon}</div>
                  <h3 className="text-xl md:text-2xl font-black uppercase text-black dark:text-white">{guide.title}</h3>
                </div>
                <span className={`font-mono text-xs font-bold px-2 py-1 uppercase text-black dark:text-white border-2 border-black dark:border-white ${guide.difficulty === 'CRITICAL' ? 'bg-[#FF4D4D] text-white' : 'bg-gray-200 dark:bg-gray-800'}`}>
                  {guide.difficulty}
                </span>
              </div>
              <p className="font-mono text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                {guide.desc}
              </p>
              <div className="flex gap-2 flex-wrap">
                {guide.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-bold uppercase bg-[#EBF400] text-black px-2 py-1 border border-black">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar: Checklist */}
        <div className="md:col-span-1">
          <div className="sticky top-20 bg-[#EBF400] border-2 border-black dark:border-white p-6 brutal-shadow">
            <h3 className="text-xl md:text-2xl font-black uppercase mb-4 flex items-center gap-2">
              <AlertTriangle className="text-black" />
              Quick Check
            </h3>
            <div className="space-y-4 font-mono text-sm text-black">
              <label className="flex items-start gap-2 cursor-pointer hover:opacity-70 transition-opacity">
                <input type="checkbox" className="mt-1 w-4 h-4 border-2 border-black shrink-0" />
                <span>Have you revoked old contracts this month?</span>
              </label>
              <label className="flex items-start gap-2 cursor-pointer hover:opacity-70 transition-opacity">
                <input type="checkbox" className="mt-1 w-4 h-4 border-2 border-black shrink-0" />
                <span>Is your ETH balance > 0.01 on mainnet? (Sybil filter)</span>
              </label>
              <label className="flex items-start gap-2 cursor-pointer hover:opacity-70 transition-opacity">
                <input type="checkbox" className="mt-1 w-4 h-4 border-2 border-black shrink-0" />
                <span>Did you vote on Snapshot governance proposals?</span>
              </label>
              <label className="flex items-start gap-2 cursor-pointer hover:opacity-70 transition-opacity">
                <input type="checkbox" className="mt-1 w-4 h-4 border-2 border-black shrink-0" />
                <span>Are you using a VPN for geo-blocked drops?</span>
              </label>
            </div>
            
            <div className="mt-8 border-t-2 border-black pt-4">
              <p className="font-bold uppercase mb-2">Need Scripts?</p>
              <BrutalButton fullWidth variant="primary" className="text-sm">
                Get Github Repo
              </BrutalButton>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 text-center">
        <BrutalButton variant="outline" className="px-8 py-4" onClick={() => onNavigate('home')}>
          Return to Dashboard
        </BrutalButton>
      </div>
    </div>
  );
};

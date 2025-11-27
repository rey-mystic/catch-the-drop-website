import React, { useState, useRef, useEffect } from 'react';
import { Send, Cpu, X, Terminal } from 'lucide-react';
import { analyzeAirdrop } from '../services/geminiService';
import { ChatMessage } from '../types';

interface GeminiScannerProps {
  initialQuery?: string;
  onClose?: () => void;
}

export const GeminiScanner: React.FC<GeminiScannerProps> = ({ initialQuery, onClose }) => {
  const [query, setQuery] = useState(initialQuery || '');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'DROP_BOT_V2 ONLINE. READY TO SCAN PROTOCOLS. ASK ME ANYTHING.' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialQuery) {
        handleSend(initialQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQuery]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const newMessages: ChatMessage[] = [...messages, { role: 'user', text }];
    setMessages(newMessages);
    setIsLoading(true);
    setQuery('');

    const response = await analyzeAirdrop(text);
    
    setMessages([...newMessages, { role: 'model', text: response }]);
    setIsLoading(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend(query);
    }
  };

  return (
    <div className="bg-[#121212] border-2 border-black dark:border-white text-white h-full flex flex-col font-mono brutal-shadow relative">
       {/* Scanner Header */}
       <div className="bg-white dark:bg-black dark:text-white text-black p-2 border-b-2 border-black dark:border-white flex justify-between items-center">
         <div className="flex items-center gap-2">
            <Cpu className="animate-pulse" />
            <span className="font-bold uppercase tracking-widest">AI_SCANNER_PROTOCOL</span>
         </div>
         {onClose && (
           <button onClick={onClose} className="hover:bg-red-500 hover:text-white p-1 border-2 border-black dark:border-white transition-colors">
             <X size={20} />
           </button>
         )}
       </div>

       {/* Chat Area */}
       <div 
         ref={scrollRef}
         className="flex-grow p-4 overflow-y-auto space-y-4 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"
       >
         {messages.map((msg, idx) => (
           <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
             <div className={`
               max-w-[85%] p-3 border-2 
               ${msg.role === 'user' 
                 ? 'bg-[#EBF400] border-black text-black rounded-tl-xl rounded-bl-xl rounded-br-xl' 
                 : 'bg-[#3B82F6] border-white text-white rounded-tr-xl rounded-br-xl rounded-bl-xl brutal-shadow-sm'}
             `}>
               {msg.role === 'model' && <Terminal size={14} className="mb-1 opacity-50" />}
               <p className="whitespace-pre-wrap text-sm leading-relaxed font-bold">{msg.text}</p>
             </div>
           </div>
         ))}
         {isLoading && (
           <div className="flex justify-start">
             <div className="bg-[#3B82F6] border-2 border-white text-white p-3 rounded-tr-xl rounded-br-xl rounded-bl-xl">
                <span className="animate-pulse">ANALYZING BLOCKCHAIN DATA...</span>
             </div>
           </div>
         )}
       </div>

       {/* Input Area */}
       <div className="p-4 bg-[#222] border-t-2 border-white">
         <div className="flex gap-2">
           <input
             type="text"
             value={query}
             onChange={(e) => setQuery(e.target.value)}
             onKeyDown={handleKeyDown}
             placeholder="ENTER COMMAND OR TOKEN..."
             className="flex-grow bg-black border-2 border-white text-[#3B82F6] p-3 focus:outline-none focus:border-[#3B82F6] placeholder-gray-600 font-bold"
           />
           <button 
             onClick={() => handleSend(query)}
             disabled={isLoading}
             className="bg-white text-black border-2 border-white p-3 hover:bg-[#3B82F6] hover:text-white transition-colors disabled:opacity-50"
           >
             <Send size={20} />
           </button>
         </div>
         <div className="mt-2 text-[10px] text-gray-500 flex justify-between">
           <span>SYSTEM: ONLINE</span>
           <span>LATENCY: 12ms</span>
         </div>
       </div>
    </div>
  );
};
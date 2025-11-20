import React, { useState } from 'react';
import { Sparkles, Send, Copy, Check, Zap, Terminal } from 'lucide-react';
import { generateSocialCopy } from '../services/geminiService';
import { SocialPostResult, CopyTone } from '../types';

export const SocialGenerator: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [tone, setTone] = useState<CopyTone>(CopyTone.UNHINGED);
  const [results, setResults] = useState<SocialPostResult[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoading(true);
    setResults(null);
    
    try {
      const data = await generateSocialCopy(topic, tone);
      setResults(data);
    } catch (error) {
      console.error("Failed to generate", error);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <section id="playground" className="py-24 bg-black relative border-t border-white/10">
       {/* Decorative noise */}
       <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay pointer-events-none"></div>

       <div className="container mx-auto px-6 relative z-10">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 text-center md:text-left">
             <div>
                <div className="flex items-center justify-center md:justify-start gap-2 text-brand-red mb-4">
                   <Zap size={16} className="fill-brand-red" />
                   <span className="text-xs font-bold uppercase tracking-[0.2em]">AI Lab Beta</span>
                </div>
                <h2 className="text-4xl md:text-6xl font-display uppercase text-white">
                   The Digital <span className="text-transparent text-stroke">Brain</span>
                </h2>
             </div>
             <p className="text-gray-400 max-w-sm mx-auto md:mx-0 md:text-right text-sm font-light">
                Generate social copy that speaks the local dialect. <br/>Powered by Gemini, tuned for the Gulf.
             </p>
          </div>

          {/* The Console Interface */}
          <div className="bg-[#111] rounded-xl border border-white/10 overflow-hidden shadow-2xl flex flex-col lg:flex-row min-h-[600px]">
             
             {/* Left Panel: Controls */}
             <div className="w-full lg:w-1/3 border-b lg:border-b-0 lg:border-r border-white/10 p-6 md:p-8 flex flex-col bg-zinc-900/20">
                <div className="flex items-center gap-2 text-gray-500 mb-6 font-mono text-xs uppercase">
                   <Terminal size={14} />
                   <span>Input Parameters</span>
                </div>

                <form onSubmit={handleGenerate} className="space-y-6 flex-1">
                   <div className="space-y-3">
                      <label className="text-sm font-bold text-gray-300 uppercase tracking-wider">Topic</label>
                      <input
                         type="text"
                         value={topic}
                         onChange={(e) => setTopic(e.target.value)}
                         placeholder="e.g., Midnight Shawarma Cravings"
                         className="w-full bg-black border border-white/20 rounded-lg p-4 text-white placeholder:text-gray-700 focus:border-brand-red focus:outline-none focus:ring-1 focus:ring-brand-red transition-all font-sans"
                      />
                   </div>

                   <div className="space-y-3">
                      <label className="text-sm font-bold text-gray-300 uppercase tracking-wider">Tone</label>
                      <div className="grid grid-cols-2 gap-2">
                         {Object.values(CopyTone).map((t) => (
                            <button
                               key={t}
                               type="button"
                               onClick={() => setTone(t)}
                               className={`px-3 py-3 rounded text-xs font-bold uppercase tracking-wide transition-all border ${
                                  tone === t 
                                  ? 'bg-white text-black border-white shadow-[0_0_15px_rgba(255,255,255,0.3)]' 
                                  : 'bg-black text-gray-500 border-white/10 hover:border-white/30 hover:text-gray-300'
                               }`}
                            >
                               {t}
                            </button>
                         ))}
                      </div>
                   </div>

                   <div className="pt-4 md:pt-8 mt-auto">
                      <button
                         type="submit"
                         disabled={loading}
                         className="w-full bg-brand-red text-white rounded-lg font-display uppercase text-xl py-4 hover:bg-red-600 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_4px_30px_rgba(255,59,48,0.3)]"
                      >
                         {loading ? (
                            <span className="animate-pulse">Processing...</span>
                         ) : (
                            <>
                               Generate <Sparkles className="w-4 h-4" />
                            </>
                         )}
                      </button>
                   </div>
                </form>
             </div>

             {/* Right Panel: Output */}
             <div className="w-full lg:w-2/3 bg-[#0a0a0a] p-6 md:p-8 relative min-h-[400px]">
                <div className="flex items-center justify-between mb-6 border-b border-white/5 pb-4">
                   <div className="flex items-center gap-2 text-gray-500 font-mono text-xs uppercase">
                      <div className={`w-2 h-2 rounded-full ${results ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]' : 'bg-red-500'}`}></div>
                      <span>System Output</span>
                   </div>
                   {results && <span className="text-xs text-gray-600 font-mono">Lat: 0.04s</span>}
                </div>

                <div className="h-full max-h-[450px] overflow-y-auto pr-2 space-y-4 custom-scrollbar">
                   {results ? (
                      results.map((res, idx) => (
                         <div key={idx} className="group bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 rounded-lg p-6 transition-all">
                            <div className="flex justify-between items-start mb-3">
                               <span className="text-brand-red text-xs font-bold uppercase tracking-widest">{res.platform}</span>
                               <button 
                                  onClick={() => copyToClipboard(res.content, idx)}
                                  className="text-gray-500 hover:text-white transition-colors p-1 hover:bg-white/10 rounded"
                               >
                                  {copiedIndex === idx ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
                               </button>
                            </div>
                            <p className="text-gray-300 font-light leading-relaxed whitespace-pre-wrap text-sm md:text-base">
                               {res.content}
                            </p>
                         </div>
                      ))
                   ) : (
                      <div className="h-full flex flex-col items-center justify-center text-gray-700 space-y-4 opacity-50 py-20">
                         <Terminal size={48} strokeWidth={1} />
                         <p className="font-mono text-sm text-center">Waiting for input stream...</p>
                      </div>
                   )}
                </div>
             </div>

          </div>
       </div>
    </section>
  );
};
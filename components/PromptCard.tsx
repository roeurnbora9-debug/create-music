
import React, { useState } from 'react';
import { SunoPrompt } from '../types';

interface PromptCardProps {
  prompt: SunoPrompt;
}

const PromptCard: React.FC<PromptCardProps> = ({ prompt }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt.fullPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="glass-card rounded-2xl p-6 transition-all duration-300 hover:border-purple-500/50 hover:bg-white/10 group flex flex-col h-full">
      <div className="flex justify-between items-start mb-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-purple-400 bg-purple-400/10 px-2 py-1 rounded">
            {prompt.genre}
          </span>
          <h3 className="text-xl font-bold mt-2 text-white group-hover:text-purple-300 transition-colors">
            {prompt.title}
          </h3>
        </div>
        <button 
          onClick={handleCopy}
          className={`p-2 rounded-lg transition-all ${copied ? 'bg-green-500/20 text-green-400' : 'bg-white/5 text-gray-400 hover:bg-white/20'}`}
          title="Copy Prompt"
        >
          {copied ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
            </svg>
          )}
        </button>
      </div>
      
      <div className="mb-4">
        <p className="text-sm text-gray-400 italic mb-2">អារម្មណ៍បទ: {prompt.mood}</p>
        <p className="text-gray-300 text-sm leading-relaxed line-clamp-3">
          {prompt.description}
        </p>
      </div>

      <div className="mt-auto pt-4 border-t border-white/5">
        <div className="bg-black/30 p-3 rounded-xl text-xs font-mono text-blue-300 break-words select-all cursor-pointer hover:bg-black/50 transition-colors" onClick={handleCopy}>
          {prompt.fullPrompt}
        </div>
      </div>
    </div>
  );
};

export default PromptCard;

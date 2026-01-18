
import React, { useState } from 'react';
import Header from './components/Header';
import PromptCard from './components/PromptCard';
import { generateMusicPrompts } from './services/geminiService';
import { SunoPrompt } from './types';

const App: React.FC = () => {
  const [instrument, setInstrument] = useState('');
  const [loading, setLoading] = useState(false);
  const [prompts, setPrompts] = useState<SunoPrompt[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!instrument.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const response = await generateMusicPrompts(instrument);
      setPrompts(response.prompts);
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
      <Header />

      <main>
        {/* Search Bar Container */}
        <div className="max-w-2xl mx-auto mb-16 sticky top-8 z-10">
          <form onSubmit={handleGenerate} className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-25 group-focus-within:opacity-50 transition duration-1000"></div>
            <div className="relative flex items-center bg-gray-900 rounded-2xl p-2 border border-white/10 shadow-2xl">
              <div className="pl-4 text-gray-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                </svg>
              </div>
              <input
                type="text"
                value={instrument}
                onChange={(e) => setInstrument(e.target.value)}
                placeholder="ឧទាហរណ៍៖ ព្យាណូ, ហ្គីតា, ស្គរ, ខ្លុយ..."
                className="flex-grow bg-transparent border-none focus:ring-0 text-white px-4 py-3 placeholder-gray-500 text-lg"
              />
              <button
                type="submit"
                disabled={loading || !instrument.trim()}
                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold py-3 px-8 rounded-xl shadow-lg transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100"
              >
                {loading ? (
                  <div className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    កំពុងបង្កើត...
                  </div>
                ) : "បង្កើត Prompt"}
              </button>
            </div>
          </form>
          {error && (
            <p className="text-red-400 text-center mt-4 bg-red-400/10 p-2 rounded-lg border border-red-400/20">
              {error}
            </p>
          )}
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {prompts.length > 0 ? (
            prompts.map((p, idx) => (
              <div key={p.id || idx} style={{ animationDelay: `${idx * 150}ms` }} className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                <PromptCard prompt={p} />
              </div>
            ))
          ) : !loading && (
            <div className="col-span-full text-center py-20">
              <div className="inline-block p-6 rounded-3xl bg-white/5 border border-dashed border-white/20">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-gray-600 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
                <p className="text-gray-500 text-lg">មិនទាន់មានទិន្នន័យ។ សូមសាកល្បងបញ្ចូលឈ្មោះឧបករណ៍ភ្លេង។</p>
              </div>
            </div>
          )}
          {loading && prompts.length === 0 && (
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="glass-card rounded-2xl p-6 h-64 animate-pulse flex flex-col justify-between">
                <div>
                  <div className="h-4 bg-white/10 rounded w-1/4 mb-4"></div>
                  <div className="h-6 bg-white/10 rounded w-3/4 mb-6"></div>
                  <div className="space-y-2">
                    <div className="h-3 bg-white/5 rounded w-full"></div>
                    <div className="h-3 bg-white/5 rounded w-full"></div>
                    <div className="h-3 bg-white/5 rounded w-2/3"></div>
                  </div>
                </div>
                <div className="h-12 bg-white/10 rounded w-full"></div>
              </div>
            ))
          )}
        </div>
      </main>

      {/* Footer Info */}
      <footer className="mt-20 pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
        <p>© 2024 Suno AI Prompt Master - បង្កើតឡើងដោយក្ដីស្រឡាញ់សម្រាប់អ្នកផលិតតន្ត្រី</p>
      </footer>
    </div>
  );
};

export default App;

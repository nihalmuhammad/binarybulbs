import React from 'react';
import BinaryVisualizer from './components/BinaryVisualizer';
import { Zap, Sparkles } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-950 via-violet-950 to-indigo-950 text-white selection:bg-pink-500/30 font-sans">
      
      {/* Header */}
      <header className="border-b border-white/10 bg-white/5 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-500 to-violet-600 flex items-center justify-center shadow-lg shadow-purple-500/30 transform -rotate-3 hover:rotate-0 transition-all">
              <Zap className="text-white fill-white" size={28} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white tracking-wide drop-shadow-md">Binary Bulbs</h1>
              <div className="text-sm text-indigo-200 font-semibold tracking-wider">For Kids!</div>
            </div>
          </div>
          
          <div className="hidden sm:flex items-center gap-4 font-bold text-indigo-200">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-900/50 border border-indigo-700/50">
              <span className="w-3 h-3 rounded-full bg-indigo-950 border border-indigo-600"></span>
              OFF = 0
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-900/50 border border-indigo-700/50">
              <span className="w-3 h-3 rounded-full bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.8)] animate-pulse"></span>
              ON = 1
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-6 md:py-10 px-4">
        <BinaryVisualizer />
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-indigo-950/80 py-8 mt-8">
        <div className="max-w-4xl mx-auto px-6 flex flex-col items-center justify-center text-center gap-4">
          <div className="flex items-center gap-2 text-indigo-300">
            <Sparkles size={20} className="text-yellow-400" />
            <span className="text-lg font-medium">Computers talk in 0s and 1s!</span>
          </div>
          <p className="text-indigo-400 text-sm max-w-md">
            Just like light switches, computers have millions of tiny switches inside them. 
            When a switch is ON, it's a 1. When it's OFF, it's a 0.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
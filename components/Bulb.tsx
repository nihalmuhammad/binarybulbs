import React from 'react';
import { Lightbulb } from 'lucide-react';
import { BitProps } from '../types';

const Bulb: React.FC<BitProps> = ({ index, isOn, value, onToggle }) => {
  return (
    <div className="flex flex-col items-center gap-4 group relative z-10">
      {/* The 'Wire' hanging from top */}
      <div className="absolute -top-16 left-1/2 w-1 h-16 bg-indigo-800 -translate-x-1/2 -z-10" />
      
      {/* The Clickable Bulb Area */}
      <button
        onClick={() => onToggle(index)}
        className={`
          relative flex items-center justify-center 
          w-20 h-20 md:w-24 md:h-24 rounded-full 
          transition-all duration-300 cubic-bezier(0.175, 0.885, 0.32, 1.275) 
          transform hover:scale-110 active:scale-95
          border-4 shadow-xl
          ${isOn 
            ? 'bg-yellow-400 border-yellow-200 shadow-[0_0_50px_rgba(250,204,21,0.6)] -translate-y-2' 
            : 'bg-indigo-900 border-indigo-700 shadow-none hover:border-indigo-500'
          }
        `}
        aria-label={`Toggle bit ${index} (Value ${value})`}
        aria-pressed={isOn}
      >
        {/* The Filament Glow Background */}
        <div 
          className={`absolute inset-0 rounded-full transition-opacity duration-300 ${isOn ? 'opacity-100 bg-gradient-to-br from-white/40 to-transparent blur-sm' : 'opacity-0'}`} 
        />
        
        {/* The Icon */}
        <Lightbulb 
          size={48} 
          className={`
            relative z-10 transition-all duration-300
            ${isOn ? 'text-white fill-white drop-shadow-md' : 'text-indigo-500/50 fill-indigo-950'}
          `}
          strokeWidth={isOn ? 2.5 : 2}
        />
      </button>

      {/* Bit Information Card */}
      <div className={`
        flex flex-col items-center justify-center
        w-20 md:w-24 py-2 rounded-xl border-2 transition-all duration-300
        ${isOn ? 'bg-indigo-800/80 border-yellow-400/50 -translate-y-1' : 'bg-indigo-900/30 border-indigo-800/50'}
      `}>
        {/* The Binary Digit */}
        <div className={`font-mono text-3xl md:text-4xl font-bold leading-none transition-colors ${isOn ? 'text-yellow-300 glow-text' : 'text-indigo-700'}`}>
          {isOn ? '1' : '0'}
        </div>
        
        {/* The Value Label */}
        <div className={`text-xs font-bold uppercase tracking-wider mt-1 ${isOn ? 'text-white' : 'text-indigo-600'}`}>
          Value: {value}
        </div>
      </div>
    </div>
  );
};

export default Bulb;
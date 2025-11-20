import React, { useState, useEffect, useRef } from 'react';
import { RefreshCcw, Bot, Star } from 'lucide-react';
import Bulb from './Bulb';

const BinaryVisualizer: React.FC = () => {
  // Start with 0
  const [byteValue, setByteValue] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [guideMessage, setGuideMessage] = useState<string>("Hi! I'm Bit. Click a light bulb to get started!");
  
  // Track first render to preserve the intro message
  const isFirstRender = useRef(true);

  // Handle toggling a specific bit
  const toggleBit = (index: number) => {
    setByteValue((prev) => prev ^ (1 << index));
  };

  // React to value changes to update the guide message
  useEffect(() => {
    // Skip the initial render to keep the welcome message
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    updateGuideMessage(byteValue);
  }, [byteValue]);

  // Friendly messages based on state
  const updateGuideMessage = (val: number) => {
    if (val === 0) {
      setGuideMessage("All lights are OFF. That means Zero! Can you make the number 5?");
    } else if (val === 15) {
      setGuideMessage("WOW! Maximum Power! All lights are ON!");
    } else if (val === 1 || val === 2 || val === 4 || val === 8) {
      setGuideMessage(`Nice! You turned on the ${val} bulb.`);
    } else {
      setGuideMessage(`Great! You're adding numbers together to make ${val}.`);
    }
  };

  // Reset logic
  const handleReset = () => {
    setIsAnimating(true);
    setByteValue(0);
    // Manually update message in case value was already 0
    updateGuideMessage(0);
    setTimeout(() => setIsAnimating(false), 500);
  };

  // 4 Bits: 8, 4, 2, 1
  const bitIndices = [3, 2, 1, 0];

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      
      {/* Character Area */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-8">
        <div className="relative">
          <div className="absolute inset-0 bg-pink-500 blur-xl opacity-20 rounded-full animate-pulse"></div>
          <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-full flex items-center justify-center border-4 border-white/20 shadow-2xl animate-bounce-slight relative z-10">
            <Bot size={48} className="text-white" />
            {/* Cute antenna dot */}
            <div className="absolute -top-1 right-6 w-3 h-3 bg-red-400 rounded-full animate-ping" />
          </div>
        </div>
        
        <div className="relative bg-white text-indigo-900 p-6 rounded-2xl rounded-tl-none shadow-xl max-w-md transform transition-all hover:scale-105 duration-300">
          <div className="absolute top-0 left-0 -ml-3 mt-6 w-0 h-0 border-t-[10px] border-t-transparent border-r-[15px] border-r-white border-b-[10px] border-b-transparent"></div>
          <p className="text-lg md:text-xl font-bold leading-relaxed">
            {guideMessage}
          </p>
        </div>
      </div>

      {/* Main Interaction Card */}
      <div className="relative bg-indigo-950/50 rounded-3xl p-8 border border-indigo-800 shadow-2xl overflow-hidden">
        {/* Header Row inside Card */}
        <div className="flex items-center justify-between mb-12 relative z-20">
           <div className="flex items-center gap-3 bg-indigo-900/50 px-4 py-2 rounded-lg border border-indigo-800">
             <span className="text-indigo-300 uppercase text-xs font-bold tracking-widest">Total</span>
             <span className="text-3xl font-mono font-bold text-yellow-400">{byteValue}</span>
           </div>
           
           <button 
            onClick={handleReset}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-sm
              bg-indigo-700 text-white hover:bg-pink-600 hover:scale-105
              transition-all shadow-lg shadow-indigo-900/50
              ${isAnimating ? 'animate-pulse' : ''}
            `}
          >
            <RefreshCcw size={18} className={isAnimating ? 'animate-spin' : ''} />
            Reset
          </button>
        </div>

        {/* Background Grid decorative */}
        <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#818cf8_1px,transparent_1px),linear-gradient(to_bottom,#818cf8_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        
        {/* The Bulbs */}
        <div className="relative z-10 flex flex-wrap justify-center gap-4 md:gap-8 min-h-[200px] items-end pb-4">
          {bitIndices.map((bitIndex) => {
            const bitValue = Math.pow(2, bitIndex);
            const isOn = (byteValue & (1 << bitIndex)) !== 0;
            
            return (
              <Bulb 
                key={bitIndex}
                index={bitIndex}
                value={bitValue}
                isOn={isOn}
                onToggle={toggleBit}
              />
            );
          })}
        </div>
      </div>

      {/* Math Breakdown - Simplified for Kids */}
      <div className="bg-indigo-900/30 rounded-2xl p-6 border-2 border-indigo-800/50 border-dashed">
        <h3 className="text-center text-indigo-300 font-bold mb-6 uppercase tracking-widest text-sm">The Math Magic</h3>
        
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 font-mono text-xl md:text-3xl font-bold">
          {bitIndices.map((bitIndex, i) => {
            const bitVal = Math.pow(2, bitIndex);
            const isOn = (byteValue & (1 << bitIndex)) !== 0;
            const isLast = i === bitIndices.length - 1;
            
            return (
              <React.Fragment key={bitIndex}>
                {/* Number Block */}
                <div className={`
                  relative px-4 py-3 rounded-xl border-b-4 transition-all duration-300
                  ${isOn 
                    ? 'bg-yellow-400 border-yellow-600 text-indigo-950 -translate-y-1 shadow-lg' 
                    : 'bg-indigo-900 border-indigo-950 text-indigo-700 scale-90'
                  }
                `}>
                  {isOn ? bitVal : 0}
                  
                  {/* Label for active value */}
                  {isOn && (
                    <div className="absolute -top-3 -right-2">
                      <Star className="text-white fill-yellow-300 w-5 h-5 animate-bounce" />
                    </div>
                  )}
                </div>

                {!isLast && <span className="text-indigo-500">+</span>}
              </React.Fragment>
            );
          })}
          
          <span className="text-indigo-400 mx-2">=</span>
          
          <div className="px-6 py-3 rounded-xl bg-pink-500 text-white border-b-4 border-pink-700 shadow-lg transform scale-110">
            {byteValue}
          </div>
        </div>
      </div>

    </div>
  );
};

export default BinaryVisualizer;
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useMode } from './ModeContext';
import { Eye, Code, BookOpen, Network, ArrowRight } from 'lucide-react';

export function ModeToggle() {
  const { isInterpretMode, toggleMode } = useMode();
  const [hasInteracted, setHasInteracted] = useState(false);

  const handleToggle = () => {
    setHasInteracted(true);
    toggleMode();
  };

  return (
    <div className="fixed top-6 right-6 z-50 flex flex-col items-end gap-2 group">
      <div className="flex items-center gap-3 relative">
        
        {/* Call to action arrow pointing to the switch */}
        {!hasInteracted && !isInterpretMode && (
          <motion.div 
            initial={{ opacity: 0, x: -5 }}
            animate={{ opacity: 1, x: 5 }}
            transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
            className="absolute right-full mr-4 flex items-center gap-1.5 text-[#7C3AED] font-mono text-[11px] whitespace-nowrap pointer-events-none hidden sm:flex"
          >
            <span>Read between the lines</span>
            <ArrowRight className="w-3 h-3" />
          </motion.div>
        )}

        <span className={`flex items-center gap-1.5 text-xs font-mono tracking-wider transition-colors ${!isInterpretMode ? 'text-gray-300 font-semibold' : 'text-gray-500'}`}>
          <BookOpen className="w-3.5 h-3.5" />
          Read
        </span>
        <button
          onClick={handleToggle}
          className={`relative flex items-center w-14 h-7 rounded-full p-1 cursor-pointer transition-colors duration-300 ${isInterpretMode ? 'bg-[#7C3AED]/20 border border-[#7C3AED]/50' : 'bg-gray-800 border border-gray-700 hover:border-gray-500'}`}
        >
          <motion.div
            layout
            initial={false}
            animate={{ x: isInterpretMode ? 28 : 0 }}
            className={`w-5 h-5 rounded-full flex items-center justify-center shadow-lg transition-colors duration-300 ${isInterpretMode ? 'bg-[#7C3AED]' : 'bg-[#E5E7EB]'}`}
          >
            {isInterpretMode ? (
              <Code className="w-3 h-3 text-white" />
            ) : (
              <Eye className="w-3 h-3 text-[#0F172A]" />
            )}
          </motion.div>
        </button>
        <span className={`flex items-center gap-1.5 text-xs font-mono tracking-wider transition-colors ${isInterpretMode ? 'text-[#7C3AED] font-semibold' : 'text-gray-500'}`}>
          Interpret
          <Network className="w-3.5 h-3.5" />
        </span>
      </div>
      
      {/* Helper text that explains the modes */}
      <div className="text-[10px] font-mono tracking-wide text-gray-500 text-right mr-1 transition-all duration-300">
        <AnimatePresence mode="wait">
          {!isInterpretMode ? (
            <motion.span
              key="read-desc"
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 5 }}
              className="block"
            >
              {hasInteracted ? "// Surface level" : "// Click to decode page"}
            </motion.span>
          ) : (
            <motion.span
              key="interpret-desc"
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 5 }}
              className="block text-[#7C3AED]/80"
            >
              // Underlying structure
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { useMode } from './ModeContext';
import { Asterisk, ArrowRight, MousePointer2 } from 'lucide-react';

export function HeroSentence() {
  const { isInterpretMode } = useMode();
  const [hoverDefine, setHoverDefine] = useState(false);
  const [hoverStructure, setHoverStructure] = useState(false);

  return (
    <section className="min-h-[80vh] flex flex-col justify-center max-w-4xl mx-auto px-6 pt-32 pb-20 relative">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <h1 
          className="text-4xl md:text-6xl lg:text-7xl leading-tight mb-12 relative"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          <div className="relative inline-block mb-4">
            <span className={isInterpretMode ? "opacity-50" : ""}>I </span>
            <span 
              className={`relative cursor-pointer transition-colors duration-300 ${isInterpretMode ? 'text-[#7C3AED] underline decoration-dashed underline-offset-8' : hoverDefine ? 'text-[#7C3AED]' : 'text-[#E5E7EB] hover:text-[#7C3AED]/80'}`}
              onMouseEnter={() => setHoverDefine(true)}
              onMouseLeave={() => setHoverDefine(false)}
            >
              define
              <AnimatePresence>
                {(hoverDefine || isInterpretMode) && (
                  <motion.span 
                    initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                    className="absolute -top-10 left-1/2 -translate-x-1/2 w-max text-sm font-sans tracking-wide text-[#E5E7EB] bg-gray-800/80 px-3 py-1.5 rounded-md shadow-lg border border-gray-700 backdrop-blur-sm"
                  >
                    "what is the real problem?"
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
            <span className={isInterpretMode ? "opacity-50" : ""}> problems.</span>
          </div>
          
          <br className="hidden md:block" />
          
          <div className="relative inline-block mt-2">
            <span className={isInterpretMode ? "opacity-50" : ""}>Then I build </span>
            <span 
              className={`relative cursor-pointer transition-colors duration-300 ${isInterpretMode ? 'text-[#7C3AED] underline decoration-dashed underline-offset-8' : hoverStructure ? 'text-[#7C3AED]' : 'text-[#E5E7EB] hover:text-[#7C3AED]/80'}`}
              onMouseEnter={() => setHoverStructure(true)}
              onMouseLeave={() => setHoverStructure(false)}
            >
              structures
              <AnimatePresence>
                {(hoverStructure || isInterpretMode) && (
                  <motion.span 
                    initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                    className="absolute -top-10 left-1/2 -translate-x-1/2 w-max text-sm font-sans tracking-wide text-[#E5E7EB] bg-gray-800/80 px-3 py-1.5 rounded-md shadow-lg border border-gray-700 backdrop-blur-sm"
                  >
                    "systems, not features"
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
            <span className={isInterpretMode ? "opacity-50" : ""}> that solve them.</span>
          </div>
        </h1>

        <div className="mt-8 flex items-center gap-4 group">
          <div className="w-12 h-[1px] bg-gray-600 transition-colors duration-300 group-hover:bg-[#7C3AED]/50"></div>
          <Asterisk className="w-5 h-5 text-[#7C3AED]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <p className="text-xl md:text-2xl tracking-wider text-gray-300 group-hover:text-gray-200 transition-colors duration-300" style={{ fontFamily: "'Playfair Display', serif" }}>
            Gyu Jin Kang
          </p>
        </div>

        <motion.div 
          className="mt-16 flex flex-wrap items-center gap-3 text-sm md:text-base font-mono text-gray-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <span className={isInterpretMode ? "text-[#E5E7EB] border border-[#7C3AED]/50 bg-[#7C3AED]/10 px-3 py-1 rounded" : "border border-[#7C3AED]/20 bg-[#7C3AED]/5 px-3 py-1 rounded text-gray-300"}>Linguistics</span>
          <ArrowRight className="w-4 h-4 text-[#7C3AED]/40 mx-1" />
          <span className={isInterpretMode ? "text-[#E5E7EB] border border-[#7C3AED]/50 bg-[#7C3AED]/10 px-3 py-1 rounded" : "border border-[#7C3AED]/20 bg-[#7C3AED]/5 px-3 py-1 rounded text-gray-300"}>Technology</span>
          <ArrowRight className="w-4 h-4 text-[#7C3AED]/40 mx-1" />
          <span className={isInterpretMode ? "text-[#E5E7EB] border border-[#7C3AED]/50 bg-[#7C3AED]/10 px-3 py-1 rounded" : "border border-[#7C3AED]/20 bg-[#7C3AED]/5 px-3 py-1 rounded text-gray-300"}>Social Impact</span>
        </motion.div>
      </motion.div>
    </section>
  );
}

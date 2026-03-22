import { motion } from 'motion/react';
import { useMode } from './ModeContext';
import { Mail, Github } from 'lucide-react';

export function Footer() {
  const { isInterpretMode } = useMode();

  return (
    <footer className="py-32 px-6 border-t border-gray-800 relative overflow-hidden">
      {isInterpretMode && (
        <div className="absolute inset-0 bg-[#7C3AED]/5 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
      )}
      
      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-5xl leading-tight mb-12" style={{ fontFamily: "'Playfair Display', serif" }}>
            <span className={isInterpretMode ? "opacity-50" : ""}>If my way of thinking feels </span>
            <span className={isInterpretMode ? "text-[#7C3AED] underline decoration-dashed underline-offset-8" : "text-[#E5E7EB] hover:text-[#7C3AED]/80 transition-colors duration-300"}>useful</span>
            <span className={isInterpretMode ? "opacity-50" : ""}>,<br />let's build something </span>
            <span className={isInterpretMode ? "text-[#7C3AED] underline decoration-dashed underline-offset-8" : "text-[#E5E7EB] hover:text-[#7C3AED]/80 transition-colors duration-300"}>together</span>
            <span className={isInterpretMode ? "opacity-50" : ""}>.</span>
          </h2>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 md:gap-8">
            <div 
              className={`flex items-center gap-3 px-6 py-3 rounded-full border transition-all duration-300
                ${isInterpretMode ? "border-[#7C3AED]/50 bg-[#7C3AED]/10 text-[#E5E7EB]" : "border-[#7C3AED]/20 bg-gray-900/50 text-gray-300"}`}
            >
              <Mail className={`w-5 h-5 ${isInterpretMode ? "text-[#7C3AED]" : "text-[#7C3AED]/60"}`} />
              <span className="font-medium tracking-wide">jinnykj@snu.ac.kr</span>
            </div>
            
            <a 
              href="https://github.com/jinnykj" 
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-3 px-6 py-3 rounded-full border transition-all duration-300 cursor-pointer
                ${isInterpretMode ? "border-[#7C3AED]/50 bg-[#7C3AED]/10 text-[#E5E7EB] hover:bg-[#7C3AED]/20" : "border-[#7C3AED]/20 bg-gray-900/50 text-gray-300 hover:bg-[#7C3AED]/5 hover:border-[#7C3AED]/40"}`}
            >
              <Github className={`w-5 h-5 ${isInterpretMode ? "text-[#7C3AED]" : "text-[#7C3AED]/60"}`} />
              <span className="font-medium tracking-wide">github.com/jinnykj</span>
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

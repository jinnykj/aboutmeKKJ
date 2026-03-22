import { motion } from 'motion/react';
import { useMode } from './ModeContext';
import { ArrowDown } from 'lucide-react';

export function PathSection() {
  const { isInterpretMode } = useMode();

  return (
    <section className="py-32 px-6 max-w-4xl mx-auto border-t border-gray-800">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <div className="mb-24">
          <h2 className="text-3xl text-gray-400 font-mono tracking-widest mb-4 uppercase text-sm">
            <span className={isInterpretMode ? "text-[#7C3AED]" : "text-[#7C3AED]/50"}>&lt;</span>
            Path
            <span className={isInterpretMode ? "text-[#7C3AED]" : "text-[#7C3AED]/50"}>/&gt;</span>
          </h2>
          <h3 className="text-4xl md:text-5xl leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
            Started with language,<br />
            <span className={`text-2xl md:text-3xl mt-4 block transition-colors duration-500 ${isInterpretMode ? "text-[#7C3AED]" : "text-[#7C3AED]/60"}`} style={{ fontFamily: "'Playfair Display', serif" }}>
              now building structures on top of it.
            </span>
          </h3>
        </div>

        <div className="group cursor-default md:pl-8">
          {/* High School */}
          <div className="transition-opacity duration-500 group-hover:opacity-30 opacity-80">
            <h4 className="text-2xl md:text-3xl font-semibold text-gray-100 tracking-wide">
              Dongtan Global High School 
              <span className="block sm:inline sm:ml-4 text-base font-mono text-gray-400 font-normal mt-2 sm:mt-0">2018–2020</span>
            </h4>
          </div>

          {/* Arrow Section */}
          <div className="py-8 pl-6 sm:pl-16 transition-opacity duration-500 group-hover:opacity-50">
            <div className={`w-px h-16 ${isInterpretMode ? "bg-gradient-to-b from-[#7C3AED]/20 to-[#7C3AED]" : "bg-gradient-to-b from-[#7C3AED]/10 to-[#7C3AED]/40"}`} />
            <ArrowDown className={`w-4 h-4 -ml-[7.5px] -mt-1 ${isInterpretMode ? "text-[#7C3AED]" : "text-[#7C3AED]/60"}`} />
          </div>

          {/* University */}
          <div className="transition-all duration-500 transform group-hover:translate-x-2 group-hover:drop-shadow-[0_0_15px_rgba(124,58,237,0.15)]">
            <h4 className="text-2xl md:text-3xl font-semibold text-gray-100 tracking-wide transition-colors duration-500 group-hover:text-white">
              Seoul National University 
              <span className={`block sm:inline sm:ml-4 text-base font-mono font-normal mt-2 sm:mt-0 transition-colors duration-300 ${isInterpretMode ? "text-[#7C3AED]" : "text-[#7C3AED]/60"}`}>
                2023–Present
              </span>
            </h4>
            <p className="text-xl md:text-2xl text-gray-300 mt-3 md:mt-4 tracking-wide transition-colors duration-500 group-hover:text-gray-200">
              Linguistics <span className="mx-2 text-[#7C3AED]/50">·</span> Artificial Intelligence
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

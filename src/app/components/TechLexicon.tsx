import { motion } from 'motion/react';
import { useMode } from './ModeContext';

const skillsData = [
  {
    category: "Languages",
    items: [
      {
        name: "Python",
        level: "Intermediate",
        percent: 85,
        desc: [
          "데이터 분석 프로젝트 다수",
          "주 사용 언어"
        ]
      },
      {
        name: "C++",
        level: "Beginner",
        percent: 35,
        desc: [
          "미니 프로젝트 ×2"
        ]
      },
      {
        name: "Java",
        level: "Beginner",
        percent: 15,
        desc: [
          "기초 문법 수준"
        ]
      }
    ]
  },
  {
    category: "Tools",
    items: [
      {
        name: "Make",
        level: "Automation",
        percent: 60,
        desc: [
          "자동화 프로젝트 ×1"
        ]
      },
      {
        name: "Replit",
        level: "Prototyping",
        percent: 55,
        desc: [
          "프로토타입 제작 ×1"
        ]
      },
      {
        name: "Partyrock",
        level: "AI",
        percent: 55,
        desc: [
          "AI 인터랙션 프로젝트 ×1"
        ]
      }
    ]
  }
];

export function TechLexicon() {
  const { isInterpretMode } = useMode();

  return (
    <section className="py-32 px-6 max-w-4xl mx-auto border-t border-gray-800">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <div className="mb-20">
          <h2 className="text-3xl text-gray-400 font-mono tracking-widest mb-4 uppercase text-sm">
            <span className={isInterpretMode ? "text-[#7C3AED]" : "text-[#7C3AED]/50"}>&lt;</span>
            Lexicon
            <span className={isInterpretMode ? "text-[#7C3AED]" : "text-[#7C3AED]/50"}>/&gt;</span>
          </h2>
          <h3 className="text-4xl md:text-5xl" style={{ fontFamily: "'Playfair Display', serif" }}>
            What I use,<br />
            <span className={`text-2xl md:text-3xl mt-4 block transition-colors duration-500 ${isInterpretMode ? "text-[#7C3AED]" : "text-[#7C3AED]/60"}`} style={{ fontFamily: "'Playfair Display', serif" }}>
              and how far I’ve used it
            </span>
          </h3>
        </div>

        <div className="space-y-20">
          {skillsData.map((section, idx) => (
            <div key={idx}>
              <h4 className="flex items-center text-2xl font-semibold text-gray-200 mb-10 pb-4 border-b border-gray-800/60 tracking-wide">
                <span className="text-[#7C3AED]/50 font-mono text-xl mr-3">/</span>
                {section.category}
              </h4>
              <div className="space-y-6 md:space-y-8 pl-0 md:pl-2">
                {section.items.map((item, i) => (
                  <div key={i} className="group relative flex flex-col md:flex-row md:items-start justify-between gap-4 md:gap-8 p-4 -mx-4 rounded-xl transition-all duration-300 hover:bg-gray-900/30">
                    
                    {/* Left: Text Info */}
                    <div className="md:w-1/3 shrink-0 flex flex-col">
                      <span className="text-xl md:text-2xl font-bold text-gray-100 transition-colors duration-300 group-hover:text-white tracking-wide mb-1">
                        {item.name}
                      </span>
                      <span className="text-sm font-mono text-[#7C3AED]/80 transition-colors duration-300 group-hover:text-[#7C3AED]">
                        {item.name} · {item.level}
                      </span>
                      <div 
                        className={`overflow-hidden transition-all duration-500 ease-in-out ${
                          isInterpretMode ? "max-h-32 opacity-100 mt-2" : "max-h-0 opacity-0 mt-0"
                        }`}
                      >
                        <div className="text-gray-400 text-sm md:text-base space-y-1 transition-colors duration-300 group-hover:text-gray-200">
                          {item.desc.map((line, lineIdx) => (
                            <p key={lineIdx}>- {line}</p>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right: Bar */}
                    <div className="w-full md:flex-1 flex items-center gap-4 md:mt-2.5">
                      <div className="flex-1 bg-[#1E293B] h-[6px] md:h-[8px] rounded-full relative overflow-visible">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.percent}%` }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                          viewport={{ once: true }}
                          className="absolute top-0 left-0 h-full bg-[#7C3AED] rounded-full transition-shadow duration-300 group-hover:shadow-[0_0_15px_rgba(124,58,237,0.8)]"
                        />
                      </div>
                      <span className="text-sm font-mono text-[#7C3AED]/60 w-10 text-right transition-colors duration-300 group-hover:text-[#7C3AED]">
                        {item.percent}%
                      </span>
                    </div>

                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

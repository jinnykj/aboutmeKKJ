import { motion } from 'motion/react';
import { useMode } from './ModeContext';
import { Network, MessageSquare, Wind, Database, ArrowRight } from 'lucide-react';

export function SyntaxTree() {
  const { isInterpretMode } = useMode();

  const treeData = [
    {
      label: 'Language',
      icon: MessageSquare,
      theme: '데이터로서의 언어',
      children: [
        { 
          label: 'NLP', 
          desc: [
            '언어를 데이터로 보고 처리하는 방식에 대한 관심',
            '텍스트를 구조화하고 의미를 추출하는 과정'
          ],
          hoverFlow: 'text → structure → meaning',
          hoverText: 'Text is not just language.\nIt is structured data.'
        },
        { 
          label: 'Structure', 
          desc: ['문장과 의미가 어떻게 구성되는지에 대한 이해'] 
        }
      ]
    },
    {
      label: 'Fragrance',
      icon: Wind,
      theme: '감각으로서의 경험',
      hoverText: 'Perception is a system,\neven when it feels invisible.',
      children: [
        { 
          label: 'Scent Perception', 
          desc: ['냄새가 기억과 감정에 미치는 영향'] 
        },
        { 
          label: 'Sensory Experience', 
          desc: ['보이지 않는 감각을 어떻게 설계할 수 있는가'] 
        }
      ]
    },
    {
      label: 'Technology',
      icon: Database,
      theme: '구조로서의 해결',
      children: [
        { 
          label: 'Data', 
          desc: ['데이터를 통해 문제를 정의하고 구조화하는 과정'],
          hoverText: 'Data does not give answers.\nIt defines the problem.'
        },
        { 
          label: 'Systems', 
          desc: ['반복되는 문제를 해결하는 구조 설계 (SaaS적 접근)'] 
        }
      ]
    }
  ];

  return (
    <section className="py-32 px-6 max-w-4xl mx-auto border-t border-gray-800">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <div className="mb-16">
          <h2 className="text-3xl text-gray-400 font-mono tracking-widest mb-4 uppercase text-sm" style={{ fontFamily: "monospace" }}>
            <span className={isInterpretMode ? "text-[#7C3AED]" : "text-[#7C3AED]/50"}>&lt;</span>
            Interests
            <span className={isInterpretMode ? "text-[#7C3AED]" : "text-[#7C3AED]/50"}>/&gt;</span>
          </h2>
          <h3 className="text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
            Syntax Tree of Focus
          </h3>
        </div>

        <div className="font-mono text-sm md:text-base leading-relaxed pl-4 md:pl-10 relative text-gray-300">
          <div className="flex items-center gap-4 mb-8 group">
            <span className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${isInterpretMode ? "bg-[#7C3AED]/20 border border-[#7C3AED]/50 text-[#E5E7EB]" : "bg-[#7C3AED]/5 border border-[#7C3AED]/20 text-gray-200"}`}>
              <Network className={`w-4 h-4 ${isInterpretMode ? "text-[#7C3AED]" : "text-[#7C3AED]/60"}`} />
              Human
            </span>
            <span className="text-gray-500 hidden md:block group-hover:text-gray-400 transition-colors flex items-center gap-2">
              // The Root Node
            </span>
          </div>

          <div className="ml-8 border-l border-gray-700 pl-8 space-y-16 relative">
            {treeData.map((node, i) => (
              <div key={i} className="relative">
                {/* Horizontal line to child */}
                <div className={`absolute -left-8 top-5 w-8 border-t ${isInterpretMode ? "border-[#7C3AED]/50" : "border-gray-700"} transition-colors`} />

                <div className="mb-6 flex flex-col sm:flex-row sm:items-center gap-3 relative group/parent w-fit">
                  <div className="flex items-center gap-3">
                    <span className={`flex items-center gap-2 px-3 py-1.5 rounded transition-colors ${isInterpretMode ? "text-[#7C3AED] font-semibold border-b border-[#7C3AED]/30" : "text-gray-200 border-b border-transparent group-hover/parent:border-[#7C3AED]/20"}`}>
                      <node.icon className={`w-4 h-4 ${isInterpretMode ? "text-[#7C3AED]" : "text-[#7C3AED]/40"}`} />
                      {node.label}
                    </span>
                    {isInterpretMode && node.theme && (
                      <span className="text-xs font-mono text-[#7C3AED]/60">
                        // {node.theme}
                      </span>
                    )}
                  </div>

                  {node.hoverText && (
                    <div className="absolute left-full ml-4 top-1/2 -translate-y-1/2 opacity-0 group-hover/parent:opacity-100 transition-all duration-300 pointer-events-none z-10 w-max hidden md:flex flex-col gap-1 text-sm font-sans tracking-wide text-[#E5E7EB] bg-gray-800/90 px-4 py-2 rounded-md shadow-lg border border-gray-700 backdrop-blur-sm">
                      {node.hoverText.split('\n').map((line, k) => (
                        <span key={k}>{line}</span>
                      ))}
                    </div>
                  )}
                </div>

                <div className={`ml-6 border-l pl-6 space-y-8 ${isInterpretMode ? "border-[#7C3AED]/30" : "border-gray-800"}`}>
                  {node.children.map((child, j) => (
                    <div key={j} className="relative group">
                      <div className={`absolute -left-6 top-3 w-6 border-t ${isInterpretMode ? "border-[#7C3AED]/30" : "border-gray-800"}`} />
                      
                      <div className="flex flex-col gap-2">
                        <div className="relative inline-flex items-center group/tooltip w-fit">
                          <span className={`transition-colors cursor-default ${isInterpretMode ? "text-[#7C3AED] font-bold tracking-wide text-lg" : "text-gray-400 font-semibold group-hover:text-gray-200"}`}>
                            {child.label}
                          </span>
                          
                          {(child.hoverText || child.hoverFlow) && (
                            <div className="absolute left-full ml-4 top-1/2 -translate-y-1/2 opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 pointer-events-none z-20 w-max hidden lg:flex flex-col gap-1.5 text-sm font-sans tracking-wide text-[#E5E7EB] bg-gray-900/95 px-4 py-2.5 rounded-md shadow-xl border border-[#7C3AED]/50 backdrop-blur-md">
                              {child.hoverFlow && (
                                <span className="text-[#7C3AED] font-mono text-xs mb-1 border-b border-gray-700 pb-1">{child.hoverFlow}</span>
                              )}
                              {child.hoverText && child.hoverText.split('\n').map((line, k) => (
                                <span key={k}>{line}</span>
                              ))}
                            </div>
                          )}
                        </div>
                        
                        <div className={`flex flex-col gap-1.5 overflow-hidden transition-all duration-500 ${!isInterpretMode ? "opacity-60 group-hover:opacity-100" : "opacity-100"}`}>
                          {child.desc.map((d, k) => (
                            <div key={k} className="flex items-start gap-2">
                              <ArrowRight className={`w-4 h-4 mt-1 flex-shrink-0 ${isInterpretMode ? "text-[#7C3AED]" : "text-gray-600"}`} />
                              <span className={`font-sans tracking-wide transition-colors ${isInterpretMode ? "text-gray-200" : "text-gray-500 group-hover:text-gray-300"}`}>
                                {d}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useMode } from './ModeContext';
import { ChevronDown, FolderGit2, ArrowRight } from 'lucide-react';

interface BlockContent {
  title: string;
  keywords: string[];
  problem: {
    desc: string[];
    result: string[];
  };
  interpretation: {
    desc: string[];
    result: string[];
  };
  solution: {
    points: string[];
    result: string[];
  };
}

const projects: BlockContent[] = [
  {
    title: "후각 기억 프로젝트",
    keywords: ["#Scent", "#Memory", "#Interface"],
    problem: {
      desc: ["냄새는 강하게 기억되지만,", "의도적으로 설계되지는 않는다"],
      result: ["감각 경험의 비일관성"]
    },
    interpretation: {
      desc: ["후각은 단순한 감각이 아니라", "“기억을 트리거하는 인터페이스”"],
      result: ["감각도 설계 대상이 될 수 있음"]
    },
    solution: {
      points: [
        "특정 향과 기억의 연결 실험 진행",
        "개인별 감각 경험 기록 및 비교",
        "후각을 경험 설계 요소로 활용 가능성 탐색"
      ],
      result: ["감각 기반 인터페이스 확장"]
    }
  },
  {
    title: "VOD 추천 자동화 프로젝트",
    keywords: ["#Recommendation", "#Automation", "#Data"],
    problem: {
      desc: ["콘텐츠는 많지만,", "무엇을 볼지 결정하는 과정이 비효율적"],
      result: ["선택 피로 (decision fatigue)"]
    },
    interpretation: {
      desc: ["문제는 콘텐츠 부족이 아니라", "“선택 구조의 부재”"],
      result: ["추천은 취향이 아니라 ‘패턴’ 문제"]
    },
    solution: {
      points: [
        "사용자 선호 데이터를 기반으로 추천 로직 설계",
        "자동화된 VOD 추천 시스템 구현",
        "반복적인 선택 과정을 줄이는 구조 탐색"
      ],
      result: ["선택 비용 감소", "개인화된 소비 흐름 형성"]
    }
  },
  {
    title: "문해학교 프로젝트",
    keywords: ["#System", "#Data", "#UX"],
    problem: {
      desc: ["학습자 정보와 교육 과정이", "비구조적으로 관리됨"],
      result: ["반복 작업 증가", "교육 집중도 저하"]
    },
    interpretation: {
      desc: ["문제는 인력이 아니라", "“정보 구조의 부재”"],
      result: ["교육은 시스템 위에서 작동해야 함"]
    },
    solution: {
      points: [
        "학습자 데이터 구조화",
        "교육 흐름 기준 정보 재정리",
        "관리 중심 → 학습 중심 구조 설계"
      ],
      result: ["운영 효율과 교육 경험 개선"]
    }
  }
];

export function ProjectSection() {
  const { isInterpretMode } = useMode();

  return (
    <section className="py-32 px-6 max-w-5xl mx-auto border-t border-gray-800">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <div className="mb-16">
          <h2 className="text-3xl text-gray-400 font-mono tracking-widest mb-4 uppercase text-sm">
            <span className={isInterpretMode ? "text-[#7C3AED]" : "text-[#7C3AED]/50"}>&lt;</span>
            Projects
            <span className={isInterpretMode ? "text-[#7C3AED]" : "text-[#7C3AED]/50"}>/&gt;</span>
          </h2>
          <h3 className="text-4xl md:text-5xl leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
            I don't just solve problems.<br />
            <span className={`text-2xl md:text-3xl mt-4 block transition-colors duration-500 ${isInterpretMode ? "text-[#7C3AED]" : "text-[#7C3AED]/60"}`} style={{ fontFamily: "'Playfair Display', serif" }}>
              I try to understand how they are structured.
            </span>
          </h3>
        </div>

        <div className="space-y-16">
          {projects.map((proj, idx) => (
            <MeaningBlock key={idx} index={idx} project={proj} isInterpretMode={isInterpretMode} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function MeaningBlock({ project, isInterpretMode, index }: { project: BlockContent; isInterpretMode: boolean; index: number }) {
  const [expanded, setExpanded] = useState<number | null>(null);

  const togglePhase = (phase: number) => {
    setExpanded(prev => prev === phase ? null : phase);
  };

  const highlightText = (text: string) => {
    if (!isInterpretMode) return text;
    
    if (text.includes('“') && text.includes('”')) {
      const match = text.match(/“(.*?)”/);
      if (match) {
        const pre = text.substring(0, match.index);
        const post = text.substring((match.index || 0) + match[0].length);
        return (
          <>
            {pre}
            <span className="text-[#E5E7EB] bg-[#7C3AED]/20 px-2 py-0.5 rounded font-medium border border-[#7C3AED]/30">“{match[1]}”</span>
            {post}
          </>
        );
      }
    }

    const keywords = ['문제', '시스템', '구조화', '도구', '인식', '관계', '데이터', '질문', '설계', '탐색', '경험', '맥락', '기억', '인터페이스', '구조'];
    for (const kw of keywords) {
      if (text.includes(kw)) {
        const parts = text.split(kw);
        return (
          <>
            {parts[0]}
            <span className="text-[#7C3AED] font-semibold border-b border-[#7C3AED]/30 px-1">{kw}</span>
            {parts[1]}
          </>
        );
      }
    }
    
    return <>{text}</>;
  };

  return (
    <div className={`relative border-l-2 transition-colors duration-500 pl-8 pb-8 ${isInterpretMode ? "border-[#7C3AED]/40" : "border-gray-800"}`}>
      <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-gray-900 border-2 transition-colors duration-500 ${isInterpretMode ? "border-[#7C3AED] shadow-[0_0_10px_#7C3AED]" : "border-[#7C3AED]/40"}`} />
      
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
        <div className="flex items-center gap-4">
          <FolderGit2 className={`w-6 h-6 ${isInterpretMode ? "text-[#7C3AED]" : "text-[#7C3AED]/60"}`} />
          <h4 className="text-2xl font-semibold tracking-wide text-gray-200">
            {project.title}
          </h4>
        </div>
        
        <div className="flex flex-wrap items-center gap-2 sm:ml-4">
          {project.keywords.map((kw, i) => (
            <span key={i} className={`text-xs font-mono px-2 py-1 rounded-full border transition-colors duration-300
              ${isInterpretMode ? "border-[#7C3AED]/30 bg-[#7C3AED]/10 text-[#E5E7EB]" : "border-[#7C3AED]/20 bg-[#7C3AED]/5 text-gray-400"}`}>
              {kw}
            </span>
          ))}
        </div>
        
        {index === 0 && isInterpretMode && (
          <motion.span 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xs font-mono px-2 py-1 bg-[#7C3AED]/20 text-[#7C3AED] rounded uppercase tracking-wider hidden sm:inline-block ml-auto"
          >
            Signature
          </motion.span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <PhaseCard 
          phase="Problem" 
          isOpen={expanded === 1} 
          onClick={() => togglePhase(1)} 
          isInterpretMode={isInterpretMode}
        >
          <div className="space-y-6">
            <div className="space-y-2">
              {project.problem.desc.map((line, i) => (
                <p key={i} className="text-lg text-gray-300">
                  {highlightText(line)}
                </p>
              ))}
            </div>
            
            <div className={`pt-4 border-t ${isInterpretMode ? 'border-[#7C3AED]/30' : 'border-gray-800'} space-y-2`}>
              {project.problem.result.map((line, i) => (
                <div key={i} className="flex items-start gap-3">
                  <ArrowRight className={`w-4 h-4 mt-1 flex-shrink-0 ${isInterpretMode ? "text-[#7C3AED]" : "text-gray-600"}`} />
                  <p className="text-gray-400">{highlightText(line)}</p>
                </div>
              ))}
            </div>
          </div>
        </PhaseCard>

        <PhaseCard 
          phase="Interpretation" 
          isOpen={expanded === 2} 
          onClick={() => togglePhase(2)} 
          isInterpretMode={isInterpretMode}
        >
          <div className="space-y-6">
            <div className="space-y-2">
              {project.interpretation.desc.map((line, i) => (
                <p key={i} className={`text-lg ${line.includes('“') ? 'text-gray-100' : 'text-gray-300'}`}>
                  {highlightText(line)}
                </p>
              ))}
            </div>
            
            <div className={`pt-4 border-t ${isInterpretMode ? 'border-[#7C3AED]/30' : 'border-gray-800'} space-y-2`}>
              {project.interpretation.result.map((line, i) => (
                <div key={i} className="flex items-start gap-3">
                  <ArrowRight className={`w-4 h-4 mt-1 flex-shrink-0 ${isInterpretMode ? "text-[#7C3AED]" : "text-gray-600"}`} />
                  <p className="text-gray-400">{highlightText(line)}</p>
                </div>
              ))}
            </div>
          </div>
        </PhaseCard>

        <PhaseCard 
          phase="Solution" 
          isOpen={expanded === 3} 
          onClick={() => togglePhase(3)} 
          isInterpretMode={isInterpretMode}
        >
          <div className="space-y-6">
            <ul className="space-y-3">
              {project.solution.points.map((line, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className={`w-1.5 h-1.5 rounded-full mt-2.5 flex-shrink-0 ${isInterpretMode ? "bg-[#7C3AED]" : "bg-gray-600"}`} />
                  <p className="text-lg text-gray-300 leading-snug">{highlightText(line)}</p>
                </li>
              ))}
            </ul>
            
            <div className={`pt-4 border-t ${isInterpretMode ? 'border-[#7C3AED]/30' : 'border-gray-800'} space-y-2`}>
              {project.solution.result.map((line, i) => (
                <div key={i} className="flex items-start gap-3 font-semibold">
                  <ArrowRight className={`w-4 h-4 mt-1 flex-shrink-0 ${isInterpretMode ? "text-[#7C3AED]" : "text-gray-500"}`} />
                  <p className={isInterpretMode ? "text-gray-200" : "text-gray-400"}>{highlightText(line)}</p>
                </div>
              ))}
            </div>
          </div>
        </PhaseCard>
      </div>
    </div>
  );
}

function PhaseCard({ phase, isOpen, onClick, isInterpretMode, children }: { 
  phase: string; 
  isOpen: boolean; 
  onClick: () => void; 
  isInterpretMode: boolean; 
  children: React.ReactNode;
}) {
  return (
    <div 
      className={`group rounded-lg border transition-all duration-300 cursor-pointer overflow-hidden flex flex-col h-fit
        ${isOpen ? (isInterpretMode ? 'bg-gray-900/80 border-[#7C3AED]/60 shadow-[0_0_20px_rgba(124,58,237,0.15)]' : 'bg-gray-800/80 border-gray-600') : 
        (isInterpretMode ? 'bg-[#0F172A] border-[#7C3AED]/30 hover:border-[#7C3AED]/60' : 'bg-[#0F172A] border-gray-800 hover:border-gray-700')}
      `}
      onClick={onClick}
    >
      <div className={`p-5 flex items-center justify-between transition-colors
        ${isOpen ? (isInterpretMode ? 'bg-[#7C3AED]/10' : 'bg-gray-800') : ''}
      `}>
        <span className="font-mono tracking-wider uppercase text-sm text-gray-400 group-hover:text-gray-200 transition-colors">
          {phase}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronDown className={`w-5 h-5 ${isInterpretMode ? (isOpen ? 'text-[#7C3AED]' : 'text-gray-500') : 'text-gray-600'}`} />
        </motion.div>
      </div>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="p-6 pt-2">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                {children}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

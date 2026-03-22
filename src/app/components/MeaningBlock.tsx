import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface Project {
  title: string;
  problem: string;
  interpretation: string;
  solution: string;
}

interface MeaningBlockProps {
  project: Project;
  index: number;
  isInterpretive: boolean;
}

export function MeaningBlock({ project, index, isInterpretive }: MeaningBlockProps) {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const sections = [
    { key: "problem", label: "Problem", content: project.problem },
    { key: "interpretation", label: "Interpretation", content: project.interpretation },
    { key: "solution", label: "Solution", content: project.solution },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`border rounded-lg overflow-hidden transition-all duration-300 ${
        isInterpretive ? "border-purple-500/50 bg-card/50" : "border-border bg-card"
      }`}
    >
      <div className="p-6">
        <h3 className="font-serif text-xl md:text-2xl mb-6">{project.title}</h3>

        <div className="space-y-3">
          {sections.map((section) => (
            <div key={section.key}>
              <button
                onClick={() => toggleSection(section.key)}
                className={`w-full flex items-center justify-between p-4 rounded-lg transition-all duration-300 text-left ${
                  expandedSection === section.key
                    ? isInterpretive
                      ? "bg-purple-500/10 border border-purple-500/30"
                      : "bg-secondary border border-border"
                    : "bg-secondary/50 hover:bg-secondary border border-transparent"
                }`}
              >
                <span className={`font-medium ${
                  section.key === "interpretation" ? "font-serif italic" : ""
                }`}>
                  {section.label}
                </span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform duration-300 ${
                    expandedSection === section.key ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {expandedSection === section.key && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className={`p-4 text-muted-foreground leading-relaxed ${
                      section.key === "interpretation" && isInterpretive
                        ? "font-serif italic text-foreground/90"
                        : ""
                    }`}>
                      {section.content}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

import React, { createContext, useContext, useState, useEffect } from 'react';

interface ModeContextType {
  isInterpretMode: boolean;
  toggleMode: () => void;
}

const ModeContext = createContext<ModeContextType | undefined>(undefined);

export function ModeProvider({ children }: { children: React.ReactNode }) {
  const [isInterpretMode, setIsInterpretMode] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('portfolio-interpret-mode');
    if (saved === 'true') {
      setIsInterpretMode(true);
    }
  }, []);

  const toggleMode = () => {
    setIsInterpretMode((prev) => {
      const next = !prev;
      localStorage.setItem('portfolio-interpret-mode', String(next));
      return next;
    });
  };

  return (
    <ModeContext.Provider value={{ isInterpretMode, toggleMode }}>
      <div className={`min-h-screen transition-colors duration-500 bg-[#0F172A] text-[#E5E7EB] font-sans overflow-x-hidden ${isInterpretMode ? 'interpret-mode' : 'literal-mode'}`}>
        {children}
      </div>
    </ModeContext.Provider>
  );
}

export function useMode() {
  const context = useContext(ModeContext);
  if (context === undefined) {
    throw new Error('useMode must be used within a ModeProvider');
  }
  return context;
}

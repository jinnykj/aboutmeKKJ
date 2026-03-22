import { ModeProvider } from './components/ModeContext';
import { ModeToggle } from './components/ModeToggle';
import { HeroSentence } from './components/HeroSentence';
import { SyntaxTree } from './components/SyntaxTree';
import { ProjectSection } from './components/ProjectSection';
import { TechLexicon } from './components/TechLexicon';
import { PathSection } from './components/PathSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <ModeProvider>
      <main className="relative bg-[#0F172A] min-h-screen text-[#E5E7EB] font-sans overflow-x-hidden selection:bg-[#7C3AED]/30 selection:text-white">
        <ModeToggle />
        <HeroSentence />
        <PathSection />
        <SyntaxTree />
        <TechLexicon />
        <ProjectSection />
        <Footer />
      </main>
    </ModeProvider>
  );
}

import { useState } from 'react';
import type { Project } from './data/portfolio';
import { CanvasDirectorProvider } from './components/CanvasDirector';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { WireframeToLive } from './components/WireframeToLive';
import { AboutSection } from './components/AboutSection';
import { JourneySection } from './components/JourneySection';
import { ContactFooter } from './components/ContactFooter';
import { ContactModal, ProjectModal } from './components/Modals';

export function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [contactModalOpen, setContactModalOpen] = useState(false);

  return (
    <CanvasDirectorProvider>
      <div className="min-h-screen bg-[#08080a] text-zinc-100">
        <Navbar onOpenContactModal={() => setContactModalOpen(true)} />

        <main>
          <Hero />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <WireframeToLive />
          <AboutSection />
          <JourneySection />
        </main>

        <ContactFooter onOpenContactModal={() => setContactModalOpen(true)} />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onBookSimilar={() => setContactModalOpen(true)}
        />

        <ContactModal
          open={contactModalOpen}
          onClose={() => setContactModalOpen(false)}
        />
      </div>
    </CanvasDirectorProvider>
  );
}

export default App;

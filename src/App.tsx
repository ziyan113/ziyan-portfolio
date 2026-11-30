import { useState, useEffect, useCallback, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import WebGLBackground from './components/WebGLBackground';
import BlueprintStageOverlay from './components/BlueprintStageOverlay';
import BreadcrumbHUD from './components/BreadcrumbHUD';
import RootHub from './chambers/RootHub';
import ProjectsChamber from './chambers/ProjectsChamber';
import SkillsChamber from './chambers/SkillsChamber';
import CredentialsChamber from './chambers/CredentialsChamber';
import ContactChamber from './chambers/ContactChamber';
import ProjectInspector from './chambers/ProjectInspector';
import { type Project } from './data/portfolio';

type Chamber = 'projects' | 'skills' | 'credentials' | 'contact';
type Level = 'root' | 'chamber' | 'project';

interface NavState {
  level: Level;
  chamber: Chamber | null;
  project: Project | null;
  initialProjectId?: string | null;
}

const chamberTitles: Record<Chamber, string> = {
  projects: '01_SYSTEMS',
  skills: '02_CAPABILITIES',
  credentials: '03_ACADEMICS',
  contact: '04_CHANNEL',
};

export default function App() {
  const [nav, setNav] = useState<NavState>({
    level: 'root',
    chamber: null,
    project: null,
    initialProjectId: null,
  });

  const pointerRef = useRef({
    x: typeof window !== 'undefined' ? window.innerWidth / 2 : 0,
    y: typeof window !== 'undefined' ? window.innerHeight / 2 : 0,
  });

  // Global rAF loop updating --mouse-x / --mouse-y for stage & glass X-ray reveal (mouse + touch fallback)
  useEffect(() => {
    let rafId = 0;

    const tick = () => {
      document.documentElement.style.setProperty('--mouse-x', `${pointerRef.current.x}px`);
      document.documentElement.style.setProperty('--mouse-y', `${pointerRef.current.y}px`);
      rafId = requestAnimationFrame(tick);
    };

    const onMouseMove = (e: MouseEvent) => {
      pointerRef.current = { x: e.clientX, y: e.clientY };
    };

    const onTouch = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        pointerRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };

    rafId = requestAnimationFrame(tick);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('touchstart', onTouch, { passive: true });
    window.addEventListener('touchmove', onTouch, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchstart', onTouch);
      window.removeEventListener('touchmove', onTouch);
    };
  }, []);

  // ESC key navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setNav((prev) => {
          if (prev.level === 'project') return { ...prev, level: 'chamber', project: null };
          if (prev.level === 'chamber') {
            return { level: 'root', chamber: null, project: null, initialProjectId: null };
          }
          return prev;
        });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const enterChamber = useCallback((chamber: Chamber, initialProjectId: string | null = null) => {
    setNav({ level: 'chamber', chamber, project: null, initialProjectId });
  }, []);

  const enterProject = useCallback((project: Project) => {
    setNav((prev) => ({ ...prev, level: 'project', project }));
  }, []);

  const launchProjectBlueprint = useCallback((projectId: string) => {
    setNav({ level: 'chamber', chamber: 'projects', project: null, initialProjectId: projectId });
  }, []);

  const handleBreadcrumbNav = useCallback((level: Level) => {
    if (level === 'root') {
      setNav({ level: 'root', chamber: null, project: null, initialProjectId: null });
    } else if (level === 'chamber') {
      setNav((prev) => ({ ...prev, level: 'chamber', project: null }));
    }
  }, []);

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{ height: '100dvh', background: '#090A0D' }}
    >
      {/* Film grain overlay */}
      <div className="film-grain" />

      {/* WebGL 3D background — deep-space drift + spatial warp + orbital lens sculpture */}
      <WebGLBackground level={nav.level} chamber={nav.chamber} />

      {/* Global hidden geometric & mathematical blueprint layer revealed by cursor X-ray */}
      <BlueprintStageOverlay />

      {/* Subtle radial vignette */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          zIndex: 3,
          background: 'radial-gradient(ellipse 100% 100% at 50% 50%, transparent 35%, rgba(9,10,13,0.65) 100%)',
        }}
      />

      {/* Top-left HUD: breadcrumb */}
      {nav.level !== 'root' && (
        <div className="fixed top-4 left-4 sm:top-5 sm:left-6 z-50">
          <BreadcrumbHUD
            level={nav.level}
            chamberTitle={nav.chamber ? chamberTitles[nav.chamber] : undefined}
            projectTitle={nav.project?.title}
            projectCode={nav.project?.code}
            onNavigate={handleBreadcrumbNav}
          />
        </div>
      )}

      {/* Spatial stage */}
      <div className="relative w-full h-full" style={{ perspective: '1200px', zIndex: 10 }}>
        <AnimatePresence initial={false}>
          {nav.level === 'root' && (
            <RootHub key="root" onEnterChamber={(ch) => enterChamber(ch)} />
          )}

          {nav.level === 'chamber' && nav.chamber === 'projects' && (
            <ProjectsChamber
              key="projects"
              onBack={() => handleBreadcrumbNav('root')}
              onProjectSelect={enterProject}
              selectedProject={nav.project}
              initialProjectId={nav.initialProjectId}
            />
          )}

          {nav.level === 'chamber' && nav.chamber === 'skills' && (
            <SkillsChamber key="skills" />
          )}

          {nav.level === 'chamber' && nav.chamber === 'credentials' && (
            <CredentialsChamber
              key="credentials"
              onLaunchProject={launchProjectBlueprint}
            />
          )}

          {nav.level === 'chamber' && nav.chamber === 'contact' && (
            <ContactChamber key="contact" />
          )}

          {nav.level === 'project' && nav.project && (
            <ProjectInspector key={`project-${nav.project.id}`} project={nav.project} />
          )}
        </AnimatePresence>
      </div>

      {/* Mobile bottom nav */}
      {nav.level !== 'root' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 md:hidden"
        >
          <button
            type="button"
            onClick={() => handleBreadcrumbNav(nav.level === 'project' ? 'chamber' : 'root')}
            className="glass-panel rounded-full px-6 py-2.5 font-mono text-xs flex items-center gap-2"
            style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.65rem', color: '#FF5A26', letterSpacing: '0.1em' }}
          >
            <span>←</span> BACK
          </button>
        </motion.div>
      )}
    </div>
  );
}

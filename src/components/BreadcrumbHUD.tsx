import { motion } from 'framer-motion';

type Level = 'root' | 'chamber' | 'project';

interface BreadcrumbProps {
  level: Level;
  chamberTitle?: string;
  projectTitle?: string;
  projectCode?: string;
  onNavigate: (level: Level) => void;
}

export default function BreadcrumbHUD({
  level,
  chamberTitle,
  projectTitle,
  projectCode,
  onNavigate,
}: BreadcrumbProps) {
  const crumbs = [
    { label: 'ROOT', active: level === 'root', onClick: () => onNavigate('root') },
    ...(chamberTitle && level !== 'root' ? [{ label: chamberTitle, active: level === 'chamber', onClick: () => onNavigate('chamber') }] : []),
    ...(projectTitle && level === 'project' ? [{ label: `${projectCode} · ${projectTitle}`, active: true, onClick: () => {} }] : []),
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel rounded-xl px-3.5 sm:px-4 py-2 flex items-center flex-wrap gap-y-1 max-w-[calc(100vw-2.5rem)]"
    >
      {crumbs.map((crumb, i) => (
        <span key={i} className="flex items-center gap-0">
          {i > 0 && (
            <span className="hud-label mx-1.5 sm:mx-2 opacity-50">//</span>
          )}
          <button
            type="button"
            onClick={crumb.onClick}
            className={`font-mono text-xs font-medium tracking-widest uppercase transition-colors duration-150 ${
              crumb.active
                ? 'text-amber cursor-default'
                : 'text-tungsten hover:text-alabaster cursor-pointer'
            }`}
            style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.65rem', letterSpacing: '0.1em' }}
          >
            {crumb.label}
          </button>
        </span>
      ))}

      {/* ESC hint */}
      {level !== 'root' && (
        <button
          type="button"
          className="ml-3 sm:ml-4 pl-3 sm:pl-4 border-l hud-label hidden sm:flex items-center gap-1.5 cursor-pointer hover:text-alabaster transition-colors"
          style={{ borderColor: 'rgba(255,255,255,0.1)' }}
          onClick={() => onNavigate(level === 'project' ? 'chamber' : 'root')}
        >
          <span className="inline-block border border-current rounded px-1 py-0.5 text-[9px]">ESC</span>
          BACK
        </button>
      )}
    </motion.div>
  );
}

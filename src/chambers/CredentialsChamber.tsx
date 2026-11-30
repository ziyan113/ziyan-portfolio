import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { education, achievements } from '../data/portfolio';

interface Milestone {
  id: string;
  tag: string;
  shortTitle: string;
  metric: string;
  title: string;
  subtitle: string;
  period: string;
  accent: string;
  coursework?: string[];
  badgeLabel: string;
  projectTitle?: string;
  projectId?: string;
  summary?: string;
  highlights?: string[];
  stack?: string[];
}

interface CredentialsChamberProps {
  onLaunchProject?: (projectId: string) => void;
}

const ARC_ROTATIONS = [-28, 0, 28];
const ARC_OFFSETS_Y = ['md:translate-y-4', 'md:-translate-y-1.5', 'md:translate-y-4'];

export default function CredentialsChamber({ onLaunchProject }: CredentialsChamberProps) {
  const milestones = useMemo<Milestone[]>(() => {
    const srm = education[0];
    const school = education[1];
    const ace = achievements[0];

    return [
      {
        id: 'srm',
        tag: 'DEGREE // AI & ML',
        shortTitle: 'SRM IST',
        metric: srm?.grade ?? '8.74 CGPA',
        title: srm?.institution ?? 'SRM Institute of Science and Technology',
        subtitle: srm?.degree ?? 'B.Tech in Computer Science and Engineering (AI & ML)',
        period: srm?.period ?? '2024 – 2028',
        accent: '#FF5A26',
        coursework: srm?.coursework,
        badgeLabel: 'B.TECH AI & ML',
      },
      {
        id: 'acehacks',
        tag: 'HACKATHON // 2025 FINALIST',
        shortTitle: ace?.event ?? 'AceHacks 2025',
        metric: ace?.title ?? 'Finalist',
        title: ace?.event ?? 'AceHacks 2025',
        subtitle: ace?.projectTitle ?? 'VisionCount AI — Real-Time Object Detection & Counting',
        period: '2025',
        accent: '#D4FF33',
        badgeLabel: 'FINALIST',
        projectTitle: ace?.projectTitle,
        projectId: ace?.projectId,
        summary: ace?.summary,
        highlights: ace?.highlights,
        stack: ace?.stack,
      },
      {
        id: 'hillsinai',
        tag: 'CLASS XII // KERALA',
        shortTitle: 'Hillsinai School',
        metric: school?.grade ?? '94%',
        title: school?.institution ?? 'Hillsinai Finishing School, Kerala',
        subtitle: school?.degree ?? 'Higher Secondary (Class XII)',
        period: school?.period ?? 'March 2024',
        accent: '#FF5A26',
        badgeLabel: '94% AGGREGATE',
      },
    ];
  }, []);

  const [activeIdx, setActiveIdx] = useState(0);
  const current = milestones[activeIdx] ?? milestones[0];
  const dialAngle = ARC_ROTATIONS[activeIdx] ?? 0;

  return (
    <motion.div
      key="credentials-chamber"
      initial={{ opacity: 0, scale: 0.88 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.12, filter: 'blur(6px)' }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0 flex flex-col"
      style={{ zIndex: 10 }}
    >
      <div className="max-w-6xl w-full h-full mx-auto flex flex-col px-4 sm:px-8">
        {/* Header */}
        <div className="pt-20 sm:pt-24 pb-3 flex flex-wrap items-end justify-between gap-3 shrink-0">
          <div>
            <div className="hud-label mb-1">[03] ACADEMICS & RECOGNITION</div>
            <h2
              className="font-display text-alabaster font-bold"
              style={{ fontSize: 'clamp(1.3rem, 3.2vw, 2rem)', letterSpacing: '-0.03em' }}
            >
              Education & Hackathon Log
            </h2>
          </div>

          {/* Orbital Angle Dial */}
          <div className="glass-panel clip-chamfer-sm px-4 py-2 flex items-center gap-3">
            <motion.svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              animate={{ rotate: dialAngle }}
              transition={{ type: 'spring', stiffness: 180, damping: 20 }}
            >
              <circle cx="12" cy="12" r="9" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
              <line x1="12" y1="3" x2="12" y2="12" stroke="#FF5A26" strokeWidth="1.5" />
              <circle cx="12" cy="12" r="2" fill="#D4FF33" />
            </motion.svg>
            <span className="font-mono text-xs text-alabaster">
              ARC {String(activeIdx + 1).padStart(2, '0')} / {String(milestones.length).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* Interactive 3-Node Orbital Arc */}
        <div className="relative py-4 shrink-0">
          <svg
            className="hidden md:block absolute inset-x-0 top-2 w-full h-24 pointer-events-none"
            viewBox="0 0 1000 110"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M 110 88 Q 500 -20 890 88"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
            <motion.path
              d="M 110 88 Q 500 -20 890 88"
              stroke={current.accent}
              strokeWidth="1.4"
              strokeOpacity="0.65"
              className="svg-flow"
            />
          </svg>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 relative z-10">
            {milestones.map((m, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <motion.button
                  type="button"
                  key={m.id}
                  onClick={() => setActiveIdx(idx)}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  className={`text-left glass-panel clip-chamfer-sm p-3.5 sm:p-4 transition-all ${ARC_OFFSETS_Y[idx]}`}
                  style={{
                    borderColor: isSelected ? `${m.accent}88` : 'rgba(255,255,255,0.1)',
                    boxShadow: isSelected ? `0 0 26px ${m.accent}22` : undefined,
                  }}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span
                      className="w-2.5 h-2.5 rotate-45 inline-block shrink-0"
                      style={{
                        background: isSelected ? m.accent : 'transparent',
                        border: `1.5px solid ${m.accent}`,
                      }}
                    />
                    <span className="font-mono text-[10px] text-tungsten truncate">{m.period}</span>
                  </div>
                  <div className="font-display font-semibold text-alabaster text-sm sm:text-base truncate">
                    {m.shortTitle}
                  </div>
                  <div className="font-mono text-xs mt-1 truncate" style={{ color: m.accent }}>
                    {m.metric}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Compact Glass Telemetry Dossier */}
        <div className="flex-1 min-h-0 pt-2 md:pt-5 pb-20 md:pb-6 inner-scroll">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 1.02 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel clip-prism-3 p-5 sm:p-7 relative"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-5">
                <div className="flex-1">
                  <div
                    className="font-mono text-[11px] mb-2"
                    style={{ color: current.accent, letterSpacing: '0.1em' }}
                  >
                    {current.tag}
                  </div>
                  <h3
                    className="font-display text-alabaster font-bold leading-snug mb-1.5"
                    style={{ fontSize: 'clamp(1.1rem, 2.2vw, 1.55rem)', letterSpacing: '-0.03em' }}
                  >
                    {current.title}
                  </h3>
                  <p className="text-tungsten text-sm sm:text-base">{current.subtitle}</p>
                </div>

                {/* Floating Geometric Badge */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="shrink-0 glass-panel clip-chamfer-md px-5 py-4 flex flex-col items-center justify-center min-w-[160px]"
                  style={{ borderColor: `${current.accent}55` }}
                >
                  <svg width="26" height="26" viewBox="0 0 28 28" fill="none" className="mb-1.5">
                    <polygon
                      points="14,2 25,8.5 25,19.5 14,26 3,19.5 3,8.5"
                      stroke={current.accent}
                      strokeWidth="1.2"
                    />
                    <circle cx="14" cy="14" r="3" fill="#D4FF33" />
                  </svg>
                  <span className="font-mono text-[10px] text-tungsten mb-0.5">{current.badgeLabel}</span>
                  <span className="font-display font-bold text-lg text-alabaster">{current.metric}</span>
                </motion.div>
              </div>

              {/* Coursework Geometric Clusters (SRM IST) */}
              {current.coursework && (
                <div className="mt-6 pt-5 border-t border-white/[0.08]">
                  <div className="font-mono text-[10px] text-tungsten mb-3 tracking-widest">
                    CORE ACADEMIC MODULES ({current.coursework.length})
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {current.coursework.map((course, ci) => (
                      <div
                        key={course}
                        className="px-3 py-2 clip-chamfer-sm font-mono text-[11px] flex items-center gap-2"
                        style={{
                          background: 'rgba(255,255,255,0.035)',
                          border: '1px solid rgba(255,255,255,0.09)',
                          color: '#F3F3F0',
                        }}
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ background: ci % 2 === 0 ? '#FF5A26' : '#D4FF33' }}
                        />
                        <span className="truncate">{course}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Rich AceHacks 2025 -> VisionCount AI Engineering Dossier */}
              {current.id === 'acehacks' && (
                <div className="mt-6 pt-5 border-t border-white/[0.08] flex flex-col gap-4">
                  {current.summary && (
                    <p
                      className="text-alabaster/90 text-sm leading-relaxed"
                      style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                    >
                      {current.summary}
                    </p>
                  )}

                  {current.highlights && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {current.highlights.map((item, hi) => (
                        <div
                          key={hi}
                          className="p-3.5 clip-chamfer-sm flex flex-col gap-1.5"
                          style={{
                            background: 'rgba(212,255,51,0.04)',
                            border: '1px solid rgba(212,255,51,0.14)',
                          }}
                        >
                          <span className="font-mono text-[10px] text-chartreuse">
                            SIGNAL // {String(hi + 1).padStart(2, '0')}
                          </span>
                          <span className="text-xs sm:text-sm text-alabaster/90 leading-relaxed">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    {current.stack && (
                      <div className="flex flex-wrap gap-1.5">
                        {current.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 clip-chamfer-sm font-mono text-[11px]"
                            style={{
                              background: 'rgba(255,255,255,0.05)',
                              border: '1px solid rgba(255,255,255,0.11)',
                              color: '#F3F3F0',
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}

                    {current.projectId && onLaunchProject && (
                      <button
                        type="button"
                        onClick={() => onLaunchProject(current.projectId!)}
                        className="px-4 py-2 clip-chamfer-sm font-mono text-[11px] transition-all hover:brightness-125 cursor-pointer"
                        style={{
                          background: 'rgba(255,90,38,0.16)',
                          border: '1px solid rgba(255,90,38,0.48)',
                          color: '#FF5A26',
                          letterSpacing: '0.07em',
                        }}
                      >
                        LAUNCH PROJECT BLUEPRINT: VISIONCOUNT AI ↗
                      </button>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

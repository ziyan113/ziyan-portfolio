import { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { identity, projects, skills, education, achievements } from '../data/portfolio';
import PortalCard from '../components/PortalCard';

type Chamber = 'projects' | 'skills' | 'credentials' | 'contact';

interface RootHubProps {
  onEnterChamber: (chamber: Chamber) => void;
}

const portals = [
  {
    id: 'projects' as Chamber,
    code: '01',
    title: 'SELECTED SYSTEMS',
    subtitle: 'GestureType, Smart EV Scheduling & VisionCount AI',
    metaTag: `${projects.length} SYSTEMS`,
    accent: '#FF5A26',
    shape: 'prism-1' as const,
    desktopClass: 'md:left-[2%] md:top-[4%] md:w-[37%] md:h-[42%]',
    formulaLines: [
      'x̂_t = α·x_t + (1 - α)·x̂_{t-1}',
      'IoU = |B_p ∩ B_gt| / |B_p ∪ B_gt|',
    ],
  },
  {
    id: 'skills' as Chamber,
    code: '02',
    title: 'CAPABILITIES & STACK',
    subtitle: 'Languages, vision pipelines, backend frameworks & tools',
    metaTag: `${skills.reduce((acc, g) => acc + g.items.length, 0)} NODES`,
    accent: '#D4FF33',
    shape: 'prism-2' as const,
    desktopClass: 'md:right-[3%] md:top-[2%] md:w-[41%] md:h-[36%]',
    formulaLines: [
      '(I * K)(x,y) = ∑∑ I(x-u,y-v)·K(u,v)',
      '∇_θ J(θ) · λ ∈ ℝ³',
    ],
  },
  {
    id: 'credentials' as Chamber,
    code: '03',
    title: 'ACADEMICS & RECOGNITION',
    subtitle: 'Education & Hackathon Log',
    metaTag: `${education[0]?.grade ?? '8.74 CGPA'} · ${achievements.length} HONOR`,
    accent: '#FF5A26',
    shape: 'prism-3' as const,
    desktopClass: 'md:left-[10%] md:bottom-[4%] md:w-[36%] md:h-[39%]',
    formulaLines: [
      'P(A|B) = P(B|A)P(A) / P(B)',
      '∫_Ω λ·‖∇u‖² dΩ',
    ],
  },
  {
    id: 'contact' as Chamber,
    code: '04',
    title: 'DIRECT CHANNEL',
    subtitle: 'Transceiver console, GitHub radar & Chennai beacon',
    metaTag: 'TRANSCEIVER',
    accent: '#D4FF33',
    shape: 'prism-4' as const,
    desktopClass: 'md:right-[4%] md:bottom-[7%] md:w-[37%] md:h-[38%]',
    formulaLines: [
      'd = 2r arcsin(√(sin²(Δφ/2) + cos(φ₁)cos(φ₂)sin²(Δλ/2)))',
      '13.0827° N · 80.2707° E',
    ],
  },
];

export default function RootHub({ onEnterChamber }: RootHubProps) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const sx = useSpring(mx, { damping: 30, stiffness: 120 });
  const sy = useSpring(my, { damping: 30, stiffness: 120 });

  const svgX = useTransform(sx, [-1, 1], [-14, 14]);
  const svgY = useTransform(sy, [-1, 1], [-10, 10]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [mx, my]);

  return (
    <motion.div
      key="root-hub"
      initial={{ opacity: 0, scale: 1.06 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.16, filter: 'blur(8px)' }}
      transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0 flex flex-col overflow-hidden"
      style={{ zIndex: 10 }}
    >
      <div className="max-w-6xl w-full h-full mx-auto px-4 sm:px-8 py-4 sm:py-6 flex flex-col justify-between gap-3">
        {/* Top Identity Header + Chamfered Quick Actions */}
        <div className="flex items-start justify-between gap-3 flex-wrap shrink-0">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.5 }}
            className="glass-panel clip-chamfer-md px-5 py-3.5 sm:px-6 sm:py-4 flex flex-col gap-1.5 max-w-xl"
          >
            <h1
              className="font-display text-alabaster font-extrabold leading-tight"
              style={{
                fontSize: 'clamp(1.2rem, 2.5vw, 1.75rem)',
                letterSpacing: '-0.03em',
              }}
            >
              {identity.name}
            </h1>
            <p
              className="text-tungsten leading-snug"
              style={{
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                fontSize: 'clamp(0.74rem, 1.1vw, 0.86rem)',
              }}
            >
              {identity.role} · {identity.location}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {identity.focus.map((f, i) => (
                <span
                  key={f}
                  className="px-2.5 py-0.5 clip-chamfer-sm text-[10px] font-mono"
                  style={{
                    background: i === 0 ? 'rgba(255,90,38,0.12)' : 'rgba(212,255,51,0.08)',
                    border: `1px solid ${i === 0 ? 'rgba(255,90,38,0.28)' : 'rgba(212,255,51,0.2)'}`,
                    color: i === 0 ? '#FF5A26' : '#D4FF33',
                    letterSpacing: '0.04em',
                  }}
                >
                  {f}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.5 }}
            className="hidden sm:flex items-center gap-2.5"
          >
            <a
              href={identity.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel clip-chamfer-sm px-4 py-2.5 font-mono text-xs text-alabaster hover:text-amber transition-colors"
              style={{ fontSize: '0.7rem', letterSpacing: '0.06em', textDecoration: 'none' }}
            >
              GITHUB ↗
            </a>
            <a
              href={`mailto:${identity.email}`}
              className="glass-panel clip-chamfer-sm px-4 py-2.5 font-mono text-xs text-alabaster hover:text-chartreuse transition-colors"
              style={{ fontSize: '0.7rem', letterSpacing: '0.06em', textDecoration: 'none' }}
            >
              EMAIL ↗
            </a>
          </motion.div>
        </div>

        {/* Asymmetric Spatial Constellation Stage */}
        <div className="relative flex-1 min-h-0 w-full">
          {/* Desktop Animated SVG Telemetry Vector Lines, Coordinate Ticks & Orbital Arcs */}
          <motion.svg
            style={{ x: svgX, y: svgY }}
            className="hidden md:block absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 1000 600"
            preserveAspectRatio="none"
            fill="none"
          >
            <circle cx="500" cy="300" r="145" stroke="rgba(212,255,51,0.14)" strokeWidth="0.8" strokeDasharray="3 7" />
            <circle cx="500" cy="300" r="225" stroke="rgba(255,90,38,0.14)" strokeWidth="0.8" strokeDasharray="6 10" />
            <path d="M 330 300 A 170 170 0 0 1 670 300" stroke="rgba(255,255,255,0.1)" strokeWidth="0.7" />

            <line x1="210" y1="150" x2="755" y2="120" stroke="rgba(255,90,38,0.28)" strokeWidth="0.9" className="svg-flow" />
            <line x1="210" y1="150" x2="280" y2="440" stroke="rgba(212,255,51,0.24)" strokeWidth="0.9" className="svg-flow" />
            <line x1="755" y1="120" x2="775" y2="430" stroke="rgba(212,255,51,0.24)" strokeWidth="0.9" className="svg-flow" />
            <line x1="280" y1="440" x2="775" y2="430" stroke="rgba(255,90,38,0.28)" strokeWidth="0.9" className="svg-flow" />
            <line x1="210" y1="150" x2="775" y2="430" stroke="rgba(255,255,255,0.08)" strokeWidth="0.7" strokeDasharray="2 6" />
            <line x1="755" y1="120" x2="280" y2="440" stroke="rgba(255,255,255,0.08)" strokeWidth="0.7" strokeDasharray="2 6" />

            <line x1="485" y1="300" x2="515" y2="300" stroke="#FF5A26" strokeWidth="0.9" strokeOpacity="0.45" />
            <line x1="500" y1="285" x2="500" y2="315" stroke="#FF5A26" strokeWidth="0.9" strokeOpacity="0.45" />
            <circle cx="500" cy="300" r="3" fill="#D4FF33" fillOpacity="0.45" />

            <circle cx="210" cy="150" r="3.5" fill="#FF5A26" fillOpacity="0.55" />
            <circle cx="755" cy="120" r="3.5" fill="#D4FF33" fillOpacity="0.55" />
            <circle cx="280" cy="440" r="3.5" fill="#FF5A26" fillOpacity="0.55" />
            <circle cx="775" cy="430" r="3.5" fill="#D4FF33" fillOpacity="0.55" />
          </motion.svg>

          {/* Desktop: Staggered Asymmetric Constellation / Mobile: Clean 2-col Staggered Prism Grid */}
          <div className="h-full w-full grid grid-cols-2 gap-3 md:block">
            {portals.map((portal, i) => (
              <div
                key={portal.id}
                className={`min-h-[145px] md:min-h-0 md:absolute ${portal.desktopClass} ${
                  i % 2 === 1 ? 'translate-y-2 md:translate-y-0' : ''
                }`}
              >
                <PortalCard
                  code={portal.code}
                  title={portal.title}
                  subtitle={portal.subtitle}
                  metaTag={portal.metaTag}
                  accent={portal.accent}
                  shape={portal.shape}
                  formulaLines={portal.formulaLines}
                  onClick={() => onEnterChamber(portal.id)}
                  delay={0.1 + i * 0.07}
                  floatOffset={i}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Quiet interaction hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.6 }}
          className="flex items-center justify-center shrink-0 pt-1"
        >
          <span
            className="font-mono text-tungsten/70 text-center"
            style={{ fontSize: '0.62rem', letterSpacing: '0.14em' }}
          >
            <span className="hidden sm:inline">MOVE CURSOR FOR FORMULA X-RAY · SELECT A PRISM TO DIVE</span>
            <span className="sm:hidden">TAP A PRISM TO DIVE</span>
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
}

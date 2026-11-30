import { useRef, useCallback, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

type PrismShape = 'prism-1' | 'prism-2' | 'prism-3' | 'prism-4';

interface PortalCardProps {
  code: string;
  title: string;
  subtitle: string;
  metaTag?: string;
  accent: string;
  shape: PrismShape;
  formulaLines: string[];
  onClick: () => void;
  delay?: number;
  floatOffset?: number;
}

const CLIP_CLASS: Record<PrismShape, string> = {
  'prism-1': 'clip-prism-1',
  'prism-2': 'clip-prism-2',
  'prism-3': 'clip-prism-3',
  'prism-4': 'clip-prism-4',
};

const POLYGON_POINTS: Record<PrismShape, string> = {
  'prism-1': '0,6 5,0 100,0 100,88 92,100 0,100',
  'prism-2': '0,0 93,0 100,11 100,100 6,100 0,91',
  'prism-3': '7,0 100,0 100,92 94,100 0,100 0,10',
  'prism-4': '0,0 100,0 100,89 93,100 6,100 0,90',
};

export default function PortalCard({
  code,
  title,
  subtitle,
  metaTag,
  accent,
  shape,
  formulaLines,
  onClick,
  delay = 0,
  floatOffset = 0,
}: PortalCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [maskPos, setMaskPos] = useState({ x: '50%', y: '50%' });
  const [active, setActive] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springX = useSpring(mouseX, { damping: 24, stiffness: 260 });
  const springY = useSpring(mouseY, { damping: 24, stiffness: 260 });

  const rotateX = useTransform(springY, [0, 1], [6, -6]);
  const rotateY = useTransform(springX, [0, 1], [-6, 6]);
  const pullX = useTransform(springX, [0, 1], [-7, 7]);
  const pullY = useTransform(springY, [0, 1], [-7, 7]);

  const updatePointer = useCallback(
    (clientX: number, clientY: number) => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const relX = clientX - rect.left;
      const relY = clientY - rect.top;
      mouseX.set(Math.max(0, Math.min(1, relX / rect.width)));
      mouseY.set(Math.max(0, Math.min(1, relY / rect.height)));
      setMaskPos({
        x: `${relX.toFixed(0)}px`,
        y: `${relY.toFixed(0)}px`,
      });
    },
    [mouseX, mouseY]
  );

  const resetPointer = useCallback(() => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    setActive(false);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, scale: 0.92, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={(e) => updatePointer(e.clientX, e.clientY)}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={resetPointer}
      onTouchStart={(e) => {
        if (e.touches.length > 0) {
          setActive(true);
          updatePointer(e.touches[0].clientX, e.touches[0].clientY);
        }
      }}
      onTouchMove={(e) => {
        if (e.touches.length > 0) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }}
      onTouchEnd={resetPointer}
      onClick={onClick}
      className="h-full w-full cursor-pointer relative group"
      style={{
        transformStyle: 'preserve-3d',
        perspective: '900px',
        x: pullX,
        y: pullY,
      }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.985 }}
    >
      {/* Gentle staggered Zero-Gravity floating suspension */}
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{
          duration: 5.2 + floatOffset * 0.6,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: floatOffset * 0.7,
        }}
        className="h-full w-full"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <motion.div
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          className={`relative h-full w-full ${CLIP_CLASS[shape]}`}
        >
          {/* 1. Hidden Mathematical & CV Formula Substrate (peels open under pointer spotlight) */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-200"
            style={{
              opacity: active ? 1 : 0,
              background: 'rgba(9, 10, 13, 0.88)',
              maskImage: active
                ? `radial-gradient(circle 165px at ${maskPos.x} ${maskPos.y}, black 20%, rgba(0,0,0,0.6) 62%, transparent 100%)`
                : 'none',
              WebkitMaskImage: active
                ? `radial-gradient(circle 165px at ${maskPos.x} ${maskPos.y}, black 20%, rgba(0,0,0,0.6) 62%, transparent 100%)`
                : 'none',
            }}
          >
            <div className="blueprint-grid absolute inset-0" />
            <div className="absolute top-3.5 right-12 left-14 text-right flex flex-col gap-0.5 opacity-60 overflow-hidden">
              {formulaLines.map((eq, i) => (
                <div
                  key={i}
                  className="font-mono truncate"
                  style={{
                    fontSize: '0.58rem',
                    color: i % 2 === 0 ? '#D4FF33' : accent,
                    letterSpacing: '0.03em',
                  }}
                >
                  {eq}
                </div>
              ))}
            </div>
            <svg
              className="absolute right-4 bottom-3 w-24 h-24 opacity-40"
              viewBox="0 0 100 100"
              fill="none"
            >
              <circle cx="50" cy="50" r="38" stroke={accent} strokeWidth="0.6" strokeDasharray="3 4" />
              <circle cx="50" cy="50" r="20" stroke="#D4FF33" strokeWidth="0.5" />
              <line x1="50" y1="6" x2="50" y2="94" stroke={accent} strokeWidth="0.45" />
              <line x1="6" y1="50" x2="94" y2="50" stroke={accent} strokeWidth="0.45" />
            </svg>
          </div>

          {/* 2. Richer Frosted Glass Surface + Top-Left Specular Sheen */}
          <div
            className="absolute inset-0 pointer-events-none transition-all duration-150 bg-white/[0.035] backdrop-blur-xl"
            style={{
              backgroundImage:
                'linear-gradient(145deg, rgba(255,255,255,0.085) 0%, rgba(255,255,255,0.02) 48%, rgba(9,10,13,0.42) 100%)',
              boxShadow: 'inset 0 1px 0 0 rgba(255,255,255,0.16), inset 1px 0 0 0 rgba(255,255,255,0.1)',
              maskImage: active
                ? `radial-gradient(circle 145px at ${maskPos.x} ${maskPos.y}, transparent 0%, rgba(0,0,0,0.38) 56%, black 100%)`
                : 'none',
              WebkitMaskImage: active
                ? `radial-gradient(circle 145px at ${maskPos.x} ${maskPos.y}, transparent 0%, rgba(0,0,0,0.38) 56%, black 100%)`
                : 'none',
            }}
          />

          {/* 3. Crisp Chamfered Specular Polygon Border */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            fill="none"
          >
            <polygon
              points={POLYGON_POINTS[shape]}
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <polygon
              points={POLYGON_POINTS[shape]}
              stroke={accent}
              strokeWidth="1.25"
              strokeOpacity={active ? 0.72 : 0.2}
              vectorEffect="non-scaling-stroke"
              style={{ transition: 'stroke-opacity 0.25s ease' }}
            />
          </svg>

          {/* 4. Foreground Content */}
          <div className="relative z-10 p-4 sm:p-6 h-full flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between">
              <span
                className="font-mono font-normal tracking-widest"
                style={{
                  color: accent,
                  fontSize: '0.68rem',
                  letterSpacing: '0.14em',
                }}
              >
                [{code}]
              </span>
              <div
                className="w-7 h-7 clip-chamfer-sm flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                style={{
                  background: `${accent}18`,
                  border: `1px solid ${accent}44`,
                }}
              >
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path
                    d="M2 8L8 2M8 2H3M8 2V7"
                    stroke={accent}
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            <div
              className="rounded-lg py-1 pr-2"
              style={{
                background: active
                  ? 'radial-gradient(ellipse at 20% 50%, rgba(9,10,13,0.72) 0%, transparent 90%)'
                  : 'transparent',
              }}
            >
              {metaTag && (
                <div
                  className="font-mono mb-1 hidden sm:block"
                  style={{
                    fontSize: '0.6rem',
                    color: 'rgba(142, 146, 155, 0.9)',
                    letterSpacing: '0.12em',
                  }}
                >
                  {metaTag}
                </div>
              )}
              <h3
                className="font-display text-alabaster font-bold leading-tight mb-1"
                style={{
                  fontSize: 'clamp(0.95rem, 1.5vw, 1.28rem)',
                  letterSpacing: '-0.03em',
                }}
              >
                {title}
              </h3>
              <p
                className="text-tungsten leading-snug"
                style={{
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                  fontSize: 'clamp(0.72rem, 0.95vw, 0.84rem)',
                }}
              >
                {subtitle}
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

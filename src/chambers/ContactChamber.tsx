import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { identity } from '../data/portfolio';

function MagneticActionModule({
  label,
  value,
  href,
  external,
  accent,
  delay,
}: {
  label: string;
  value: string;
  href: string;
  external?: boolean;
  accent: string;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { damping: 20, stiffness: 250 });
  const sy = useSpring(my, { damping: 20, stiffness: 250 });
  const pullX = useTransform(sx, [-1, 1], [-6, 6]);
  const pullY = useTransform(sy, [-1, 1], [-6, 6]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
    my.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.45 }}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      style={{ x: pullX, y: pullY }}
      className="glass-panel clip-chamfer-md p-5 flex flex-col justify-between gap-4 relative"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-widest" style={{ color: accent }}>
          TRANSCEIVER // {label}
        </span>
        {copied && (
          <motion.span
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="font-mono text-[10px] text-chartreuse"
          >
            SIGNAL COPIED ✓
          </motion.span>
        )}
      </div>

      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className="font-display text-alabaster font-semibold text-base sm:text-lg hover:underline underline-offset-4 truncate"
        style={{ textDecorationColor: accent }}
      >
        {value}
      </a>

      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={handleCopy}
          className="relative flex-1 py-2 clip-chamfer-sm font-mono text-[11px] transition-all overflow-hidden"
          style={{
            background: copied ? 'rgba(212,255,51,0.16)' : 'rgba(255,255,255,0.05)',
            border: `1px solid ${copied ? '#D4FF33' : 'rgba(255,255,255,0.14)'}`,
            color: copied ? '#D4FF33' : '#F3F3F0',
            letterSpacing: '0.08em',
          }}
        >
          {copied ? 'CONFIRMED ✓' : `COPY ${label}`}
        </button>

        <a
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          className="px-4 py-2 clip-chamfer-sm font-mono text-[11px] transition-all hover:brightness-125"
          style={{
            background: `${accent}18`,
            border: `1px solid ${accent}48`,
            color: accent,
            textDecoration: 'none',
            letterSpacing: '0.08em',
          }}
        >
          DISPATCH ↗
        </a>
      </div>
    </motion.div>
  );
}

export default function ContactChamber() {
  const sanitizedPhone = identity.phone.replace(/\s+/g, '');

  return (
    <motion.div
      key="contact-chamber"
      initial={{ opacity: 0, scale: 0.88 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.12, filter: 'blur(6px)' }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0 flex flex-col"
      style={{ zIndex: 10 }}
    >
      <div className="max-w-5xl w-full h-full mx-auto flex flex-col px-4 sm:px-8">
        {/* Header */}
        <div className="pt-20 sm:pt-24 pb-4 shrink-0">
          <div className="hud-label mb-1">[04] SIGNAL TRANSCEIVER & COMMAND CONSOLE</div>
          <h2
            className="font-display text-alabaster font-bold"
            style={{ fontSize: 'clamp(1.3rem, 3.2vw, 2rem)', letterSpacing: '-0.03em' }}
          >
            Direct Channel
          </h2>
        </div>

        <div className="flex-1 min-h-0 pb-20 md:pb-8 inner-scroll">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Magnetic Email Transceiver */}
            <MagneticActionModule
              label="EMAIL"
              value={identity.email}
              href={`mailto:${identity.email}`}
              accent="#FF5A26"
              delay={0.08}
            />

            {/* Magnetic Phone Transceiver */}
            <MagneticActionModule
              label="PHONE"
              value={identity.phone}
              href={`tel:${sanitizedPhone}`}
              accent="#D4FF33"
              delay={0.14}
            />

            {/* GitHub Repository Radar Link */}
            <motion.a
              href={identity.github}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.45 }}
              whileHover={{ scale: 1.015 }}
              className="glass-panel clip-prism-1 p-5 flex items-center justify-between gap-4 group"
              style={{ textDecoration: 'none' }}
            >
              <div>
                <div className="font-mono text-[10px] text-amber mb-1.5 tracking-widest">
                  REPOSITORY RADAR // GITHUB
                </div>
                <div className="font-display text-alabaster font-semibold text-lg mb-1">
                  github.com/{identity.githubHandle}
                </div>
                <div className="font-mono text-xs text-tungsten group-hover:text-chartreuse transition-colors">
                  OPEN REPOSITORIES ↗
                </div>
              </div>

              {/* Animated Radar Ring */}
              <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                <span className="absolute inset-0 rounded-full border border-[#FF5A26]/40 pulse-ring" />
                <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
                  <circle cx="28" cy="28" r="24" stroke="rgba(255,255,255,0.14)" strokeWidth="0.8" />
                  <circle cx="28" cy="28" r="14" stroke="#FF5A26" strokeWidth="0.8" strokeDasharray="3 4" />
                  <line x1="28" y1="4" x2="28" y2="52" stroke="rgba(255,255,255,0.12)" strokeWidth="0.6" />
                  <line x1="4" y1="28" x2="52" y2="28" stroke="rgba(255,255,255,0.12)" strokeWidth="0.6" />
                  <circle cx="28" cy="28" r="3" fill="#D4FF33" />
                </svg>
              </div>
            </motion.a>

            {/* Live Simulated Status Beacon — Chennai, IN */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.26, duration: 0.45 }}
              className="glass-panel clip-prism-2 p-5 flex items-center justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#D4FF33] animate-pulse" />
                  <span className="font-mono text-[10px] text-chartreuse tracking-widest">
                    STATION BEACON // CHENNAI, IN
                  </span>
                </div>
                <div className="font-display text-alabaster font-semibold text-lg mb-1">
                  {identity.location}
                </div>
                <div className="font-mono text-xs text-tungsten">
                  13.0827° N · 80.2707° E · IST (UTC+05:30)
                </div>
              </div>

              {/* Animated Signal Waveform */}
              <div className="flex items-end gap-1 h-12 shrink-0 px-2">
                {[0.45, 0.9, 0.65, 1.0, 0.55, 0.8].map((h, i) => (
                  <motion.span
                    key={i}
                    className="w-1 rounded-full"
                    style={{ background: i % 2 === 0 ? '#D4FF33' : '#FF5A26', height: `${h * 38}px` }}
                    animate={{ scaleY: [0.4, 1, 0.5] }}
                    transition={{
                      duration: 1.2 + i * 0.15,
                      repeat: Infinity,
                      repeatType: 'reverse',
                      ease: 'easeInOut',
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

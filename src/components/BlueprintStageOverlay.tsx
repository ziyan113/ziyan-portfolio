import { useEffect, useState } from 'react';

export default function BlueprintStageOverlay() {
  const [vector, setVector] = useState({ x: 0, y: 0, angle: '0.0', mag: '0.00' });

  useEffect(() => {
    let rafId = 0;
    let latest = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    const update = () => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const dx = (latest.x - cx) / Math.max(cx, 1);
      const dy = (cy - latest.y) / Math.max(cy, 1);
      const angle = ((Math.atan2(dy, dx) * 180) / Math.PI).toFixed(1);
      const mag = Math.hypot(dx, dy).toFixed(2);
      setVector({ x: Math.round(latest.x), y: Math.round(latest.y), angle, mag });
    };

    const onMove = (e: MouseEvent) => {
      latest = { x: e.clientX, y: e.clientY };
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    const onTouch = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        latest = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(update);
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('touchmove', onTouch, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onTouch);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none select-none overflow-hidden"
      style={{
        zIndex: 2,
        maskImage:
          'radial-gradient(circle 280px at var(--mouse-x, 50vw) var(--mouse-y, 50vh), rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.55) 45%, transparent 100%)',
        WebkitMaskImage:
          'radial-gradient(circle 280px at var(--mouse-x, 50vw) var(--mouse-y, 50vh), rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.55) 45%, transparent 100%)',
      }}
      aria-hidden="true"
    >
      {/* Fine engineering coordinate grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(212, 255, 51, 0.12) 1px, transparent 1px),
            linear-gradient(90deg, rgba(212, 255, 51, 0.12) 1px, transparent 1px),
            linear-gradient(rgba(255, 90, 38, 0.055) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 90, 38, 0.055) 1px, transparent 1px)
          `,
          backgroundSize: '96px 96px, 96px 96px, 24px 24px, 24px 24px',
        }}
      />

      {/* Optical calibration SVG schematics & hand-landmark vectors */}
      <svg
        className="absolute inset-0 w-full h-full opacity-60"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <line x1="720" y1="0" x2="720" y2="900" stroke="#D4FF33" strokeWidth="0.55" strokeDasharray="4 8" />
        <line x1="0" y1="450" x2="1440" y2="450" stroke="#D4FF33" strokeWidth="0.55" strokeDasharray="4 8" />

        <circle cx="720" cy="450" r="200" stroke="#FF5A26" strokeWidth="0.7" strokeDasharray="2 6" />
        <circle cx="720" cy="450" r="350" stroke="#D4FF33" strokeWidth="0.55" strokeDasharray="6 10" />
        <circle cx="720" cy="450" r="510" stroke="#8E929B" strokeWidth="0.45" strokeDasharray="3 12" />

        {/* 21-point hand landmark skeleton projection */}
        <g stroke="#D4FF33" strokeWidth="0.75" opacity="0.72">
          <polyline points="170,620 198,555 215,495 225,445" />
          <polyline points="170,620 225,550 250,480 264,430" />
          <polyline points="170,620 248,565 280,505 300,455" />
          <polyline points="170,620 265,588 302,542 325,505" />
          <circle cx="170" cy="620" r="3.5" fill="#FF5A26" />
          <circle cx="225" cy="445" r="2.5" fill="#D4FF33" />
          <circle cx="264" cy="430" r="2.5" fill="#D4FF33" />
          <circle cx="300" cy="455" r="2.5" fill="#D4FF33" />
        </g>

        {/* YOLOv8 Bounding-Box & Kernel Geometry */}
        <g stroke="#FF5A26" strokeWidth="0.75" opacity="0.72">
          <rect x="1050" y="190" width="230" height="145" strokeDasharray="4 4" />
          <rect x="1085" y="215" width="165" height="105" stroke="#D4FF33" strokeDasharray="2 3" />
          <line x1="1168" y1="175" x2="1168" y2="350" strokeWidth="0.5" />
          <line x1="1035" y1="262" x2="1295" y2="262" strokeWidth="0.5" />
        </g>
      </svg>

      {/* Mathematical & Algorithmic Substrate Formulas */}
      <div
        className="hidden md:block absolute top-44 left-6 font-mono text-[10px] leading-relaxed opacity-75"
        style={{ color: 'rgba(212, 255, 51, 0.72)' }}
      >
        <div>x̂_t = α·x_t + (1 - α)·x̂_&#123;t-1&#125;</div>
        <div>L_i = [x_i, y_i, z_i]^T ∈ ℝ³ · 21 LANDMARKS</div>
        <div>τ_low &lt; δ(p_thumb, p_index) &lt; τ_high</div>
      </div>

      <div
        className="hidden md:block absolute top-44 right-6 text-right font-mono text-[10px] leading-relaxed opacity-75"
        style={{ color: 'rgba(255, 90, 38, 0.75)' }}
      >
        <div>IoU = |B_p ∩ B_gt| / |B_p ∪ B_gt|</div>
        <div>(I * K)(x, y) = ∑_u ∑_v I(x - u, y - v)·K(u, v)</div>
        <div>∇_θ J(θ) · σ(z_i) = e^&#123;z_i&#125; / ∑_j e^&#123;z_j&#125;</div>
      </div>

      <div
        className="hidden md:block absolute bottom-16 left-8 font-mono text-[10px] leading-relaxed"
        style={{ color: 'rgba(212, 255, 51, 0.78)' }}
      >
        <div>d = 2r · arcsin(√(sin²(Δφ/2) + cos(φ₁)cos(φ₂)sin²(Δλ/2)))</div>
        <div>∫_Ω λ·‖∇u‖² dΩ · MATRIX R ∈ SO(3)</div>
      </div>

      <div
        className="hidden md:block absolute bottom-16 right-8 text-right font-mono text-[10px] leading-relaxed"
        style={{ color: 'rgba(255, 90, 38, 0.8)' }}
      >
        <div>
          PTR [{vector.x}, {vector.y}] · θ = {vector.angle}° · ‖v‖ = {vector.mag}
        </div>
        <div>SUBSTRATE // CV + GEO + ML</div>
      </div>
    </div>
  );
}

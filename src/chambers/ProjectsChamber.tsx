import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects, type Project } from '../data/portfolio';

interface ProjectsChamberProps {
  onBack: () => void;
  onProjectSelect: (project: Project) => void;
  selectedProject: Project | null;
  initialProjectId?: string | null;
}

type BlueprintLayer = 'pipeline' | 'mechanics' | 'verification';

interface PipelineSpec {
  metricBadge: string;
  secondaryMetric: string;
  formula: string;
  nodes: {
    stage: string;
    title: string;
    detail: string;
  }[];
}

const PIPELINE_SPECS: Record<string, PipelineSpec> = {
  gesturetype: {
    metricBadge: '22 Automated Pytest Checks',
    secondaryMetric: 'Touchless Resize & Move',
    formula: 'x̂_t = α·x_t + (1 - α)·x̂_{t-1}',
    nodes: [
      { stage: '01 // INPUT', title: 'Webcam Frame Feed', detail: 'OpenCV real-time capture' },
      { stage: '02 // PROCESS', title: 'MediaPipe + Hysteresis', detail: 'Smoothing · Temporal Validation · Key Lock' },
      { stage: '03 // OUTPUT', title: 'External App Typing', detail: 'Browsers & Code Editors (Windows OS)' },
    ],
  },
  evcharging: {
    metricBadge: 'Zero Double-Booking Constraints',
    secondaryMetric: 'Haversine GPS Discovery',
    formula: 'd = 2r arcsin(√(sin²(Δφ/2) + cos(φ₁)cos(φ₂)sin²(Δλ/2)))',
    nodes: [
      { stage: '01 // INPUT', title: 'Auth & GPS Coordinates', detail: 'HTML / CSS Client Interface' },
      { stage: '02 // PROCESS', title: 'Flask REST APIs', detail: 'Availability · Haversine Distance · Validation' },
      { stage: '03 // OUTPUT', title: 'MySQL Relational Lock', detail: 'Booking Confirmation & Admin Controls' },
    ],
  },
  visioncount: {
    metricBadge: 'Real-Time YOLOv8 Stream',
    secondaryMetric: 'Images & Custom Video',
    formula: 'IoU = |B_p ∩ B_gt| / |B_p ∪ B_gt|',
    nodes: [
      { stage: '01 // INPUT', title: 'Image / Video Feed', detail: 'Custom stream upload' },
      { stage: '02 // PROCESS', title: 'Trained YOLOv8 Model', detail: 'Object Detection & Frame Aggregation' },
      { stage: '03 // OUTPUT', title: 'Streamlit Dashboard', detail: 'Live Counts & Statistical Readouts' },
    ],
  },
};

export default function ProjectsChamber({
  onBack,
  onProjectSelect,
  initialProjectId,
}: ProjectsChamberProps) {
  void onBack;
  const [activeId, setActiveId] = useState<string>(
    initialProjectId && projects.some((p) => p.id === initialProjectId)
      ? initialProjectId
      : projects[0]?.id ?? 'gesturetype'
  );
  const [layer, setLayer] = useState<BlueprintLayer>('pipeline');

  useEffect(() => {
    if (initialProjectId && projects.some((p) => p.id === initialProjectId)) {
      setActiveId(initialProjectId);
      setLayer('pipeline');
    }
  }, [initialProjectId]);

  const activeProject = projects.find((p) => p.id === activeId) ?? projects[0];
  const spec = PIPELINE_SPECS[activeProject.id] ?? {
    metricBadge: activeProject.period,
    secondaryMetric: `${activeProject.stack.length} Core Modules`,
    formula: 'SYSTEM_PIPELINE // ACTIVE',
    nodes: [
      { stage: '01 // INPUT', title: 'System Input', detail: activeProject.stack[0] ?? 'Stream' },
      { stage: '02 // PROCESS', title: 'Core Engine', detail: activeProject.stack.slice(1, 3).join(' · ') },
      { stage: '03 // OUTPUT', title: 'Target Output', detail: activeProject.period },
    ],
  };

  return (
    <motion.div
      key="projects-chamber"
      initial={{ opacity: 0, scale: 0.88 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.12, filter: 'blur(6px)' }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0 flex flex-col"
      style={{ zIndex: 10 }}
    >
      <div className="max-w-6xl w-full h-full mx-auto flex flex-col px-4 sm:px-8">
        {/* Chamber Header */}
        <div className="pt-20 sm:pt-24 pb-3 flex flex-wrap items-end justify-between gap-3 shrink-0">
          <div>
            <div className="hud-label mb-1">[01] OPTICAL LENS DECK // SELECTED SYSTEMS</div>
            <h2
              className="font-display text-alabaster font-bold"
              style={{ fontSize: 'clamp(1.3rem, 3.2vw, 2rem)', letterSpacing: '-0.03em' }}
            >
              System Architecture Stage
            </h2>
          </div>

          {/* Key Metric Callout Pill */}
          <motion.div
            key={spec.metricBadge}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel clip-chamfer-sm px-4 py-2 flex items-center gap-3"
          >
            <span className="w-2 h-2 rounded-full bg-[#D4FF33]" />
            <span className="font-mono text-xs text-chartreuse">{spec.metricBadge}</span>
          </motion.div>
        </div>

        {/* Selectable Angled Glass Prisms Rail (Arc Staggered) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pb-4 shrink-0">
          {projects.map((project, idx) => {
            const isSelected = project.id === activeProject.id;
            const accent = idx % 2 === 0 ? '#FF5A26' : '#D4FF33';
            const arcOffset = idx === 1 ? 'sm:-translate-y-1.5' : 'sm:translate-y-1';

            return (
              <motion.button
                type="button"
                key={project.id}
                onClick={() => setActiveId(project.id)}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                className={`text-left glass-panel clip-chamfer-md px-4 py-3.5 transition-all relative ${arcOffset}`}
                style={{
                  borderColor: isSelected ? `${accent}88` : 'rgba(255,255,255,0.1)',
                  boxShadow: isSelected ? `0 0 28px ${accent}22` : undefined,
                }}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span
                    className="font-mono text-[11px] font-semibold"
                    style={{ color: accent, letterSpacing: '0.1em' }}
                  >
                    {project.code}
                  </span>
                  <span className="font-mono text-[10px] text-tungsten">{project.period}</span>
                </div>
                <div
                  className="font-display font-semibold text-alabaster leading-snug truncate"
                  style={{ fontSize: '0.94rem', letterSpacing: '-0.02em' }}
                >
                  {project.title}
                </div>
                {isSelected && (
                  <motion.div
                    layoutId="active-prism-indicator"
                    className="mt-2 h-0.5 w-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${accent}, transparent)` }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Central Spatial Blueprint Stage */}
        <div className="flex-1 min-h-0 pb-20 md:pb-6 inner-scroll">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.03 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel clip-prism-1 p-5 sm:p-6 flex flex-col gap-5"
            >
              {/* Stage Top Controls: Blueprint Layer Switcher + Deep Inspect */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { id: 'pipeline', label: '01 // PIPELINE FLOW' },
                      { id: 'mechanics', label: '02 // MECHANICS MATRIX' },
                      { id: 'verification', label: '03 // STACK & SPECS' },
                    ] as { id: BlueprintLayer; label: string }[]
                  ).map((tab) => {
                    const activeTab = layer === tab.id;
                    return (
                      <button
                        type="button"
                        key={tab.id}
                        onClick={() => setLayer(tab.id)}
                        className="px-3.5 py-1.5 clip-chamfer-sm font-mono text-[11px] transition-all"
                        style={{
                          background: activeTab ? 'rgba(255,90,38,0.16)' : 'rgba(255,255,255,0.04)',
                          border: `1px solid ${activeTab ? 'rgba(255,90,38,0.45)' : 'rgba(255,255,255,0.09)'}`,
                          color: activeTab ? '#FF5A26' : '#8E929B',
                          letterSpacing: '0.07em',
                        }}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => onProjectSelect(activeProject)}
                  className="px-4 py-1.5 clip-chamfer-sm font-mono text-[11px] transition-all hover:brightness-125"
                  style={{
                    background: 'rgba(212,255,51,0.12)',
                    border: '1px solid rgba(212,255,51,0.35)',
                    color: '#D4FF33',
                    letterSpacing: '0.08em',
                  }}
                >
                  DEEP LENS VIEW ↗
                </button>
              </div>

              {/* Layer Views */}
              <AnimatePresence mode="wait">
                {layer === 'pipeline' && (
                  <motion.div
                    key="layer-pipeline"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="flex flex-col gap-5"
                  >
                    {/* Interactive Input -> Processing -> Output Signal Flow */}
                    <div className="relative grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
                      {spec.nodes.map((node, ni) => {
                        const nodeAccent = ni === 1 ? '#D4FF33' : '#FF5A26';
                        return (
                          <div key={node.stage} className="relative flex flex-col">
                            <motion.div
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: ni * 0.08 }}
                              className="h-full p-4 rounded-xl relative"
                              style={{
                                background: 'rgba(255,255,255,0.03)',
                                border: `1px solid ${nodeAccent}35`,
                              }}
                            >
                              <div
                                className="font-mono text-[10px] mb-2"
                                style={{ color: nodeAccent, letterSpacing: '0.1em' }}
                              >
                                {node.stage}
                              </div>
                              <div className="font-display font-semibold text-alabaster text-base mb-1">
                                {node.title}
                              </div>
                              <div className="font-mono text-xs text-tungsten leading-relaxed">
                                {node.detail}
                              </div>
                            </motion.div>

                            {/* Signal Connector on Desktop */}
                            {ni < 2 && (
                              <div className="hidden md:flex items-center justify-center absolute -right-4 top-1/2 -translate-y-1/2 z-20 w-4">
                                <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
                                  <line x1="0" y1="6" x2="14" y2="6" stroke="#D4FF33" strokeWidth="1.2" className="svg-flow" />
                                  <path d="M10 2L14 6L10 10" stroke="#FF5A26" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Formula + Metric Telemetry Bar */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div
                        className="md:col-span-2 p-3.5 rounded-xl flex items-center justify-between gap-3"
                        style={{ background: 'rgba(212,255,51,0.04)', border: '1px solid rgba(212,255,51,0.14)' }}
                      >
                        <span className="font-mono text-[10px] text-tungsten shrink-0">CORE SIGNAL</span>
                        <span className="font-mono text-xs text-chartreuse truncate">{spec.formula}</span>
                      </div>
                      <div
                        className="p-3.5 rounded-xl flex items-center justify-between gap-2"
                        style={{ background: 'rgba(255,90,38,0.06)', border: '1px solid rgba(255,90,38,0.2)' }}
                      >
                        <span className="font-mono text-[10px] text-tungsten">MODE</span>
                        <span className="font-mono text-xs text-amber">{spec.secondaryMetric}</span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {layer === 'mechanics' && (
                  <motion.div
                    key="layer-mechanics"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
                  >
                    {activeProject.mechanicsPoints.map((pt, i) => (
                      <div
                        key={i}
                        className="p-4 clip-chamfer-sm flex flex-col justify-between gap-2"
                        style={{
                          background: 'rgba(255,255,255,0.03)',
                          border: '1px solid rgba(255,255,255,0.09)',
                        }}
                      >
                        <span className="font-mono text-[10px] text-amber">
                          MODULE // {String(i + 1).padStart(2, '0')}
                        </span>
                        <p className="text-sm text-alabaster/90 leading-relaxed">{pt}</p>
                      </div>
                    ))}
                  </motion.div>
                )}

                {layer === 'verification' && (
                  <motion.div
                    key="layer-verification"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                  >
                    <div className="flex flex-wrap gap-2 content-start">
                      {activeProject.stack.map((tech, i) => (
                        <div
                          key={tech}
                          className="px-4 py-2.5 clip-chamfer-sm font-mono text-xs"
                          style={{
                            background: i % 2 === 0 ? 'rgba(255,90,38,0.12)' : 'rgba(212,255,51,0.08)',
                            border: `1px solid ${i % 2 === 0 ? 'rgba(255,90,38,0.3)' : 'rgba(212,255,51,0.22)'}`,
                            color: i % 2 === 0 ? '#FF5A26' : '#D4FF33',
                          }}
                        >
                          {tech}
                        </div>
                      ))}
                    </div>

                    <div className="grid gap-2">
                      {activeProject.techDetails.map((td) => (
                        <div
                          key={td.label}
                          className="flex items-center justify-between gap-3 px-3.5 py-2 rounded-lg"
                          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
                        >
                          <span className="font-mono text-[10px] text-tungsten uppercase">{td.label}</span>
                          <span className="font-mono text-xs text-alabaster">{td.value}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

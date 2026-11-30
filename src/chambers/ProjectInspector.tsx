import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { type Project } from '../data/portfolio';

type Tab = 'overview' | 'mechanics' | 'tech';

interface ProjectInspectorProps {
  project: Project;
}

export default function ProjectInspector({ project }: ProjectInspectorProps) {
  const [activeTab, setActiveTab] = useState<Tab>('overview');

  const tabs: { id: Tab; label: string; code: string }[] = [
    { id: 'overview', label: 'System Overview & Impact', code: 'TAB-A' },
    { id: 'mechanics', label: 'Core Mechanics & Architecture', code: 'TAB-B' },
    { id: 'tech', label: 'Tech Stack & Verification', code: 'TAB-C' },
  ];

  return (
    <motion.div
      key="project-inspector"
      initial={{ opacity: 0, scale: 0.88 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.1, filter: 'blur(6px)' }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0 flex flex-col"
      style={{ zIndex: 10 }}
    >
      <div className="max-w-5xl w-full h-full mx-auto flex flex-col px-4 sm:px-8">
        {/* Inspector header */}
        <div className="pt-20 sm:pt-24 pb-4 shrink-0">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <div className="hud-label mb-1">
                [01] SYSTEMS // <span style={{ color: '#FF5A26' }}>{project.code}</span>
              </div>
              <h2
                className="font-display text-alabaster font-bold"
                style={{ fontSize: 'clamp(1.25rem, 3vw, 1.9rem)', letterSpacing: '-0.03em' }}
              >
                {project.title}
              </h2>
              <p className="hud-label mt-1">{project.period}</p>
            </div>
            {/* Stack badges */}
            <div className="flex flex-wrap gap-1.5 max-w-xs sm:justify-end">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded-md text-[10px] font-mono"
                  style={{
                    background: 'rgba(255,90,38,0.1)',
                    border: '1px solid rgba(255,90,38,0.22)',
                    color: '#FF5A26',
                    letterSpacing: '0.04em',
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Tab switcher */}
        <div className="mb-4 flex gap-2 flex-wrap shrink-0">
          {tabs.map((tab) => (
            <button
              type="button"
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="relative glass-panel clip-chamfer-sm px-4 py-2 flex items-center gap-2 transition-all"
              style={{
                borderColor: activeTab === tab.id ? 'rgba(255,90,38,0.45)' : undefined,
                boxShadow: activeTab === tab.id ? '0 0 18px rgba(255,90,38,0.12)' : undefined,
              }}
            >
              <span
                className="font-mono text-[10px]"
                style={{
                  color: activeTab === tab.id ? '#FF5A26' : 'var(--tungsten)',
                  letterSpacing: '0.08em',
                }}
              >
                {tab.code}
              </span>
              <span
                className="text-xs font-medium"
                style={{
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                  color: activeTab === tab.id ? 'var(--alabaster)' : 'var(--tungsten)',
                  fontSize: '0.78rem',
                }}
              >
                {tab.label}
              </span>
            </button>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px mb-5 shrink-0" style={{ background: 'rgba(255,255,255,0.08)' }} />

        {/* Tab content */}
        <div className="flex-1 min-h-0 pb-20 md:pb-8 inner-scroll">
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="flex flex-col gap-4"
              >
                <div className="glass-panel clip-prism-1 p-5 sm:p-6">
                  <div className="hud-label mb-3">SYSTEM OVERVIEW</div>
                  <p
                    className="text-alabaster leading-relaxed"
                    style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.92rem', lineHeight: 1.75 }}
                  >
                    {project.summary}
                  </p>
                </div>

                <div className="glass-panel clip-chamfer-md p-5 sm:p-6">
                  <div className="hud-label mb-3">KEY HIGHLIGHTS & IMPACT</div>
                  <ul className="flex flex-col gap-3">
                    {project.impact.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span
                          className="shrink-0 font-mono text-xs mt-0.5"
                          style={{ color: '#FF5A26' }}
                        >
                          ▹
                        </span>
                        <span
                          className="text-alabaster/90 text-sm leading-relaxed"
                          style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.86rem' }}
                        >
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}

            {activeTab === 'mechanics' && (
              <motion.div
                key="mechanics"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="flex flex-col gap-4"
              >
                <div className="glass-panel rounded-2xl p-5 sm:p-6">
                  <div className="hud-label mb-3">ARCHITECTURAL OVERVIEW</div>
                  <p
                    className="text-alabaster leading-relaxed"
                    style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.9rem', lineHeight: 1.75 }}
                  >
                    {project.mechanics}
                  </p>
                </div>

                <div className="glass-panel rounded-2xl p-5 sm:p-6">
                  <div className="hud-label mb-3">ENGINEERING MECHANISMS</div>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {project.mechanicsPoints.map((point, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-3 p-3.5 rounded-xl"
                        style={{ background: 'rgba(212,255,51,0.04)', border: '1px solid rgba(212,255,51,0.1)' }}
                      >
                        <span
                          className="shrink-0 font-mono text-[11px] mt-0.5 w-6"
                          style={{ color: '#D4FF33' }}
                        >
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span
                          className="text-alabaster/85 text-sm leading-relaxed"
                          style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.84rem' }}
                        >
                          {point}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'tech' && (
              <motion.div
                key="tech"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="flex flex-col gap-4"
              >
                <div className="glass-panel rounded-2xl p-5 sm:p-6">
                  <div className="hud-label mb-4">SPECIFICATIONS & VERIFICATION</div>
                  <div className="grid gap-2">
                    {project.techDetails.map((detail, i) => (
                      <div
                        key={i}
                        className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 py-2.5 border-b"
                        style={{ borderColor: 'rgba(255,255,255,0.06)' }}
                      >
                        <span
                          className="shrink-0 font-mono text-xs sm:w-40"
                          style={{ color: 'var(--tungsten)', fontSize: '0.68rem', letterSpacing: '0.08em' }}
                        >
                          {detail.label.toUpperCase()}
                        </span>
                        <span
                          className="font-mono text-sm"
                          style={{ color: '#FF5A26', fontSize: '0.82rem' }}
                        >
                          {detail.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass-panel rounded-2xl p-5 sm:p-6">
                  <div className="hud-label mb-3">STACK COMPONENTS</div>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech, i) => (
                      <div
                        key={tech}
                        className="px-3.5 py-2 rounded-lg font-mono text-xs"
                        style={{
                          background: i % 2 === 0 ? 'rgba(255,90,38,0.1)' : 'rgba(212,255,51,0.08)',
                          border: `1px solid ${i % 2 === 0 ? 'rgba(255,90,38,0.22)' : 'rgba(212,255,51,0.18)'}`,
                          color: i % 2 === 0 ? '#FF5A26' : '#D4FF33',
                          fontSize: '0.75rem',
                        }}
                      >
                        {tech}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

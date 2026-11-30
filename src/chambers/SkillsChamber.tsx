import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { skills, education, languagesSpoken } from '../data/portfolio';

type NodeKind = 'coursework' | 'language' | 'framework' | 'tool';

interface GraphNode {
  id: string;
  label: string;
  shortLabel?: string;
  kind: NodeKind;
  x: number; // 0..1000 SVG space
  y: number; // 0..560 SVG space
  accent: string;
}

const SHORT_LABELS: Record<string, string> = {
  'Artificial Intelligence': 'Artificial Intelligence',
  'Digital Image Processing': 'Digital Image Proc.',
  'Artificial Neural Networks': 'Neural Networks',
  'Operating Systems': 'Operating Systems',
  'Probability and Queueing Theory': 'Prob. & Queueing',
  'Calculus and Linear Algebra': 'Calculus & LinAlg',
  'Data Structures and Algorithms': 'DSA',
  'Design and Analysis of Algorithms': 'Algorithm Design',
};

const DEPENDENCY_MAP: Record<string, string[]> = {
  Python: [
    'OpenCV',
    'MediaPipe',
    'Pandas',
    'NumPy',
    'FastAPI',
    'Flask',
    'Streamlit',
    'Pytest',
    'REST APIs',
    'Artificial Intelligence',
    'Artificial Neural Networks',
    'Data Structures and Algorithms',
  ],
  'C++': [
    'Data Structures and Algorithms',
    'Design and Analysis of Algorithms',
    'Operating Systems',
    'OpenCV',
  ],
  HTML: ['Flask', 'REST APIs', 'Streamlit'],
  SQL: ['MySQL', 'Flask', 'FastAPI', 'Pandas'],
  OpenCV: ['Python', 'C++', 'MediaPipe', 'Digital Image Processing', 'NumPy', 'Streamlit'],
  MediaPipe: ['Python', 'OpenCV', 'Artificial Intelligence', 'Pytest'],
  Pandas: ['Python', 'NumPy', 'SQL', 'Probability and Queueing Theory'],
  NumPy: ['Python', 'OpenCV', 'Pandas', 'Calculus and Linear Algebra', 'Artificial Neural Networks'],
  FastAPI: ['Python', 'REST APIs', 'MySQL', 'Pytest'],
  Flask: ['Python', 'HTML', 'SQL', 'REST APIs', 'MySQL'],
  Streamlit: ['Python', 'OpenCV', 'Pandas', 'HTML'],
  Git: ['GitHub', 'Pytest', 'Python'],
  GitHub: ['Git', 'Pytest'],
  'REST APIs': ['Flask', 'FastAPI', 'MySQL', 'HTML', 'Python'],
  Pytest: ['Python', 'MediaPipe', 'FastAPI', 'Git'],
  MySQL: ['SQL', 'Flask', 'FastAPI', 'REST APIs'],
  'Artificial Intelligence': ['Python', 'Artificial Neural Networks', 'Probability and Queueing Theory', 'MediaPipe'],
  'Digital Image Processing': ['OpenCV', 'NumPy', 'Calculus and Linear Algebra'],
  'Artificial Neural Networks': ['Python', 'NumPy', 'Artificial Intelligence', 'Calculus and Linear Algebra'],
  'Operating Systems': ['C++', 'Python'],
  'Probability and Queueing Theory': ['Pandas', 'Artificial Intelligence'],
  'Calculus and Linear Algebra': ['NumPy', 'Digital Image Processing', 'Artificial Neural Networks'],
  'Data Structures and Algorithms': ['Python', 'C++', 'Design and Analysis of Algorithms'],
  'Design and Analysis of Algorithms': ['C++', 'Data Structures and Algorithms'],
};

const KIND_META: Record<NodeKind, { label: string; color: string }> = {
  coursework: { label: 'COURSEWORK', color: '#8E929B' },
  language: { label: 'LANGUAGES', color: '#FF5A26' },
  framework: { label: 'CV / FRAMEWORKS', color: '#D4FF33' },
  tool: { label: 'TOOLS & ARCH', color: '#FF5A26' },
};

export default function SkillsChamber() {
  const [selectedId, setSelectedId] = useState<string | null>('OpenCV');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeId = hoveredId ?? selectedId;

  const { nodes, edges } = useMemo(() => {
    const courseworkItems = education[0]?.coursework ?? [];
    const langItems = skills.find((s) => s.group.toLowerCase().includes('language'))?.items ?? [];
    const frameworkItems = skills.find((s) => s.group.toLowerCase().includes('framework'))?.items ?? [];
    const toolItems = skills.find((s) => s.group.toLowerCase().includes('tool'))?.items ?? [];

    const buildBand = (
      items: string[],
      kind: NodeKind,
      baseX: number,
      jitterPattern: number[],
      accent: string
    ): GraphNode[] => {
      const count = items.length;
      return items.map((item, idx) => {
        const t = count === 1 ? 0.5 : idx / (count - 1);
        const y = 58 + t * 444;
        const x = baseX + (jitterPattern[idx % jitterPattern.length] ?? 0);
        return {
          id: item,
          label: item,
          shortLabel: SHORT_LABELS[item] ?? item,
          kind,
          x,
          y,
          accent,
        };
      });
    };

    const allNodes: GraphNode[] = [
      ...buildBand(courseworkItems, 'coursework', 135, [-22, 18, -14, 24], '#8E929B'),
      ...buildBand(langItems, 'language', 390, [-18, 22, -16, 18], '#FF5A26'),
      ...buildBand(frameworkItems, 'framework', 645, [16, -24, 22, -16], '#D4FF33'),
      ...buildBand(toolItems, 'tool', 880, [-18, 16, -22, 14], '#FF5A26'),
    ];

    const nodeById = new Map(allNodes.map((n) => [n.id, n]));
    const edgeSet = new Set<string>();
    const builtEdges: { id: string; from: GraphNode; to: GraphNode }[] = [];

    for (const [sourceId, targets] of Object.entries(DEPENDENCY_MAP)) {
      const fromNode = nodeById.get(sourceId);
      if (!fromNode) continue;
      for (const targetId of targets) {
        const toNode = nodeById.get(targetId);
        if (!toNode) continue;
        const key = [sourceId, targetId].sort().join('::');
        if (edgeSet.has(key)) continue;
        edgeSet.add(key);
        builtEdges.push({ id: key, from: fromNode, to: toNode });
      }
    }

    return { nodes: allNodes, edges: builtEdges };
  }, []);

  const connectedSet = useMemo(() => {
    if (!activeId) return null;
    const related = new Set<string>([activeId]);
    for (const edge of edges) {
      if (edge.from.id === activeId) related.add(edge.to.id);
      if (edge.to.id === activeId) related.add(edge.from.id);
    }
    return related;
  }, [activeId, edges]);

  const activeNode = nodes.find((n) => n.id === activeId) ?? null;

  return (
    <motion.div
      key="skills-chamber"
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
            <div className="hud-label mb-1">[02] NEURAL & SKILL CONSTELLATION</div>
            <h2
              className="font-display text-alabaster font-bold"
              style={{ fontSize: 'clamp(1.3rem, 3.2vw, 2rem)', letterSpacing: '-0.03em' }}
            >
              Capabilities Graph
            </h2>
          </div>

          {/* Spoken Languages Compact Pills */}
          <div className="hidden md:flex items-center gap-1.5 glass-panel clip-chamfer-sm px-3.5 py-2">
            <span className="font-mono text-[10px] text-tungsten mr-1">SPOKEN:</span>
            {languagesSpoken.map((lang) => (
              <span key={lang} className="font-mono text-[10px] text-alabaster/85 px-1.5 py-0.5 rounded bg-white/[0.04]">
                {lang}
              </span>
            ))}
          </div>
        </div>

        {/* Desktop Interactive SVG + Node Constellation */}
        <div className="hidden md:flex flex-1 min-h-0 flex-col gap-3 pb-6">
          {/* Category Band Labels */}
          <div className="grid grid-cols-4 px-6 shrink-0">
            {(['coursework', 'language', 'framework', 'tool'] as NodeKind[]).map((kind) => (
              <div key={kind} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: KIND_META[kind].color }} />
                <span className="font-mono text-[10px] tracking-widest" style={{ color: KIND_META[kind].color }}>
                  {KIND_META[kind].label}
                </span>
              </div>
            ))}
          </div>

          <div className="relative flex-1 min-h-0 glass-panel clip-prism-2 overflow-hidden">
            {/* Curved Dependency Lines SVG */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 1000 560"
              preserveAspectRatio="none"
              fill="none"
            >
              {edges.map((edge) => {
                const isHighlighted =
                  activeId !== null && (edge.from.id === activeId || edge.to.id === activeId);
                const dimmed = activeId !== null && !isHighlighted;
                const midX = (edge.from.x + edge.to.x) / 2;
                const pathD = `M ${edge.from.x} ${edge.from.y} C ${midX} ${edge.from.y}, ${midX} ${edge.to.y}, ${edge.to.x} ${edge.to.y}`;
                const strokeColor =
                  edge.from.kind === 'framework' || edge.to.kind === 'framework'
                    ? '#D4FF33'
                    : '#FF5A26';

                return (
                  <path
                    key={edge.id}
                    d={pathD}
                    stroke={isHighlighted ? strokeColor : 'rgba(255,255,255,0.12)'}
                    strokeWidth={isHighlighted ? 1.8 : 0.7}
                    strokeOpacity={dimmed ? 0.08 : isHighlighted ? 0.85 : 0.3}
                    className={isHighlighted ? 'svg-flow' : undefined}
                    style={{ transition: 'stroke-opacity 0.2s ease, stroke-width 0.2s ease' }}
                  />
                );
              })}
            </svg>

            {/* Interactive Constellation Nodes */}
            {nodes.map((node) => {
              const isSelected = node.id === activeId;
              const isRelated = connectedSet ? connectedSet.has(node.id) : true;
              const dimmed = connectedSet !== null && !isRelated;

              return (
                <button
                  type="button"
                  key={node.id}
                  onMouseEnter={() => setHoveredId(node.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => setSelectedId((prev) => (prev === node.id ? null : node.id))}
                  className="absolute -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 clip-chamfer-sm font-mono text-[11px] transition-all duration-200 cursor-pointer flex items-center gap-1.5 whitespace-nowrap"
                  style={{
                    left: `${(node.x / 1000) * 100}%`,
                    top: `${(node.y / 560) * 100}%`,
                    opacity: dimmed ? 0.22 : 1,
                    transform: `translate(-50%, -50%) scale(${isSelected ? 1.09 : 1})`,
                    background: isSelected
                      ? `${node.accent}24`
                      : isRelated && activeId
                      ? 'rgba(255,255,255,0.08)'
                      : 'rgba(9,10,13,0.78)',
                    border: `1px solid ${
                      isSelected
                        ? node.accent
                        : isRelated && activeId
                        ? `${node.accent}66`
                        : 'rgba(255,255,255,0.14)'
                    }`,
                    color: isSelected ? '#F3F3F0' : isRelated ? '#F3F3F0' : '#8E929B',
                    boxShadow: isSelected ? `0 0 20px ${node.accent}35` : undefined,
                    zIndex: isSelected ? 20 : isRelated ? 10 : 1,
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ background: node.accent }}
                  />
                  <span>{node.shortLabel ?? node.label}</span>
                </button>
              );
            })}
          </div>

          {/* Active Node Dependency Readout */}
          <div className="glass-panel clip-chamfer-sm px-4 py-2.5 flex items-center justify-between gap-4 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <span className="font-mono text-[10px] text-amber shrink-0">
                {activeNode ? KIND_META[activeNode.kind].label : 'CONSTELLATION'}
              </span>
              <span className="font-display text-sm font-semibold text-alabaster truncate">
                {activeNode ? activeNode.label : 'Hover or click any node to trace dependencies'}
              </span>
            </div>
            {activeNode && connectedSet && (
              <div className="flex items-center gap-1.5 overflow-hidden">
                <span className="font-mono text-[10px] text-tungsten shrink-0">
                  {connectedSet.size - 1} LINKS:
                </span>
                <div className="flex gap-1.5 truncate">
                  {Array.from(connectedSet)
                    .filter((id) => id !== activeNode.id)
                    .slice(0, 5)
                    .map((dep) => (
                      <span
                        key={dep}
                        className="px-2 py-0.5 rounded font-mono text-[10px] bg-white/[0.05] text-chartreuse"
                      >
                        {SHORT_LABELS[dep] ?? dep}
                      </span>
                    ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mobile / Compact Interactive Node Cluster Fallback */}
        <div className="flex-1 min-h-0 md:hidden pb-20 inner-scroll">
          <div className="flex flex-col gap-3">
            {(['language', 'framework', 'tool', 'coursework'] as NodeKind[]).map((kind) => {
              const kindNodes = nodes.filter((n) => n.kind === kind);
              return (
                <div key={kind} className="glass-panel clip-chamfer-sm p-4">
                  <div className="font-mono text-[10px] mb-2.5" style={{ color: KIND_META[kind].color }}>
                    {KIND_META[kind].label}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {kindNodes.map((n) => {
                      const isRelated = connectedSet ? connectedSet.has(n.id) : true;
                      const isSel = n.id === activeId;
                      return (
                        <button
                          type="button"
                          key={n.id}
                          onClick={() => setSelectedId((prev) => (prev === n.id ? null : n.id))}
                          className="px-2.5 py-1 clip-chamfer-sm font-mono text-[11px] transition-opacity"
                          style={{
                            opacity: connectedSet && !isRelated ? 0.3 : 1,
                            background: isSel ? `${n.accent}25` : 'rgba(255,255,255,0.04)',
                            border: `1px solid ${isSel ? n.accent : 'rgba(255,255,255,0.1)'}`,
                            color: '#F3F3F0',
                          }}
                        >
                          {n.shortLabel ?? n.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            <div className="glass-panel clip-chamfer-sm p-4">
              <div className="font-mono text-[10px] text-chartreuse mb-2">SPOKEN LANGUAGES</div>
              <div className="flex flex-wrap gap-1.5">
                {languagesSpoken.map((lang) => (
                  <span
                    key={lang}
                    className="px-2.5 py-1 rounded bg-white/[0.04] font-mono text-[11px] text-alabaster"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

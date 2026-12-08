import { KeyboardEvent, useEffect, useId, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import type { Diagram, DiagramEdge, DiagramLayout, DiagramNode } from '@/data/diagrams';

/** Container width (px) at or above which the wide layout is used */
const WIDE_MIN = 760;

const ACCENT = 'hsl(var(--color-accent))';

const edgePath = (edge: DiagramEdge, a: DiagramNode, b: DiagramNode, wide: boolean) => {
  if (edge.loop) {
    if (wide) {
      // Top-center of `from`, arc over the top, top-center of `to`
      const x1 = a.x + a.w / 2;
      const x2 = b.x + b.w / 2;
      const ly = edge.loopAt ?? 10;
      return `M ${x1} ${a.y} C ${x1} ${ly}, ${x2} ${ly}, ${x2} ${b.y}`;
    }
    // Right-center of `from`, arc out to the right, right-center of `to`
    const y1 = a.y + a.h / 2;
    const y2 = b.y + b.h / 2;
    const lx = edge.loopAt ?? a.x + a.w + 60;
    return `M ${a.x + a.w} ${y1} C ${lx} ${y1}, ${lx} ${y2}, ${b.x + b.w} ${y2}`;
  }
  if (wide) {
    const x1 = a.x + a.w;
    const y1 = a.y + a.h / 2;
    const x2 = b.x;
    const y2 = b.y + b.h / 2;
    const c = (x2 - x1) / 2;
    return `M ${x1} ${y1} C ${x1 + c} ${y1}, ${x2 - c} ${y2}, ${x2} ${y2}`;
  }
  const x1 = a.x + a.w / 2;
  const y1 = a.y + a.h;
  const x2 = b.x + b.w / 2;
  const y2 = b.y;
  const c = (y2 - y1) / 2;
  return `M ${x1} ${y1} C ${x1} ${y1 + c}, ${x2} ${y2 - c}, ${x2} ${y2}`;
};

/** Point roughly in the middle of a loop edge, for its label */
const loopLabelPos = (edge: DiagramEdge, a: DiagramNode, b: DiagramNode, wide: boolean) => {
  if (wide) {
    const ly = edge.loopAt ?? 10;
    return { x: (a.x + a.w / 2 + b.x + b.w / 2) / 2, y: (a.y + 3 * ly) / 4 - 4, anchor: 'middle' as const };
  }
  const lx = edge.loopAt ?? a.x + a.w + 60;
  return { x: (a.x + a.w + 3 * lx) / 4 - 6, y: (a.y + a.h / 2 + b.y + b.h / 2) / 2, anchor: 'end' as const };
};

const useContainerWidth = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(el);
    setWidth(el.getBoundingClientRect().width);
    return () => ro.disconnect();
  }, []);
  return { ref, width };
};

const PipelineDiagram = ({ diagram }: { diagram: Diagram }) => {
  const uid = useId().replace(/:/g, '');
  const { ref: containerRef, width } = useContainerWidth();
  const wide = width === 0 || width >= WIDE_MIN;
  const layout: DiagramLayout = wide ? diagram.wide : diagram.tall;

  const svgRef = useRef<SVGSVGElement>(null);
  const inView = useInView(svgRef, { once: true, margin: '-80px' });
  const reduceMotion = useReducedMotion();

  const [selected, setSelected] = useState<string | null>(null);

  const nodeById = useMemo(() => Object.fromEntries(layout.nodes.map((n) => [n.id, n])), [layout]);
  const detailKey = (n: DiagramNode) => n.detail ?? n.id;
  const detail = selected ? diagram.details[selected] : null;

  const select = (key: string) => setSelected((cur) => (cur === key ? null : key));
  const onKey = (e: KeyboardEvent, key: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      select(key);
    }
  };

  const bands = layout.nodes.filter((n) => n.band);
  const nodes = layout.nodes.filter((n) => !n.band);
  const isActive = (n: DiagramNode) => selected !== null && detailKey(n) === selected;
  const edgeActive = (e: DiagramEdge) =>
    selected !== null && [nodeById[e.from], nodeById[e.to]].some((n) => n && detailKey(n) === selected);

  const animate = inView && !reduceMotion;

  return (
    <figure className="rounded-xl border border-white/[0.06] bg-surface/50 p-4 md:p-6">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
        <span className="font-mono text-[11px] text-clay tracking-[1.5px] uppercase">{diagram.label}</span>
      </figcaption>

      <div ref={containerRef} className={wide ? '' : 'max-w-[400px] mx-auto'}>
        <svg
          ref={svgRef}
          viewBox={`-6 -6 ${layout.width + 12} ${layout.height + 12}`}
          className="w-full h-auto overflow-visible select-none"
          role="group"
          aria-label={`${diagram.label} diagram. Select a stage for details.`}
        >
          <defs>
            <marker id={`${uid}-arrow`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 9 5 L 0 9" fill="none" stroke="hsl(var(--color-text-muted))" strokeWidth="1.5" />
            </marker>
            <marker id={`${uid}-arrow-on`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 9 5 L 0 9" fill="none" stroke={ACCENT} strokeWidth="1.5" />
            </marker>
            <radialGradient id={`${uid}-glow`}>
              <stop offset="0%" stopColor={ACCENT} stopOpacity="0.9" />
              <stop offset="100%" stopColor={ACCENT} stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Group bands (drawn first, behind everything) */}
          {bands.map((band) => {
            const key = detailKey(band);
            const active = isActive(band);
            return (
              <motion.g
                key={band.id}
                role="button"
                tabIndex={0}
                aria-pressed={active}
                aria-label={`${band.label}. Show details.`}
                className="diagram-node cursor-pointer outline-none"
                onClick={() => select(key)}
                onKeyDown={(e) => onKey(e, key)}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.6 }}
              >
                <rect
                  className="node-frame"
                  x={band.x}
                  y={band.y}
                  width={band.w}
                  height={band.h}
                  rx={14}
                  fill={active ? 'hsl(var(--color-accent) / 0.05)' : 'rgba(255,255,255,0.012)'}
                  stroke={active ? ACCENT : 'rgba(255,255,255,0.14)'}
                  strokeDasharray="5 5"
                />
                <text
                  x={band.x + 14}
                  y={wide ? band.y + band.h - 12 : band.y + 18}
                  fill={ACCENT}
                  fillOpacity={0.85}
                  style={{ fontFamily: 'var(--font-mono)', fontSize: wide ? 10.5 : 12, letterSpacing: 0.6 }}
                >
                  {band.label}
                </text>
              </motion.g>
            );
          })}

          {/* Edges */}
          {layout.edges.map((edge, i) => {
            const a = nodeById[edge.from];
            const b = nodeById[edge.to];
            if (!a || !b) return null;
            const d = edgePath(edge, a, b, wide);
            const on = edgeActive(edge);
            const label = edge.label ? loopLabelPos(edge, a, b, wide) : null;
            return (
              <g key={`${edge.from}-${edge.to}`}>
                <motion.path
                  id={`${uid}-e${i}`}
                  d={d}
                  fill="none"
                  stroke={on ? ACCENT : 'rgba(255,255,255,0.18)'}
                  strokeWidth={on ? 1.6 : 1.2}
                  strokeDasharray={edge.loop ? '4 5' : undefined}
                  markerEnd={`url(#${uid}-arrow${on ? '-on' : ''})`}
                  initial={{ pathLength: reduceMotion ? 1 : 0, opacity: reduceMotion ? 1 : 0 }}
                  animate={inView ? { pathLength: 1, opacity: 1 } : {}}
                  transition={{ duration: 0.7, delay: 0.25 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                />
                {label && (
                  <motion.text
                    x={label.x}
                    y={label.y}
                    textAnchor={label.anchor}
                    fill="hsl(var(--color-text-muted))"
                    style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5 }}
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ delay: 1 }}
                  >
                    {edge.label}
                  </motion.text>
                )}
              </g>
            );
          })}

          {/* Data packets flowing along each edge */}
          {animate &&
            layout.edges.map((edge, i) => {
              const dur = edge.loop ? 4.5 : 2.4;
              const begin = `${1.2 + ((i * 0.37) % 2.4)}s`;
              return (
                <g key={`p-${edge.from}-${edge.to}`} opacity={0}>
                  <circle r={6} fill={`url(#${uid}-glow)`} opacity={0.5} />
                  <circle r={2.4} fill={ACCENT} />
                  <animateMotion dur={`${dur}s`} begin={begin} repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines="0.4 0 0.2 1">
                    <mpath href={`#${uid}-e${i}`} />
                  </animateMotion>
                  <animate
                    attributeName="opacity"
                    values="0;1;1;0"
                    keyTimes="0;0.12;0.85;1"
                    dur={`${dur}s`}
                    begin={begin}
                    repeatCount="indefinite"
                  />
                </g>
              );
            })}

          {/* Nodes */}
          {nodes.map((node, i) => {
            const key = detailKey(node);
            const active = isActive(node);
            const labelSize = wide ? (node.small ? 12.5 : 14) : 15.5;
            const subSize = wide ? 11 : 12.5;
            const lineH = wide ? 16 : 18;
            const contentH = labelSize + (node.sub?.length ?? 0) * lineH;
            const top = node.y + (node.h - contentH) / 2 + labelSize - 2;
            return (
              <motion.g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-pressed={active}
                aria-label={`${node.label}${node.sub ? `: ${node.sub.join(' ')}` : ''}. Show details.`}
                className="diagram-node cursor-pointer outline-none"
                onClick={() => select(key)}
                onKeyDown={(e) => onKey(e, key)}
                initial={{ opacity: reduceMotion ? 1 : 0, y: reduceMotion ? 0 : 6 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              >
                <rect
                  className="node-frame"
                  x={node.x}
                  y={node.y}
                  width={node.w}
                  height={node.h}
                  rx={node.small ? node.h / 2 : 10}
                  fill={active ? 'hsl(var(--color-accent) / 0.12)' : 'hsl(var(--color-bg))'}
                  stroke={active || node.accent ? ACCENT : 'rgba(255,255,255,0.14)'}
                  strokeOpacity={active ? 1 : node.accent ? 0.55 : 1}
                  strokeWidth={active ? 1.6 : 1}
                />
                <text
                  x={node.small ? node.x + node.w / 2 : node.x + 12}
                  y={top}
                  textAnchor={node.small ? 'middle' : 'start'}
                  fill={node.accent || active ? ACCENT : 'hsl(var(--color-text))'}
                  style={{ fontFamily: 'var(--font-heading)', fontSize: labelSize, fontWeight: 600 }}
                >
                  {node.label}
                </text>
                {node.sub?.map((line, j) => (
                  <text
                    key={line}
                    x={node.x + 12}
                    y={top + lineH + 1 + j * lineH}
                    fill="hsl(var(--color-text-muted))"
                    style={{ fontFamily: 'var(--font-mono)', fontSize: subSize }}
                  >
                    {line}
                  </text>
                ))}
              </motion.g>
            );
          })}
        </svg>
      </div>

      {/* Details panel */}
      <div aria-live="polite" className="mt-5 pt-5 border-t border-white/[0.06] min-h-[88px]">
        <AnimatePresence mode="wait">
          {detail ? (
            <motion.div
              key={selected}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
            >
              <div className="flex items-baseline justify-between gap-4 mb-3">
                <h4 className="font-heading text-[16px] font-semibold text-clay">{detail.title}</h4>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="font-mono text-[11px] text-[hsl(var(--color-text-muted))] hover:text-clay transition-colors shrink-0"
                >
                  Close ×
                </button>
              </div>
              <ul className="space-y-2">
                {detail.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[14px] text-[hsl(var(--color-text-secondary))] leading-relaxed">
                    <span aria-hidden="true" className="text-clay/70 shrink-0">·</span>
                    {p}
                  </li>
                ))}
              </ul>
            </motion.div>
          ) : (
            <motion.p
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="font-mono text-[12px] text-[hsl(var(--color-text-muted))]"
            >
              {wide ? 'Click' : 'Tap'} any stage in the diagram to see how it works.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </figure>
  );
};

export default PipelineDiagram;

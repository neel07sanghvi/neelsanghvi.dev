import type { KeyboardEvent } from 'react';

export interface FlowNode {
  id: string;
  label: string;
  sub?: string;
  x: number;
  y: number;
  w: number;
  h: number;
  /** Highlighted by default (start/end of a flow) */
  accent?: boolean;
}

export interface FlowLayout {
  width: number;
  height: number;
  nodes: FlowNode[];
  /** [from, to, direction]; direction defaults to left-to-right */
  edges: [string, string, 'down'?][];
}

interface FlowDiagramProps {
  layout: FlowLayout;
  /** Text alternative for the whole diagram */
  label: string;
  className?: string;
  /** Ids of the nodes being highlighted; replaces the default accents when set */
  active?: string[];
  /** Ids of nodes the flow has already reached; edges into them are lit */
  reached?: string[];
  /** Makes every node a button */
  onSelect?: (id: string) => void;
}

const edgePath = (a: FlowNode, b: FlowNode, down: boolean) => {
  if (down) {
    const [x1, y1, x2, y2] = [a.x + a.w / 2, a.y + a.h, b.x + b.w / 2, b.y];
    const c = (y2 - y1) / 2;
    return `M ${x1} ${y1} C ${x1} ${y1 + c}, ${x2} ${y2 - c}, ${x2} ${y2}`;
  }
  const [x1, y1, x2, y2] = [a.x + a.w, a.y + a.h / 2, b.x, b.y + b.h / 2];
  const c = (x2 - x1) / 2;
  return `M ${x1} ${y1} C ${x1 + c} ${y1}, ${x2 - c} ${y2}, ${x2} ${y2}`;
};

/** Small, readable pipeline sketch. The full interactive version is PipelineDiagram. */
const FlowDiagram = ({ layout, label, className = '', active, reached, onSelect }: FlowDiagramProps) => {
  const byId = Object.fromEntries(layout.nodes.map((n) => [n.id, n]));

  return (
    <svg
      viewBox={`-2 -2 ${layout.width + 4} ${layout.height + 4}`}
      className={`w-full h-auto select-none ${className}`}
      role={onSelect ? 'group' : 'img'}
      aria-label={label}
    >
      {layout.edges.map(([from, to, dir]) => (
        <path
          key={`${from}-${to}`}
          d={edgePath(byId[from], byId[to], dir === 'down')}
          fill="none"
          strokeWidth={1.5}
          stroke={reached?.includes(to) ? 'hsl(var(--color-accent))' : 'rgba(255,255,255,0.22)'}
          className="transition-[stroke] duration-500"
        />
      ))}
      {layout.nodes.map((node) => {
        const on = active ? active.includes(node.id) : !!node.accent;
        const cx = node.x + node.w / 2;
        const cy = node.y + node.h / 2;
        const interactive = onSelect && {
          role: 'button',
          tabIndex: 0,
          'aria-label': `Show the ${node.label} step`,
          'aria-pressed': on,
          onClick: () => onSelect(node.id),
          onKeyDown: (e: KeyboardEvent) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelect(node.id);
            }
          },
        };
        return (
          <g key={node.id} className={onSelect ? 'diagram-node cursor-pointer outline-none' : undefined} {...interactive}>
            <rect
              className="node-frame"
              x={node.x}
              y={node.y}
              width={node.w}
              height={node.h}
              rx={9}
              fill={on ? 'hsl(18 45% 13%)' : 'hsl(var(--color-bg))'}
              stroke={on ? 'hsl(var(--color-accent))' : 'rgba(255,255,255,0.2)'}
            />
            <text
              x={cx}
              y={node.sub ? cy - 3 : cy + 5}
              textAnchor="middle"
              fill={on ? 'hsl(18 70% 66%)' : 'hsl(var(--color-text))'}
              style={{ fontFamily: 'var(--font-heading)', fontSize: 15.5, fontWeight: 600 }}
            >
              {node.label}
            </text>
            {node.sub && (
              <text
                x={cx}
                y={cy + 15}
                textAnchor="middle"
                fill="hsl(28 8% 70%)"
                style={{ fontFamily: 'var(--font-body)', fontSize: 13 }}
              >
                {node.sub}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
};

export default FlowDiagram;

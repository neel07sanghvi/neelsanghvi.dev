import { motion } from 'framer-motion';

const PipelineGraphic = () => {
  const nodes = [
    { label: 'Ingest', x: 20, y: 15 },
    { label: 'Chunk', x: 60, y: 8 },
    { label: 'Embed', x: 85, y: 22 },
    { label: 'Retrieve', x: 45, y: 40 },
    { label: 'Rank', x: 78, y: 50 },
    { label: 'Agent', x: 30, y: 60 },
    { label: 'Eval', x: 65, y: 72 },
    { label: 'Deploy', x: 88, y: 80 },
  ];

  const connections = [
    [0, 1], [1, 2], [1, 3], [2, 4], [3, 4], [3, 5], [4, 6], [5, 6], [6, 7],
  ];

  return (
    <div className="relative w-full h-full min-h-[320px]">
      <svg
        aria-hidden="true"
        viewBox="0 0 100 90"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Connection lines */}
        {connections.map(([from, to], i) => (
          <motion.line
            key={`line-${i}`}
            x1={nodes[from].x}
            y1={nodes[from].y}
            x2={nodes[to].x}
            y2={nodes[to].y}
            stroke="hsl(var(--color-border-hover))"
            strokeWidth="0.3"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 + i * 0.08 }}
          />
        ))}

        {/* Nodes */}
        {nodes.map((node, i) => (
          <motion.g
            key={node.label}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.85 + i * 0.08 }}
          >
            {/* Dot */}
            <circle
              cx={node.x}
              cy={node.y}
              r="1.2"
              fill={i === 0 || i === nodes.length - 1
                ? 'hsl(var(--color-accent))'
                : 'hsl(var(--color-taupe) / 0.4)'}
            />
            {/* Outer ring for first and last */}
            {(i === 0 || i === nodes.length - 1) && (
              <motion.circle
                cx={node.x}
                cy={node.y}
                r="2.5"
                stroke="hsl(var(--color-accent) / 0.3)"
                strokeWidth="0.3"
                fill="none"
                animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.2, 0.5] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
              />
            )}
            {/* Label */}
            <text
              x={node.x}
              y={node.y - 3}
              textAnchor="middle"
              fill="hsl(var(--color-text-muted))"
              fontSize="2.8"
              fontFamily="var(--font-mono)"
            >
              {node.label}
            </text>
          </motion.g>
        ))}
      </svg>
    </div>
  );
};

// Headline results from current work — shown above the fold
const proofPoints = [
  { value: '3M+', label: 'docs indexed' },
  { value: '138', label: 'gov. tax sources' },
  { value: '<800ms', label: 'p50 retrieval' },
  { value: '98%', label: 'cited accuracy' },
];

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pb-16 md:pb-0">
      <div className="max-w-6xl mx-auto px-6 md:px-10 w-full pt-24">
        <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-8 items-center">
          {/* Left — text content */}
          <div>
            {/* Status line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="flex items-center gap-2 font-mono text-[11px] text-[hsl(var(--color-text-secondary))] tracking-[2px] uppercase mb-8"
            >
              <span className="w-[6px] h-[6px] rounded-full bg-online inline-block" />
              Currently at Instead
            </motion.div>

            {/* Name */}
            <h1 className="text-[clamp(3rem,8vw,6rem)] font-heading font-bold text-[hsl(var(--color-text))] leading-[0.95] tracking-tight mb-6">
              <span className="block overflow-hidden mb-1">
                <motion.span
                  className="block"
                  initial={{ y: 100 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  Neel
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: 100 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.7, delay: 0.17, ease: [0.16, 1, 0.3, 1] }}
                >
                  Sanghvi
                </motion.span>
              </span>
            </h1>

            {/* Title — serif/sans mix */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-xl md:text-2xl mb-6"
            >
              <span className="font-serif italic text-clay">AI Systems</span>
              <span className="font-heading font-medium text-[hsl(var(--color-text))]">{' '}Engineer</span>
            </motion.div>

            {/* Accent line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="accent-line origin-left mb-6"
            />

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-[15px] text-[hsl(var(--color-text-secondary))] leading-relaxed max-w-lg mb-8"
            >
              I build the production infrastructure behind intelligent systems — LLM
              eval platforms, retrieval pipelines, multi-agent orchestration.
            </motion.p>

            {/* Proof points */}
            <motion.dl
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-4 max-w-lg mb-10 pt-6 border-t border-white/[0.06]"
            >
              {proofPoints.map((point) => (
                <div key={point.label} className="flex flex-col-reverse">
                  <dt className="font-mono text-[11px] text-[hsl(var(--color-text-muted))] tracking-wide mt-1">
                    {point.label}
                  </dt>
                  <dd className="text-xl md:text-2xl font-heading font-bold text-[hsl(var(--color-text))] tracking-tight">
                    {point.value}
                  </dd>
                </div>
              ))}
            </motion.dl>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="flex gap-3"
            >
              <a
                href="#experience"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/[0.1] text-[hsl(var(--color-text))] text-[13px] font-medium hover:border-white/[0.2] hover:bg-white/[0.03] transition-all duration-300"
              >
                View work
                <span className="text-[11px]">↓</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-clay text-[hsl(var(--color-bg))] text-[13px] font-medium hover:bg-clay-hover transition-all duration-300"
              >
                Get in touch
              </a>
            </motion.div>
          </div>

          {/* Right — abstract pipeline graphic */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="hidden md:block"
          >
            <PipelineGraphic />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="hidden md:block absolute bottom-10 left-10"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="font-mono text-[10px] text-[hsl(var(--color-text-muted))] tracking-[2px] uppercase flex items-center gap-2"
          >
            Scroll
            <span className="inline-block w-px h-4 bg-gradient-to-b from-[hsl(var(--color-text-secondary))]/30 to-transparent" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

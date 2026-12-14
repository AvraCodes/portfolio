// The job queue has no screenshot, so its plate is its architecture, drawn in the page's own line.
export function QueueDiagram({ className = "", uid = "qd" }: { className?: string; uid?: string }) {
  const lanes = [
    { y: 150, label: "High priority", jobs: 4 },
    { y: 220, label: "Normal", jobs: 6 },
    { y: 290, label: "Low", jobs: 3 },
  ];
  return (
    <svg
      className={`diagram ${className}`}
      viewBox="0 0 960 600"
      role="img"
      aria-labelledby={`${uid}-title ${uid}-desc`}
    >
      <title id={`${uid}-title`}>Job queue architecture</title>
      <desc id={`${uid}-desc`}>
        A FastAPI service puts jobs into three Redis priority lanes. Async Python workers take jobs by priority,
        record their history in PostgreSQL and push progress over WebSockets to a live React dashboard. Failed jobs go to
        a dead-letter queue and are retried.
      </desc>
      <defs>
        <marker id={`${uid}-arrow`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10" fill="none" stroke="currentColor" strokeWidth="1.2" />
        </marker>
      </defs>
      <g fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke">
        {/* Dashboard */}
        <rect x="330" y="20" width="300" height="64" />
        <path d="M720 170 C 720 60, 680 52, 632 52" strokeDasharray="4 5" markerEnd={`url(#${uid}-arrow)`} />
        {/* API */}
        <rect x="30" y="185" width="160" height="90" />
        <path d="M190 230 L 262 230" markerEnd={`url(#${uid}-arrow)`} />
        {/* Lanes */}
        {lanes.map((l) => (
          <g key={l.y}>
            <rect x="270" y={l.y} width="330" height="44" />
            {Array.from({ length: l.jobs }, (_, j) => (
              <rect key={j} x={572 - j * 34} y={l.y + 12} width="20" height="20" className="diagram__job" />
            ))}
          </g>
        ))}
        <path d="M600 200 L 662 200" markerEnd={`url(#${uid}-arrow)`} />
        <path d="M600 240 L 662 240" markerEnd={`url(#${uid}-arrow)`} />
        {/* Workers */}
        {[140, 215, 290].map((y) => (
          <rect key={y} x="670" y={y} width="160" height="56" />
        ))}
        {/* Postgres */}
        <path d="M750 346 L 750 428" markerEnd={`url(#${uid}-arrow)`} />
        <ellipse cx="750" cy="446" rx="90" ry="14" />
        <path d="M660 446 L 660 516 A 90 14 0 0 0 840 516 L 840 446" />
        {/* Dead letters */}
        <g className="diagram__dead">
          <path d="M700 346 C 690 420, 620 450, 602 450" markerEnd={`url(#${uid}-arrow)`} />
          <rect x="270" y="428" width="330" height="44" />
          <path d="M270 450 C 222 450, 222 330, 262 312" markerEnd={`url(#${uid}-arrow)`} strokeDasharray="4 5" />
        </g>
      </g>
      <g className="diagram__type">
        <text x="480" y="58" textAnchor="middle" className="diagram__big">Live dashboard</text>
        <text x="738" y="104" textAnchor="middle">WebSocket push</text>
        <text x="110" y="226" textAnchor="middle" className="diagram__big">FastAPI</text>
        <text x="110" y="252" textAnchor="middle">enqueue</text>
        {lanes.map((l) => (
          <text key={l.y} x="284" y={l.y + 28}>
            {l.label}
          </text>
        ))}
        <text x="270" y="132">Redis</text>
        {[140, 215, 290].map((y, i) => (
          <text key={y} x="750" y={y + 34} textAnchor="middle">
            Async worker {i + 1}
          </text>
        ))}
        <text x="750" y="492" textAnchor="middle" className="diagram__big">PostgreSQL</text>
        <text x="750" y="560" textAnchor="middle">job history</text>
        <text x="284" y="456" className="diagram__dead">Dead letters</text>
        <text x="150" y="396" textAnchor="middle" className="diagram__dead">retry</text>
      </g>
    </svg>
  );
}

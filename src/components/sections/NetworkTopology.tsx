interface TopologyNode {
  x: number;
  y: number;
  r: number;
  hub?: boolean;
}

const NODES: readonly TopologyNode[] = [
  { x: 320, y: 320, r: 9, hub: true },
  { x: 320, y: 104, r: 5 },
  { x: 512, y: 196, r: 6 },
  { x: 540, y: 400, r: 5 },
  { x: 420, y: 524, r: 6 },
  { x: 196, y: 500, r: 5 },
  { x: 106, y: 332, r: 6 },
  { x: 172, y: 152, r: 5 },
  { x: 440, y: 96, r: 4 },
  { x: 596, y: 292, r: 3 },
  { x: 76, y: 164, r: 3 },
  { x: 244, y: 602, r: 3 },
  { x: 600, y: 544, r: 3 },
  { x: 56, y: 528, r: 3 },
];

const LINKS: readonly (readonly [number, number])[] = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [0, 5],
  [0, 6],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 7],
  [7, 1],
  [1, 7],
  [2, 8],
  [1, 8],
  [2, 9],
  [3, 9],
  [3, 12],
  [4, 12],
  [4, 11],
  [5, 11],
  [5, 13],
  [6, 13],
  [6, 10],
  [7, 10],
];

/**
 * Topologie réseau décorative : nœuds et liens fins, sans libellé ni interaction.
 * Le tracé est volontairement statique ; la parallaxe est gérée par le parent.
 */
export function NetworkTopology({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 640"
      aria-hidden="true"
      focusable="false"
      className={className}
      fill="none"
    >
      <g stroke="currentColor" strokeWidth="1">
        {LINKS.map(([from, to], index) => {
          const start = NODES[from];
          const end = NODES[to];

          if (!start || !end) {
            return null;
          }

          return (
            <line
              key={`${String(from)}-${String(to)}`}
              x1={start.x}
              y1={start.y}
              x2={end.x}
              y2={end.y}
              strokeOpacity={0.5 - (index % 3) * 0.12}
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
      </g>

      {NODES.map((node) => (
        <g key={`${String(node.x)}-${String(node.y)}`}>
          {node.hub ? (
            <circle cx={node.x} cy={node.y} r={node.r + 18} fill="currentColor" opacity="0.1" />
          ) : null}
          <circle
            cx={node.x}
            cy={node.y}
            r={node.r}
            fill="var(--color-bg)"
            stroke="currentColor"
            strokeOpacity={node.hub ? 0.9 : 0.7}
            strokeWidth={node.hub ? 1.5 : 1}
            vectorEffect="non-scaling-stroke"
          />
          {node.hub ? <circle cx={node.x} cy={node.y} r={3} fill="currentColor" /> : null}
        </g>
      ))}
    </svg>
  );
}

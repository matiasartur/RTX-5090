const GPC_COLUMNS = 4;
const GPC_ROWS = 3;
const SM_COLUMNS = 4;
const SM_ROWS = 2;
const MEMORY_CONTROLLERS_PER_SIDE = 4;

const DIE = { x: 80, y: 80, size: 240 };
const GPC_GAP = 8;
const GPC_WIDTH = (DIE.size - 24 - GPC_GAP * (GPC_COLUMNS - 1)) / GPC_COLUMNS;
const GPC_HEIGHT = (DIE.size - 64 - GPC_GAP * (GPC_ROWS - 1)) / GPC_ROWS;

function StreamingMultiprocessors({ x, y }) {
  const cellWidth = (GPC_WIDTH - 8) / SM_COLUMNS;
  const cellHeight = (GPC_HEIGHT - 8) / SM_ROWS;
  const cells = [];

  for (let row = 0; row < SM_ROWS; row += 1) {
    for (let column = 0; column < SM_COLUMNS; column += 1) {
      cells.push(
        <rect
          key={`${row}-${column}`}
          className="chip__sm"
          x={x + 4 + column * cellWidth + 1}
          y={y + 4 + row * cellHeight + 1}
          width={cellWidth - 2}
          height={cellHeight - 2}
          rx="1.5"
        />
      );
    }
  }

  return cells;
}

function GraphicsClusters() {
  const clusters = [];
  const areaTop = DIE.y + 12;

  for (let row = 0; row < GPC_ROWS; row += 1) {
    for (let column = 0; column < GPC_COLUMNS; column += 1) {
      const isBelowCache = row > 0;
      const x = DIE.x + 12 + column * (GPC_WIDTH + GPC_GAP);
      const y = areaTop + row * (GPC_HEIGHT + GPC_GAP) + (isBelowCache ? 40 : 0);

      clusters.push(
        <g key={`${row}-${column}`} className="chip__gpc">
          <rect x={x} y={y} width={GPC_WIDTH} height={GPC_HEIGHT} rx="3" className="chip__gpc-frame" />
          <StreamingMultiprocessors x={x} y={y} />
        </g>
      );
    }
  }

  return clusters;
}

function MemoryControllers() {
  const controllers = [];
  const spacing = DIE.size / MEMORY_CONTROLLERS_PER_SIDE;

  for (let index = 0; index < MEMORY_CONTROLLERS_PER_SIDE; index += 1) {
    const offset = index * spacing + spacing / 2 - 14;
    controllers.push(
      <rect key={`top-${index}`} className="chip__memory" x={DIE.x + offset} y={DIE.y - 30} width="28" height="18" rx="2" />,
      <rect key={`bottom-${index}`} className="chip__memory" x={DIE.x + offset} y={DIE.y + DIE.size + 12} width="28" height="18" rx="2" />,
      <rect key={`left-${index}`} className="chip__memory" x={DIE.x - 30} y={DIE.y + offset} width="18" height="28" rx="2" />,
      <rect key={`right-${index}`} className="chip__memory" x={DIE.x + DIE.size + 12} y={DIE.y + offset} width="18" height="28" rx="2" />
    );
  }

  return controllers;
}

function Traces() {
  const center = 200;
  const paths = [
    `M${center} ${DIE.y} V20 H60`,
    `M${center} ${DIE.y + DIE.size} V380 H340`,
    `M${DIE.x} ${center} H20 V340`,
    `M${DIE.x + DIE.size} ${center} H380 V60`,
  ];

  return paths.map((path) => <path key={path} d={path} className="chip__trace" />);
}

export default function ChipDiagram() {
  const cacheY = DIE.y + 12 + GPC_HEIGHT + GPC_GAP + 4;

  return (
    <svg
      className="chip"
      viewBox="0 0 400 400"
      role="img"
      aria-label="Diagrama ilustrativo da GPU Blackwell com 16 controladores de memória de 32 bits"
    >
      <Traces />
      <rect x="40" y="40" width="320" height="320" rx="18" className="chip__package" />
      <MemoryControllers />
      <rect x={DIE.x} y={DIE.y} width={DIE.size} height={DIE.size} rx="8" className="chip__die" />
      <GraphicsClusters />
      <rect x={DIE.x + 12} y={cacheY} width={DIE.size - 24} height="28" rx="3" className="chip__cache" />
      <text x="200" y={cacheY + 18} className="chip__label" textAnchor="middle">
        BLACKWELL
      </text>
    </svg>
  );
}

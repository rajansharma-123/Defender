export default function TrafficChart({ data, theme, height = 220, showGrid = false }) {
  const width = 800;
  const h = height;
  const padding = 28;
  const innerW = width - padding * 2;
  const innerH = h - padding * 2;
  const values = data.map((d) => d.v);
  const maxV = Math.max(120, ...values);
  const minV = Math.min(0, ...values);
  const rangeV = Math.max(1, maxV - minV);
  const stepX = innerW / Math.max(1, data.length - 1);
  const points = data.map((d, i) => {
    const x = padding + i * stepX;
    const y = padding + innerH - ((d.v - minV) / rangeV) * innerH;
    return `${x},${y}`;
  });
  const pathD = `M ${points.join(" L ")}`;
  const areaD = `M ${padding},${h - padding} L ${points.join(" L ")} L ${width - padding},${h - padding} Z`;

  const gridY = Array.from({ length: 4 }, (_, i) => {
    const y = padding + (i / 3) * innerH;
    const label = Math.round(maxV - (i / 3) * rangeV);
    return { y, label };
  });

  return (
    <div style={{ width: "100%" }}>
      <svg
        viewBox={`0 0 ${width} ${h}`}
        width="100%"
        height={h}
        preserveAspectRatio="none"
        style={{ display: "block", borderRadius: 12, background: theme.panelAlt }}
      >
        {showGrid &&
          gridY.map((g, idx) => (
            <g key={idx}>
              <line
                x1={padding}
                x2={width - padding}
                y1={g.y}
                y2={g.y}
                stroke={theme.border}
              />
              <text
                x={width - padding}
                y={g.y - 4}
                fill={theme.textDim}
                fontSize="11"
                textAnchor="end"
              >
                {g.label}
              </text>
            </g>
          ))}

        <path d={areaD} fill={`${theme.brand}12`} />
        <path d={pathD} fill="none" stroke={theme.brand} strokeWidth="2.2" />

        {points.length > 0 && (
          <circle
            cx={points[points.length - 1].split(",")[0]}
            cy={points[points.length - 1].split(",")[1]}
            r="3.8"
            fill={theme.brand}
          />
        )}

        <line
          x1={padding}
          x2={padding}
          y1={padding}
          y2={h - padding}
          stroke={theme.border}
        />
        <line
          x1={padding}
          x2={width - padding}
          y1={h - padding}
          y2={h - padding}
          stroke={theme.border}
        />
        <text x={padding} y={padding - 8} fill={theme.textDim} fontSize="11">
          Requests
        </text>
        <text
          x={width - padding}
          y={h - padding + 16}
          fill={theme.textDim}
          fontSize="11"
          textAnchor="end"
        >
          Time
        </text>
      </svg>
    </div>
  );
}

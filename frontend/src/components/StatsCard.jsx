export default function StatsCard({ label, value, color, icon, theme }) {
  const iconNode =
    icon === "traffic" ? (
      <svg width="22" height="22" viewBox="0 0 24 24" fill={color}>
        <path d="M4 4h16v2H4zM4 11h10v2H4zM4 18h7v2H4z" />
      </svg>
    ) : icon === "speed" ? (
      <svg width="22" height="22" viewBox="0 0 24 24" fill={color}>
        <path d="M12 3a9 9 0 1 0 9 9h-2a7 7 0 1 1-7-7V3z" />
        <path d="M12 8l5 5-1.4 1.4L12 11.8 8.4 14.4 7 13z" />
      </svg>
    ) : icon === "block" ? (
      <svg width="22" height="22" viewBox="0 0 24 24" fill={color}>
        <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm5 10c0-2-1-3.8-2.6-4.9L7.1 14.4A6 6 0 0 0 17 12zm-10 0c0 2 1 3.8 2.6 4.9l7.3-7.3A6 6 0 0 0 7 12z" />
      </svg>
    ) : (
      <svg width="22" height="22" viewBox="0 0 24 24" fill={color}>
        <path d="M12 2l10 18H2L12 2zm0 5l-1 6h2l-1-6zm0 8a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
      </svg>
    );

  return (
    <div
      style={{
        background: theme.panel,
        border: `1px solid ${theme.border}`,
        borderRadius: 14,
        padding: 16,
        boxShadow: theme.shadow,
        display: "flex",
        alignItems: "center",
        gap: 12,
      }}
    >
      <div
        aria-hidden
        style={{
          width: 38,
          height: 38,
          borderRadius: 12,
          background: `${color}22`,
          display: "grid",
          placeItems: "center",
        }}
      >
        {iconNode}
      </div>
      <div style={{ display: "grid" }}>
        <span style={{ color: theme.textDim, fontSize: 12 }}>{label}</span>
        <span style={{ color: theme.text, fontSize: 20, fontWeight: 800 }}>
          {value}
        </span>
      </div>
    </div>
  );
}

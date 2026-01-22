export default function LogsTable({ items = [], theme }) {
  return (
    <div style={{ display: "grid", gap: 8 }}>
      {items.length === 0 ? (
        <div style={{ color: theme.textDim, fontSize: 13 }}>No alerts</div>
      ) : (
        items.slice(0, 12).map((row, idx) => (
          <div
            key={idx}
            style={{
              display: "grid",
              gridTemplateColumns: "auto 1fr auto",
              alignItems: "center",
              gap: 10,
              padding: "10px 12px",
              background: theme.panelAlt,
              borderRadius: 10,
              border: `1px solid ${theme.border}`,
            }}
          >
            <div
              aria-hidden
              style={{
                width: 28,
                height: 28,
                borderRadius: 8,
                background: `${theme.danger}22`,
                color: theme.danger,
                display: "grid",
                placeItems: "center",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l10 18H2L12 2zm0 5l-1 6h2l-1-6zm0 8a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
              </svg>
            </div>
            <div style={{ color: theme.text, fontSize: 13 }}>{row.message}</div>
            <div style={{ color: theme.textDim, fontSize: 12 }}>{row.time}</div>
          </div>
        ))
      )}
    </div>
  );
}

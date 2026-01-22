export default function BlockedIPs({ items = [], theme }) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table
        role="table"
        style={{
          width: "100%",
          borderCollapse: "separate",
          borderSpacing: 0,
        }}
      >
        <thead>
          <tr>
            <th
              style={{
                textAlign: "left",
                padding: "10px 12px",
                color: theme.textDim,
                fontSize: 12,
                borderBottom: `1px solid ${theme.border}`,
                position: "sticky",
                top: 0,
                background: theme.panel,
              }}
            >
              IP Address
            </th>
            <th
              style={{
                textAlign: "left",
                padding: "10px 12px",
                color: theme.textDim,
                fontSize: 12,
                borderBottom: `1px solid ${theme.border}`,
                position: "sticky",
                top: 0,
                background: theme.panel,
              }}
            >
              Reason
            </th>
            <th
              style={{
                textAlign: "left",
                padding: "10px 12px",
                color: theme.textDim,
                fontSize: 12,
                borderBottom: `1px solid ${theme.border}`,
                position: "sticky",
                top: 0,
                background: theme.panel,
              }}
            >
              Time
            </th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 ? (
            <tr>
              <td colSpan={3} style={{ padding: 12, color: theme.textDim }}>
                No blocked IPs
              </td>
            </tr>
          ) : (
            items.map((row, idx) => (
              <tr key={idx}>
                <td
                  style={{
                    padding: "12px",
                    color: theme.text,
                    fontSize: 13,
                    borderBottom: `1px solid ${theme.border}`,
                  }}
                >
                  {row.ip}
                </td>
                <td
                  style={{
                    padding: "12px",
                    color: theme.text,
                    fontSize: 13,
                    borderBottom: `1px solid ${theme.border}`,
                  }}
                >
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      background:
                        row.reason === "Rate Limit"
                          ? `${theme.warn}22`
                          : `${theme.danger}22`,
                      color:
                        row.reason === "Rate Limit" ? theme.warn : theme.danger,
                      borderRadius: 999,
                      padding: "6px 10px",
                      border: `1px solid ${theme.border}`,
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2l10 18H2L12 2z" />
                    </svg>
                    {row.reason}
                  </span>
                </td>
                <td
                  style={{
                    padding: "12px",
                    color: theme.textDim,
                    fontSize: 12,
                    borderBottom: `1px solid ${theme.border}`,
                  }}
                >
                  {row.time}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

import { useEffect, useMemo, useState } from "react";
import StatsCard from "./StatsCard";
import TrafficChart from "./TrafficChart";
import BlockedIPs from "./BlockedIPs";
import LogsTable from "./LogsTable";

export default function Dashboard() {
  const [totalRequests, setTotalRequests] = useState(0);
  const [requestsPerMinute, setRequestsPerMinute] = useState(0);
  const [blockedIPs, setBlockedIPs] = useState([]);
  const [activeAttacks, setActiveAttacks] = useState(0);
  const [trafficData, setTrafficData] = useState([]);
  const [alerts, setAlerts] = useState([]);

  const theme = useMemo(
    () => ({
      bg: "#0b0f14",
      panel: "#121822",
      panelAlt: "#0f1520",
      text: "#e6edf3",
      textDim: "#a8b2bf",
      brand: "#5ac8fa",
      success: "#21d07a",
      danger: "#ff4d4f",
      warn: "#f5a623",
      border: "rgba(255,255,255,0.08)",
      badgeBg: "rgba(255,255,255,0.08)",
      shadow: "0 6px 24px rgba(0,0,0,0.35)",
    }),
    []
  );

  useEffect(() => {
    const seed = Array.from({ length: 60 }, (_, i) => ({
      t: Date.now() - (60 - i) * 1000,
      v: Math.max(60, 120 + Math.round(Math.random() * 120)),
    }));
    setTrafficData(seed);
    setRequestsPerMinute(seed[seed.length - 1].v);
    setTotalRequests(seed.reduce((acc, d) => acc + d.v, 0));
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const spike = Math.random() < 0.1;
      const nextRPM = Math.max(
        40,
        Math.round(
          requestsPerMinute +
            (spike ? Math.random() * 250 : Math.random() * 60 - 30)
        )
      );

      setRequestsPerMinute(nextRPM);
      setTotalRequests((prev) => prev + nextRPM);
      setTrafficData((prev) => {
        const next = [...prev, { t: Date.now(), v: nextRPM }];
        return next.slice(-120);
      });

      if (spike) {
        setActiveAttacks((a) => a + 1);
        const ip =
          `${Math.floor(Math.random() * 230) + 10}.` +
          `${Math.floor(Math.random() * 230) + 10}.` +
          `${Math.floor(Math.random() * 230) + 10}.` +
          `${Math.floor(Math.random() * 230) + 10}`;
        const reason = Math.random() < 0.5 ? "Rate Limit" : "Suspicious Traffic";
        setBlockedIPs((list) => [
          { ip, reason, time: new Date().toLocaleTimeString() },
          ...list,
        ].slice(0, 20));
        setAlerts((list) => [
          {
            message:
              Math.random() < 0.5
                ? `High traffic detected from IP ${ip}`
                : `IP ${ip} blocked due to DDoS behavior`,
            time: new Date().toLocaleTimeString(),
          },
          ...list,
        ].slice(0, 25));
      } else if (activeAttacks > 0 && Math.random() < 0.2) {
        setActiveAttacks((a) => Math.max(0, a - 1));
      }
    }, 1200);
    return () => clearInterval(interval);
  }, [requestsPerMinute, activeAttacks]);

  const headerStatus = activeAttacks > 0 ? "DDoS Attack Detected" : "Normal Traffic";
  const headerColor = activeAttacks > 0 ? theme.danger : theme.success;

  return (
    <div style={{ background: theme.bg, minHeight: "100vh" }}>
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "28px 24px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            marginBottom: 24,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                background: theme.panel,
                borderRadius: 10,
                padding: 10,
                boxShadow: theme.shadow,
                border: `1px solid ${theme.border}`,
              }}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill={theme.brand}>
                <path d="M12 2l7 4v5c0 5-3.5 9.74-7 11-3.5-1.26-7-6-7-11V6l7-4z" />
              </svg>
            </div>
            <div>
              <div
                style={{
                  color: theme.text,
                  fontSize: 22,
                  fontWeight: 700,
                  letterSpacing: 0.2,
                }}
              >
                DDoS Protection System for Cloud
              </div>
              <div style={{ color: theme.textDim, fontSize: 13 }}>
                Real-time monitoring and active defense
              </div>
            </div>
          </div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 12px",
              background: theme.badgeBg,
              border: `1px solid ${theme.border}`,
              borderRadius: 999,
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: headerColor,
                boxShadow: `0 0 0 4px ${headerColor}22`,
              }}
            />
            <span style={{ color: theme.text, fontSize: 13, fontWeight: 600 }}>
              {headerStatus}
            </span>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: 16,
            marginBottom: 20,
          }}
        >
          <StatsCard
            label="Total Requests"
            value={totalRequests.toLocaleString()}
            color={theme.brand}
            icon="traffic"
            theme={theme}
          />
          <StatsCard
            label="Requests per Minute"
            value={requestsPerMinute.toLocaleString()}
            color={theme.success}
            icon="speed"
            theme={theme}
          />
          <StatsCard
            label="Blocked IPs"
            value={blockedIPs.length.toString()}
            color={theme.warn}
            icon="block"
            theme={theme}
          />
          <StatsCard
            label="Active Attacks"
            value={activeAttacks.toString()}
            color={theme.danger}
            icon="alert"
            theme={theme}
          />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr)",
            gap: 16,
            marginBottom: 16,
          }}
        >
          <div
            style={{
              background: theme.panel,
              borderRadius: 14,
              border: `1px solid ${theme.border}`,
              boxShadow: theme.shadow,
              padding: 16,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 10,
              }}
            >
              <div style={{ color: theme.text, fontSize: 16, fontWeight: 700 }}>
                Traffic Analytics
              </div>
              <div style={{ color: theme.textDim, fontSize: 12 }}>Requests over time</div>
            </div>
            <TrafficChart
              data={trafficData}
              theme={theme}
              height={240}
              showGrid
            />
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: 16,
            alignItems: "start",
          }}
        >
          <div
            style={{
              background: theme.panel,
              borderRadius: 14,
              border: `1px solid ${theme.border}`,
              boxShadow: theme.shadow,
              padding: 16,
            }}
          >
            <div style={{ color: theme.text, fontSize: 16, fontWeight: 700, marginBottom: 10 }}>
              Blocked IPs
            </div>
            <BlockedIPs items={blockedIPs} theme={theme} />
          </div>

          <div
            style={{
              background: theme.panel,
              borderRadius: 14,
              border: `1px solid ${theme.border}`,
              boxShadow: theme.shadow,
              padding: 16,
            }}
          >
            <div style={{ color: theme.text, fontSize: 16, fontWeight: 700, marginBottom: 10 }}>
              Alerts & Logs
            </div>
            <LogsTable items={alerts} theme={theme} />
          </div>
        </div>
      </div>
    </div>
  );
}

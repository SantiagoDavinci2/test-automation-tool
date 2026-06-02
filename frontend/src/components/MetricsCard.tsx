import React from "react";

interface MetricsCardProps {
  label: string;
  value: number | string;
  suffix?: string;
  color: "cyan" | "green" | "red" | "yellow";
  icon: string;
  delay?: string;
}

const colorMap = {
  cyan:   { accent: "#00e5ff", bg: "rgba(0,229,255,0.05)",   border: "rgba(0,229,255,0.2)" },
  green:  { accent: "#00ff87", bg: "rgba(0,255,135,0.05)",   border: "rgba(0,255,135,0.2)" },
  red:    { accent: "#ff4466", bg: "rgba(255,68,102,0.05)",  border: "rgba(255,68,102,0.2)" },
  yellow: { accent: "#ffd60a", bg: "rgba(255,214,10,0.05)",  border: "rgba(255,214,10,0.2)" },
};

export default function MetricsCard({ label, value, suffix = "", color, icon, delay = "0s" }: MetricsCardProps) {
  const c = colorMap[color];
  return (
    <div
      className="fade-up rounded-xl p-5 relative overflow-hidden"
      style={{
        background: c.bg,
        border: `1px solid ${c.border}`,
        animationDelay: delay,
      }}
    >
      {/* Corner accent */}
      <div style={{
        position: "absolute", top: 0, right: 0,
        width: 40, height: 40,
        borderLeft: `1px solid ${c.border}`,
        borderBottom: `1px solid ${c.border}`,
        borderBottomLeftRadius: 8,
      }} />

      <div style={{ color: c.accent, fontSize: 22, marginBottom: 8 }}>{icon}</div>
      <p className="mono" style={{ fontSize: 11, color: "var(--muted)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6 }}>
        {label}
      </p>
      <p className="mono" style={{ fontSize: 36, fontWeight: 700, color: c.accent, lineHeight: 1 }}>
        {value}<span style={{ fontSize: 18, marginLeft: 2 }}>{suffix}</span>
      </p>
    </div>
  );
}

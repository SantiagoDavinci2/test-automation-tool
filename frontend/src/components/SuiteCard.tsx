import React from "react";
import type { TestSuite } from "../types";

interface SuiteCardProps {
  suite: TestSuite;
  onDelete: (id: number) => void;
  delay?: string;
}

const statusConfig: Record<TestSuite["status"], { label: string; color: string; dot: string }> = {
  ACTIVE:   { label: "ACTIVE",    color: "rgba(0,255,135,0.15)",  dot: "#00ff87" },
  DRAFT:    { label: "DRAFT",     color: "rgba(255,214,10,0.15)", dot: "#ffd60a" },
  ARCHIVED: { label: "ARCHIVED",  color: "rgba(74,95,122,0.2)",   dot: "#4a5f7a" },
};

export default function SuiteCard({ suite, onDelete, delay = "0s" }: SuiteCardProps) {
  const passing = suite.testCases.filter(tc => tc.status === "PASSING").length;
  const failing = suite.testCases.filter(tc => tc.status === "FAILING").length;
  const total = suite.testCases.length;
  const passRate = total > 0 ? Math.round((passing / total) * 100) : 0;
  const cfg = statusConfig[suite.status];

  return (
    <div
      className="card-animate rounded-xl p-5 relative overflow-hidden group"
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        transition: "border-color 0.3s, transform 0.2s",
        animationDelay: delay,
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(0,229,255,0.3)";
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(-2px)";
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)";
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
      }}
    >
      {/* Top bar */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
        <h3 style={{ fontSize: 16, fontWeight: 600, color: "var(--text)", maxWidth: "70%" }}>{suite.name}</h3>
        <span className="mono" style={{
          fontSize: 10, padding: "3px 8px", borderRadius: 4,
          background: cfg.color, color: cfg.dot,
          letterSpacing: "0.08em", display: "flex", alignItems: "center", gap: 5
        }}>
          <span style={{
            width: 5, height: 5, borderRadius: "50%",
            background: cfg.dot, display: "inline-block",
            animation: suite.status === "ACTIVE" ? "pulse-dot 2s infinite" : "none"
          }} />
          {cfg.label}
        </span>
      </div>

      {suite.description && (
        <p style={{ fontSize: 13, color: "var(--muted)", marginBottom: 16, lineHeight: 1.5 }}>
          {suite.description}
        </p>
      )}

      {/* Stats */}
      <div style={{ display: "flex", gap: 16, marginBottom: 16 }}>
        <div>
          <p className="mono" style={{ fontSize: 10, color: "var(--muted)", marginBottom: 2 }}>TOTAL</p>
          <p className="mono" style={{ fontSize: 20, fontWeight: 700, color: "var(--text)" }}>{total}</p>
        </div>
        <div>
          <p className="mono" style={{ fontSize: 10, color: "var(--muted)", marginBottom: 2 }}>PASSING</p>
          <p className="mono" style={{ fontSize: 20, fontWeight: 700, color: "#00ff87" }}>{passing}</p>
        </div>
        <div>
          <p className="mono" style={{ fontSize: 10, color: "var(--muted)", marginBottom: 2 }}>FAILING</p>
          <p className="mono" style={{ fontSize: 20, fontWeight: 700, color: "#ff4466" }}>{failing}</p>
        </div>
        {total > 0 && (
          <div style={{ marginLeft: "auto" }}>
            <p className="mono" style={{ fontSize: 10, color: "var(--muted)", marginBottom: 2 }}>PASS RATE</p>
            <p className="mono" style={{ fontSize: 20, fontWeight: 700, color: passRate >= 80 ? "#00ff87" : passRate >= 50 ? "#ffd60a" : "#ff4466" }}>
              {passRate}%
            </p>
          </div>
        )}
      </div>

      {/* Progress bar */}
      {total > 0 && (
        <div style={{ height: 3, background: "var(--border)", borderRadius: 2, marginBottom: 16, overflow: "hidden" }}>
          <div style={{
            height: "100%", width: `${passRate}%`,
            background: passRate >= 80 ? "#00ff87" : passRate >= 50 ? "#ffd60a" : "#ff4466",
            borderRadius: 2, transition: "width 0.8s ease"
          }} />
        </div>
      )}

      {/* Footer */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span className="mono" style={{ fontSize: 10, color: "var(--muted)" }}>
          {new Date(suite.createdAt).toLocaleDateString("es-AR")}
        </span>
        <button
          onClick={() => onDelete(suite.id)}
          style={{
            background: "transparent", border: "1px solid rgba(255,68,102,0.3)",
            color: "#ff4466", padding: "4px 12px", borderRadius: 6,
            fontSize: 11, cursor: "pointer", transition: "all 0.2s", fontFamily: "Space Mono, monospace"
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,68,102,0.1)";
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLButtonElement).style.background = "transparent";
          }}
        >
          DELETE
        </button>
      </div>
    </div>
  );
}

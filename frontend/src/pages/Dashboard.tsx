import React, { useEffect, useState } from "react";
import { getCoverageMetrics, getSuites, deleteSuite, createSuite } from "../api";
import type { CoverageMetrics, TestSuite } from "../types";
import MetricsCard from "../components/MetricsCard";
import SuiteCard from "../components/SuiteCard";

export default function Dashboard() {
  const [metrics, setMetrics] = useState<CoverageMetrics | null>(null);
  const [suites, setSuites] = useState<TestSuite[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [newSuite, setNewSuite] = useState({ name: "", description: "" });
  const [creating, setCreating] = useState(false);

  const fetchData = async () => {
    try {
      const [m, s] = await Promise.all([getCoverageMetrics(), getSuites()]);
      setMetrics(m);
      setSuites(s);
    } catch (err) {
      console.error("Failed to fetch data", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this suite?")) return;
    await deleteSuite(id);
    setSuites(prev => prev.filter(s => s.id !== id));
  };

  const handleCreate = async () => {
    if (!newSuite.name.trim()) return;
    setCreating(true);
    try {
      const created = await createSuite({ ...newSuite, status: "ACTIVE" });
      setSuites(prev => [created, ...prev]);
      setNewSuite({ name: "", description: "" });
      setShowForm(false);
    } finally {
      setCreating(false);
    }
  };

  if (loading) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, position: "relative", zIndex: 1 }}>
        <div className="mono" style={{ color: "var(--accent)", fontSize: 13, letterSpacing: "0.15em" }}>
          INITIALIZING SYSTEM...
        </div>
        <div style={{ width: 200, height: 2, background: "var(--border)", borderRadius: 2, overflow: "hidden" }}>
          <div style={{
            height: "100%", background: "var(--accent)",
            animation: "scanline 1.5s ease infinite",
            width: "40%",
          }} />
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", position: "relative", zIndex: 1 }}>

      {/* Header */}
      <header style={{
        borderBottom: "1px solid var(--border)",
        background: "rgba(9,13,20,0.8)",
        backdropFilter: "blur(12px)",
        position: "sticky", top: 0, zIndex: 100,
        padding: "0 32px",
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              width: 32, height: 32, borderRadius: 8,
              background: "linear-gradient(135deg, var(--accent), var(--accent2))",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 16
            }}>⚡</div>
            <div>
              <span className="mono" style={{ fontSize: 14, fontWeight: 700, color: "var(--text)", letterSpacing: "0.05em" }}>
                TEST<span style={{ color: "var(--accent)" }}>OPS</span>
              </span>
              <span className="mono" style={{ fontSize: 10, color: "var(--muted)", marginLeft: 8 }}>v1.0.0</span>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#00ff87", animation: "pulse-dot 2s infinite" }} />
              <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>LIVE</span>
            </div>
            <button
              onClick={() => setShowForm(true)}
              style={{
                background: "var(--accent)", color: "#000",
                border: "none", padding: "8px 18px",
                borderRadius: 8, fontSize: 12, fontWeight: 700,
                cursor: "pointer", fontFamily: "Space Mono, monospace",
                letterSpacing: "0.05em", transition: "all 0.2s",
              }}
              onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.opacity = "0.85"}
              onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.opacity = "1"}
            >
              + NEW SUITE
            </button>
          </div>
        </div>
      </header>

      <main style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 32px" }}>

        {/* Title */}
        <div className="fade-up" style={{ marginBottom: 40 }}>
          <h1 style={{ fontSize: 32, fontWeight: 300, color: "var(--text)", marginBottom: 6 }}>
            Test Suite <span style={{ color: "var(--accent)", fontWeight: 700 }}>Dashboard</span>
          </h1>
          <p className="mono" style={{ fontSize: 12, color: "var(--muted)", letterSpacing: "0.08em" }}>
            MONITOR · MANAGE · AUTOMATE
          </p>
        </div>

        {/* Metrics */}
        {metrics && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 40 }}>
            <MetricsCard label="Total Tests"  value={metrics.totalTests} color="cyan"   icon="◈" delay="0.1s" />
            <MetricsCard label="Passing"      value={metrics.passing}    color="green"  icon="✓" delay="0.2s" />
            <MetricsCard label="Failing"      value={metrics.failing}    color="red"    icon="✕" delay="0.3s" />
            <MetricsCard label="Pass Rate"    value={metrics.passRate}   color="yellow" icon="◎" suffix="%" delay="0.4s" />
          </div>
        )}

        {/* Stats bar */}
        <div className="fade-up-3" style={{
          background: "var(--surface)", border: "1px solid var(--border)",
          borderRadius: 12, padding: "16px 24px", marginBottom: 32,
          display: "flex", gap: 32, alignItems: "center"
        }}>
          <div>
            <span className="mono" style={{ fontSize: 10, color: "var(--muted)", letterSpacing: "0.1em" }}>TOTAL SUITES  </span>
            <span className="mono" style={{ fontSize: 14, color: "var(--accent)", fontWeight: 700 }}>{suites.length}</span>
          </div>
          <div style={{ width: 1, height: 24, background: "var(--border)" }} />
          <div>
            <span className="mono" style={{ fontSize: 10, color: "var(--muted)", letterSpacing: "0.1em" }}>ACTIVE  </span>
            <span className="mono" style={{ fontSize: 14, color: "#00ff87", fontWeight: 700 }}>
              {suites.filter(s => s.status === "ACTIVE").length}
            </span>
          </div>
          <div style={{ width: 1, height: 24, background: "var(--border)" }} />
          <div>
            <span className="mono" style={{ fontSize: 10, color: "var(--muted)", letterSpacing: "0.1em" }}>DRAFT  </span>
            <span className="mono" style={{ fontSize: 14, color: "#ffd60a", fontWeight: 700 }}>
              {suites.filter(s => s.status === "DRAFT").length}
            </span>
          </div>
          <div style={{ marginLeft: "auto" }}>
            <span className="mono" style={{ fontSize: 10, color: "var(--muted)" }}>
              LAST UPDATED: {new Date().toLocaleTimeString("es-AR")}
            </span>
          </div>
        </div>

        {/* New Suite Form */}
        {showForm && (
          <div style={{
            background: "var(--surface)", border: "1px solid rgba(0,229,255,0.3)",
            borderRadius: 12, padding: 24, marginBottom: 32,
            boxShadow: "0 0 30px rgba(0,229,255,0.08)",
            animation: "fadeUp 0.3s ease"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h2 className="mono" style={{ fontSize: 13, letterSpacing: "0.1em", color: "var(--accent)" }}>
                ◈ NEW TEST SUITE
              </h2>
              <button onClick={() => setShowForm(false)} style={{ background: "none", border: "none", color: "var(--muted)", cursor: "pointer", fontSize: 18 }}>✕</button>
            </div>
            <input
              style={{ width: "100%", padding: "12px 16px", borderRadius: 8, fontSize: 14, marginBottom: 12 }}
              placeholder="Suite name *"
              value={newSuite.name}
              onChange={e => setNewSuite(p => ({ ...p, name: e.target.value }))}
              onKeyDown={e => e.key === "Enter" && handleCreate()}
            />
            <textarea
              style={{ width: "100%", padding: "12px 16px", borderRadius: 8, fontSize: 14, marginBottom: 16, resize: "none" }}
              placeholder="Description (optional)"
              rows={2}
              value={newSuite.description}
              onChange={e => setNewSuite(p => ({ ...p, description: e.target.value }))}
            />
            <div style={{ display: "flex", gap: 10 }}>
              <button
                onClick={handleCreate}
                disabled={creating}
                className="mono"
                style={{
                  background: "var(--accent)", color: "#000",
                  border: "none", padding: "10px 24px", borderRadius: 8,
                  fontSize: 12, fontWeight: 700, cursor: creating ? "wait" : "pointer",
                  letterSpacing: "0.05em", opacity: creating ? 0.7 : 1
                }}
              >
                {creating ? "CREATING..." : "CREATE SUITE"}
              </button>
              <button
                onClick={() => setShowForm(false)}
                className="mono"
                style={{
                  background: "transparent", border: "1px solid var(--border)",
                  color: "var(--muted)", padding: "10px 24px", borderRadius: 8,
                  fontSize: 12, cursor: "pointer", letterSpacing: "0.05em"
                }}
              >
                CANCEL
              </button>
            </div>
          </div>
        )}

        {/* Section header */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
          <span className="mono" style={{ fontSize: 11, color: "var(--muted)", letterSpacing: "0.1em" }}>TEST SUITES</span>
          <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
          <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>{suites.length} TOTAL</span>
        </div>

        {/* Suites Grid */}
        {suites.length === 0 ? (
          <div style={{
            textAlign: "center", padding: "80px 0",
            border: "1px dashed var(--border)", borderRadius: 12
          }}>
            <div style={{ fontSize: 40, marginBottom: 16 }}>◈</div>
            <p className="mono" style={{ color: "var(--muted)", fontSize: 13, letterSpacing: "0.1em" }}>
              NO SUITES FOUND
            </p>
            <p style={{ color: "var(--muted)", fontSize: 13, marginTop: 8 }}>
              Create your first test suite to get started
            </p>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
            {suites.map((suite, i) => (
              <SuiteCard
                key={suite.id}
                suite={suite}
                onDelete={handleDelete}
                delay={`${i * 0.05}s`}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

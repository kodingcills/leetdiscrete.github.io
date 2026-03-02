import { MODULES, PROBLEMS } from "../../data/modules";

const C = {
  bg1: "#161b22", border: "#30363d", borderH: "#3a424d",
  text: "#c9d1d9", muted: "#8b949e", faint: "#484f58",
  accent: "#d29922", green: "#3fb950",
};
const mono = "'JetBrains Mono','Fira Code','Cascadia Code',monospace";

export function ModuleList({ onModuleSelect, results, xp }) {
  const solvedTotal = Object.values(results).filter(r => r.score >= 80).length;

  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: "28px 16px" }}>
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
          <h1 style={{ fontSize: 20, fontWeight: 800, margin: 0, fontFamily: mono, letterSpacing: "-0.5px" }}>proof<span style={{ color: C.accent }}>_</span>engine</h1>
          <span style={{ fontSize: 9, color: C.faint, fontFamily: mono }}>Epp 4th Ed</span>
        </div>
        <p style={{ color: C.faint, fontSize: 11, margin: "4px 0 0", fontFamily: mono }}>Write proofs. Get compiled. No multiple choice.</p>
        <div style={{ display: "flex", gap: 14, marginTop: 8, fontSize: 11, fontFamily: mono }}>
          <span style={{ color: C.green, fontWeight: 600 }}>{solvedTotal} accepted</span>
          <span style={{ color: C.accent, fontWeight: 600 }}>{xp} xp</span>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {MODULES.map(m => {
          const mProbs = PROBLEMS.filter(p => p.module === m.id);
          const solved = mProbs.filter(p => results[p.id]?.score >= 80).length;
          const modXp = mProbs.reduce((a, p) => a + (results[p.id]?.score >= 80 ? p.xp : results[p.id]?.score >= 40 ? Math.round(p.xp * 0.3) : 0), 0);
          return (
            <button key={m.id} onClick={() => onModuleSelect(m)} style={{
              display: "flex", alignItems: "center", gap: 12, padding: "12px 14px",
              background: C.bg1, border: `1px solid ${C.border}`, borderRadius: 7,
              cursor: "pointer", textAlign: "left", width: "100%", transition: "border-color 0.12s"
            }} onMouseEnter={e => e.currentTarget.style.borderColor = C.borderH} onMouseLeave={e => e.currentTarget.style.borderColor = C.border}>
              <div style={{ width: 36, height: 36, borderRadius: 6, background: `${m.color}12`, border: `1px solid ${m.color}25`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, color: m.color, fontFamily: mono, fontWeight: 800, flexShrink: 0 }}>{m.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ color: C.text, fontSize: 13, fontWeight: 600, marginBottom: 2 }}>{m.title}</div>
                <div style={{ color: C.faint, fontSize: 10.5 }}>{m.section} · {m.desc}</div>
              </div>
              <div style={{ textAlign: "right", flexShrink: 0 }}>
                <div style={{ color: solved === mProbs.length ? C.green : C.muted, fontFamily: mono, fontSize: 11, fontWeight: 600 }}>{solved}/{mProbs.length}</div>
                <div style={{ color: C.faint, fontFamily: mono, fontSize: 9 }}>{modXp}xp</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

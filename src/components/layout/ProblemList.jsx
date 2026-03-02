import { PROBLEMS } from "../../data/modules";

const C = {
  bg1: "#161b22", border: "#30363d", borderH: "#3a424d",
  text: "#c9d1d9", muted: "#8b949e", faint: "#484f58",
  accent: "#d29922", green: "#3fb950", red: "#f85149",
};
const mono = "'JetBrains Mono','Fira Code','Cascadia Code',monospace";

export function ProblemList({ module, onProblemSelect, onBack, results }) {
  const mProbs = PROBLEMS.filter(p => p.module === module.id);
  const dConf = { easy: { c: C.green, l: "EASY" }, medium: { c: C.accent, l: "MED" }, hard: { c: C.red, l: "HARD" } };

  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: "20px 16px" }}>
      <button onClick={onBack} style={{ background: "none", border: "none", color: C.faint, cursor: "pointer", fontSize: 10.5, fontFamily: mono, padding: 0, marginBottom: 12 }}>← modules</button>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
        <div style={{ width: 32, height: 32, borderRadius: 5, background: `${module.color}12`, border: `1px solid ${module.color}25`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, color: module.color, fontFamily: mono, fontWeight: 800 }}>{module.icon}</div>
        <div>
          <div style={{ fontSize: 15, fontWeight: 700 }}>{module.title}</div>
          <div style={{ color: C.faint, fontSize: 10.5, fontFamily: mono }}>{module.section}</div>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        {mProbs.map(p => {
          const r = results[p.id]; 
          const dc = dConf[p.difficulty];
          const st = !r ? "○" : r.score >= 80 ? "✓" : r.score >= 40 ? "◐" : "✗";
          const sc = !r ? C.faint : r.score >= 80 ? C.green : r.score >= 40 ? C.accent : C.red;
          return (
            <button key={p.id} onClick={() => onProblemSelect(p)} style={{
              display: "flex", alignItems: "center", gap: 10, padding: "10px 12px",
              background: C.bg1, border: `1px solid ${C.border}`, borderRadius: 6,
              cursor: "pointer", textAlign: "left", width: "100%"
            }} onMouseEnter={e => e.currentTarget.style.borderColor = C.borderH} onMouseLeave={e => e.currentTarget.style.borderColor = C.border}>
              <span style={{ color: sc, fontFamily: mono, fontSize: 14, fontWeight: 700, width: 16 }}>{st}</span>
              <div style={{ flex: 1 }}>
                <div style={{ color: C.text, fontSize: 12.5, fontWeight: 600 }}>{p.title}</div>
                <div style={{ color: C.faint, fontSize: 9.5, fontFamily: mono }}>{p.ref}</div>
              </div>
              <span style={{ fontSize: 8.5, fontWeight: 700, color: dc.c, fontFamily: mono, padding: "1px 5px", borderRadius: 3, background: `${dc.c}12`, border: `1px solid ${dc.c}25` }}>{dc.l}</span>
              <span style={{ color: C.accent, fontSize: 10, fontFamily: mono, fontWeight: 600 }}>+{p.xp}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

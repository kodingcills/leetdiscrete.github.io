const C = {
  bg1: "#161b22", border: "#30363d", text: "#c9d1d9", muted: "#8b949e", faint: "#484f58",
  accent: "#d29922", green: "#3fb950", red: "#f85149", blue: "#58a6ff",
  purple: "#d2a8ff", pink: "#f778ba", cyan: "#79c0ff",
};
const mono = "'JetBrains Mono','Fira Code','Cascadia Code',monospace";

const STEP_TYPES = [
  { key: "assume", label: "Assume", color: C.blue },
  { key: "definition", label: "Def", color: C.purple },
  { key: "algebra", label: "Algebra", color: C.accent },
  { key: "inference", label: "Infer", color: C.pink },
  { key: "derivation", label: "Derive", color: C.muted },
  { key: "case", label: "Case", color: C.cyan },
  { key: "contradiction", label: "⊥", color: C.red },
  { key: "conclusion", label: "∴", color: C.green },
];

export function StructuredEditor({ steps, setSteps }) {
  const add = t => setSteps([...steps, { type: t, text: "", id: Date.now() }]);
  const upd = (id, text) => setSteps(steps.map(s => s.id === id ? { ...s, text } : s));
  const rm = id => setSteps(steps.filter(s => s.id !== id));
  const mv = (id, d) => {
    const i = steps.findIndex(s => s.id === id);
    if ((d < 0 && !i) || (d > 0 && i === steps.length - 1)) return;
    const n = [...steps];
    [n[i], n[i + d]] = [n[i + d], n[i]];
    setSteps(n);
  };
  const sc = t => STEP_TYPES.find(s => s.key === t) || STEP_TYPES[4];

  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 3, marginBottom: 6 }}>
        {STEP_TYPES.map(st => (
          <button key={st.key} onClick={() => add(st.key)} style={{
            padding: "2px 7px", borderRadius: 3, fontSize: 9.5, fontFamily: mono, fontWeight: 600,
            background: `${st.color}12`, border: `1px solid ${st.color}25`, color: st.color, cursor: "pointer"
          }}>+ {st.label}</button>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
        {steps.map((s, i) => {
          const c = sc(s.type);
          return (
            <div key={s.id} style={{
              display: "flex", gap: 5, background: C.bg1, border: `1px solid ${C.border}`,
              borderRadius: 5, borderLeft: `3px solid ${c.color}`, padding: "5px 7px", alignItems: "flex-start"
            }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 1, minWidth: 14 }}>
                <span style={{ color: C.faint, fontSize: 8.5, fontFamily: mono, textAlign: "center" }}>{i + 1}</span>
                <button onClick={() => mv(s.id, -1)} style={{ background: "none", border: "none", color: C.faint, cursor: "pointer", fontSize: 8, padding: 0 }}>▲</button>
                <button onClick={() => mv(s.id, 1)} style={{ background: "none", border: "none", color: C.faint, cursor: "pointer", fontSize: 8, padding: 0 }}>▼</button>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 8.5, fontFamily: mono, color: c.color, fontWeight: 700, marginBottom: 1, letterSpacing: "0.4px" }}>{c.label.toUpperCase()}</div>
                <textarea
                  value={s.text}
                  onChange={e => upd(s.id, e.target.value)}
                  rows={1}
                  style={{ width: "100%", background: "transparent", border: "none", outline: "none", color: C.text, fontSize: 12, fontFamily: mono, lineHeight: 1.6, resize: "none", padding: 0, minHeight: 20 }}
                  onInput={e => { e.target.style.height = "auto"; e.target.style.height = e.target.scrollHeight + "px"; }}
                />
              </div>
              <button onClick={() => rm(s.id)} style={{ background: "none", border: "none", color: C.faint, cursor: "pointer", fontSize: 10, padding: "1px" }}>✕</button>
            </div>
          );
        })}
        {!steps.length && (
          <div style={{ padding: "20px 12px", textAlign: "center", color: C.faint, fontSize: 10.5, fontFamily: mono }}>
            Add proof steps using the buttons above.
          </div>
        )}
      </div>
    </div>
  );
}

const C = {
  bg2: "#1c2129", bg3: "#21262d",
  border: "#30363d", text: "#c9d1d9", muted: "#8b949e",
};
const mono = "'JetBrains Mono','Fira Code','Cascadia Code',monospace";

const SYMBOLS = ["∀","∃","→","↔","¬","∧","∨","∈","∉","⊆","⊇","∪","∩","∅","ℤ","ℝ","ℚ","ℕ","|","∴","⊥","²","ⁿ","ᶜ","≠","≤","≥","≡","⟹","∎"];

export function SymbolToolbar({ onInsert }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 2, padding: "3px 0" }}>
      {SYMBOLS.map(s => (
        <button
          key={s}
          onClick={() => onInsert(s)}
          style={{
            width: 26, height: 24, display: "flex", alignItems: "center", justifyContent: "center",
            background: C.bg2, border: `1px solid ${C.border}`, borderRadius: 3,
            color: C.muted, fontSize: 13, cursor: "pointer", fontFamily: mono
          }}
          onMouseEnter={e => { e.currentTarget.style.background = C.bg3; e.currentTarget.style.color = C.text; }}
          onMouseLeave={e => { e.currentTarget.style.background = C.bg2; e.currentTarget.style.color = C.muted; }}
        >
          {s}
        </button>
      ))}
    </div>
  );
}

const C = {
  bg0: "#0d1117", bg1: "#161b22", bg2: "#1c2129", bg3: "#21262d",
  border: "#30363d", borderH: "#3a424d",
  text: "#c9d1d9", muted: "#8b949e", faint: "#484f58",
  accent: "#d29922", green: "#3fb950", red: "#f85149", blue: "#58a6ff",
  purple: "#d2a8ff", pink: "#f778ba", cyan: "#79c0ff",
};
const mono = "'JetBrains Mono','Fira Code','Cascadia Code',monospace";

export function Badge({ type, children, color }) {
  const defaultColors = {
    easy: { c: C.green, l: "EASY" },
    medium: { c: C.accent, l: "MED" },
    hard: { c: C.red, l: "HARD" },
    accepted: { c: C.green, bg: `${C.green}15`, l: "✓ ACCEPTED", bd: `${C.green}35` },
    partial: { c: C.accent, bg: `${C.accent}15`, l: "◐ PARTIAL", bd: `${C.accent}35` },
    rejected: { c: C.red, bg: `${C.red}15`, l: "✗ REJECTED", bd: `${C.red}35` }
  };

  const style = defaultColors[type] || { c: color || C.muted };
  
  const baseStyle = {
    fontSize: 8.5,
    fontWeight: 700,
    color: style.c,
    fontFamily: mono,
    padding: "1px 5px",
    borderRadius: 3,
    background: style.bg || `${style.c}12`,
    border: `1px solid ${style.bd || `${style.c}25`}`
  };

  return <span style={baseStyle}>{children || style.l}</span>;
}

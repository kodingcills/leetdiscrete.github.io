const C = {
  bg0: "#0d1117", bg1: "#161b22", bg2: "#1c2129", bg3: "#21262d",
  border: "#30363d", text: "#c9d1d9", muted: "#8b949e", faint: "#484f58",
  accent: "#d29922",
};
const mono = "'JetBrains Mono','Fira Code','Cascadia Code',monospace";

export function Button({ onClick, children, disabled, variant = "primary", style = {} }) {
  const isPrimary = variant === "primary";
  
  const baseStyle = {
    padding: "6px 16px",
    borderRadius: 4,
    border: isPrimary ? "none" : `1px solid ${C.border}`,
    fontWeight: 700,
    fontSize: 10.5,
    fontFamily: mono,
    cursor: disabled ? "not-allowed" : "pointer",
    background: disabled 
      ? C.bg3 
      : isPrimary 
        ? `linear-gradient(135deg,#b06e28,${C.accent})` 
        : C.bg2,
    color: disabled ? C.faint : isPrimary ? C.bg0 : C.muted,
    ...style
  };

  return (
    <button onClick={onClick} disabled={disabled} style={baseStyle}>
      {children}
    </button>
  );
}

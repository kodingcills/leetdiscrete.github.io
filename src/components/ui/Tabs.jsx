const C = {
  accent: "#d29922",
  text: "#c9d1d9",
  faint: "#484f58",
};
const mono = "'JetBrains Mono','Fira Code','Cascadia Code',monospace";

export function Tabs({ tabs, activeTab, onTabChange, small = false }) {
  return (
    <div style={{ display: "flex", borderBottom: `1px solid #30363d` }}>
      {tabs.map(([key, label]) => (
        <button
          key={key}
          onClick={() => onTabChange(key)}
          style={{
            flex: 1,
            padding: small ? "6px 3px" : "6px",
            background: "none",
            border: "none",
            borderBottom: activeTab === key ? `2px solid ${C.accent}` : "2px solid transparent",
            color: activeTab === key ? C.text : C.faint,
            cursor: "pointer",
            fontSize: small ? 9.5 : 9.5,
            fontFamily: mono,
            fontWeight: 600,
          }}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

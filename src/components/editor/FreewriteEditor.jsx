import { forwardRef } from "react";

const C = {
  bg0: "#0d1117", border: "#30363d", text: "#c9d1d9", accent: "#d29922",
};
const mono = "'JetBrains Mono','Fira Code','Cascadia Code',monospace";

export const FreewriteEditor = forwardRef(({ value, onChange }, ref) => {
  return (
    <textarea
      ref={ref}
      value={value}
      onChange={e => onChange(e.target.value)}
      spellCheck={false}
      placeholder={"Proof.
Let m and n be arbitrary even integers...
∎"}
      style={{
        flex: 1, minHeight: 140, padding: "8px 10px", background: C.bg0,
        border: `1px solid ${C.border}`, borderRadius: 5, outline: "none",
        resize: "none", color: C.text, fontSize: 12, fontFamily: mono,
        lineHeight: 1.7, caretColor: C.accent
      }}
    />
  );
});

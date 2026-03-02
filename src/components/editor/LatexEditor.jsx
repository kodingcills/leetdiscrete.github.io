import { useState, useRef, useEffect, forwardRef } from "react";

const C = {
  bg0: "#0d1117", border: "#30363d", text: "#c9d1d9", accent: "#d29922",
  faint: "#484f58",
};
const mono = "'JetBrains Mono','Fira Code','Cascadia Code',monospace";

function LatexPreview({ text }) {
  const ref = useRef(null);
  const [ready, setReady] = useState(false);
  
  useEffect(() => {
    if (window.katex) { setReady(true); return; }
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = "https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.css";
    document.head.appendChild(l);
    const s = document.createElement("script");
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.js";
    s.onload = () => setReady(true);
    document.head.appendChild(s);
  }, []);

  useEffect(() => {
    if (!ready || !ref.current) return;
    const parts = text.split(/(\$\$[\s\S]*?\$\$|\$[^$]*?\$)/g);
    ref.current.innerHTML = "";
    parts.forEach(p => {
      if (p.startsWith("$$") && p.endsWith("$$")) {
        const d = document.createElement("div");
        d.style.margin = "4px 0";
        try { window.katex.render(p.slice(2, -2), d, { displayMode: true, throwOnError: false }); }
        catch { d.textContent = p; }
        ref.current.appendChild(d);
      } else if (p.startsWith("$") && p.endsWith("$")) {
        const s = document.createElement("span");
        try { window.katex.render(p.slice(1, -1), s, { throwOnError: false }); }
        catch { s.textContent = p; }
        ref.current.appendChild(s);
      } else {
        p.split("
").forEach((ln, i) => {
          if (i) ref.current.appendChild(document.createElement("br"));
          ref.current.appendChild(document.createTextNode(ln));
        });
      }
    });
  }, [text, ready]);

  return (
    <div ref={ref} style={{ color: C.text, fontSize: 12.5, lineHeight: 1.8, minHeight: 30 }}>
      {!ready && <span style={{ color: C.faint }}>Loading KaTeX...</span>}
    </div>
  );
}

export const LatexEditor = forwardRef(({ value, onChange }, ref) => {
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 5 }}>
      <textarea
        ref={ref}
        value={value}
        onChange={e => onChange(e.target.value)}
        spellCheck={false}
        placeholder={"Proof. Let $m, n$ be even.
$$m+n = 2(r+s)$$"}
        style={{
          minHeight: 90, padding: "7px 9px", background: C.bg0,
          border: `1px solid ${C.border}`, borderRadius: 5, outline: "none",
          resize: "vertical", color: C.text, fontSize: 11.5, fontFamily: mono,
          lineHeight: 1.6, caretColor: C.accent
        }}
      />
      <div style={{ padding: "7px 9px", background: C.bg0, border: `1px solid ${C.border}`, borderRadius: 5, flex: 1, minHeight: 60, overflowY: "auto" }}>
        <div style={{ color: C.faint, fontSize: 8.5, fontFamily: mono, marginBottom: 3, fontWeight: 700 }}>PREVIEW</div>
        <LatexPreview text={value} />
      </div>
    </div>
  );
});

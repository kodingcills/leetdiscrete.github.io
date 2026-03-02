import { useState, useRef } from "react";

const C = {
  bg0: "#0d1117", border: "#30363d", text: "#c9d1d9", accent: "#d29922",
  faint: "#484f58", muted: "#8b949e",
};
const mono = "'JetBrains Mono','Fira Code','Cascadia Code',monospace";

async function transcribeImage(base64, mediaType) {
  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514", max_tokens: 1000,
        system: "Transcribe this handwritten math proof to clean text with Unicode symbols (∀,∃,∈,⊆,→,¬,∧,∨,ℤ,ℝ,²,∎). Preserve structure. Output ONLY the transcription.",
        messages: [{ role: "user", content: [
          { type: "image", source: { type: "base64", media_type: mediaType, data: base64 } },
          { type: "text", text: "Transcribe this handwritten proof." }
        ]}]
      })
    });
    const d = await r.json(); return d.content.map(c => c.text || "").join("");
  } catch (e) { console.error(e); return null; }
}

export function PhotoUpload({ onTranscribed, busy, setBusy }) {
  const ref = useRef(null); const [preview, setPreview] = useState(null); const [drag, setDrag] = useState(false);
  
  const proc = async f => { 
    if (!f?.type.startsWith("image/")) return; 
    setPreview(URL.createObjectURL(f)); 
    setBusy(true);
    const reader = new FileReader(); 
    reader.onload = async () => { 
      const r = await transcribeImage(reader.result.split(",")[1], f.type); 
      setBusy(false); 
      if (r) onTranscribed(r); 
    }; 
    reader.readAsDataURL(f); 
  };

  return (
    <div 
      onClick={() => ref.current?.click()} 
      onDragOver={e => { e.preventDefault(); setDrag(true); }} 
      onDragLeave={() => setDrag(false)}
      onDrop={e => { e.preventDefault(); setDrag(false); proc(e.dataTransfer.files[0]); }}
      style={{ 
        border: `2px dashed ${drag ? C.accent : C.border}`, 
        borderRadius: 7, 
        padding: preview ? 0 : "24px 12px", 
        textAlign: "center", 
        cursor: "pointer", 
        background: drag ? `${C.accent}15` : C.bg0, 
        overflow: "hidden", 
        position: "relative" 
      }}
    >
      <input 
        ref={ref} 
        type="file" 
        accept="image/*" 
        capture="environment" 
        style={{ display: "none" }} 
        onChange={e => proc(e.target.files?.[0])} 
      />
      {preview ? (
        <div style={{ position: "relative" }}>
          <img src={preview} alt="" style={{ width: "100%", maxHeight: 200, objectFit: "contain", display: "block" }} />
          {busy && (
            <div style={{ position: "absolute", inset: 0, background: "rgba(13,17,23,0.85)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: C.muted, fontSize: 10, fontFamily: mono }}>reading handwriting...</span>
            </div>
          )}
        </div>
      ) : (
        <>
          <div style={{ fontSize: 20, opacity: 0.3, marginBottom: 4 }}>📷</div>
          <div style={{ color: C.faint, fontSize: 10.5, fontFamily: mono }}>Drop photo or tap to upload</div>
        </>
      )}
    </div>
  );
}

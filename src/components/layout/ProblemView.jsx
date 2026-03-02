import { useState } from "react";
import { Badge } from "../ui/Badge";
import { Tabs } from "../ui/Tabs";
import { Button } from "../ui/Button";
import { SymbolToolbar } from "../editor/SymbolToolbar";
import { StructuredEditor } from "../editor/StructuredEditor";
import { FreewriteEditor } from "../editor/FreewriteEditor";
import { LatexEditor } from "../editor/LatexEditor";
import { PhotoUpload } from "../editor/PhotoUpload";

const C = {
  bg0: "#0d1117", bg1: "#161b22", bg2: "#1c2129", bg3: "#21262d",
  border: "#30363d", text: "#c9d1d9", muted: "#8b949e", faint: "#484f58",
  accent: "#d29922", green: "#3fb950", red: "#f85149", blue: "#58a6ff",
};
const mono = "'JetBrains Mono','Fira Code','Cascadia Code',monospace";

function ResultsView({ result, showSol, toggleSol }) {
  const [tab, setTab] = useState("steps"); 
  if (!result) return null;
  
  const sConf = { 
    correct: { type: "accepted" }, 
    partial: { type: "partial" }, 
    incorrect: { type: "rejected" } 
  };
  const sc = sConf[result.status] || sConf.incorrect;

  return (
    <div style={{ borderTop: `1px solid ${C.border}`, background: C.bg1 }}>
      <div style={{ padding: "8px 12px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `1px solid ${C.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Badge type={sc.type} />
          {result.detected_proof_type && <span style={{ color: C.faint, fontSize: 9.5, fontFamily: mono }}>{result.detected_proof_type}</span>}
        </div>
        <span style={{ fontFamily: mono, fontWeight: 800, fontSize: 18, color: result.status === "correct" ? C.green : result.status === "partial" ? C.accent : C.red }}>
          {result.score}<span style={{ fontSize: 10, color: C.faint }}>/100</span>
        </span>
      </div>
      <Tabs 
        tabs={[["steps", "Steps"], ["issues", `Issues${result.issues?.length ? ` (${result.issues.length})` : ""}`], ["hint", "Hint"]]}
        activeTab={tab}
        onTabChange={setTab}
      />
      <div style={{ padding: "8px 12px", maxHeight: 220, overflowY: "auto" }}>
        {tab === "steps" && result.validated_steps?.map((s, i) => (
          <div key={i} style={{ display: "flex", gap: 6, padding: "3px 5px", borderRadius: 3, background: s.valid ? `${C.green}10` : `${C.red}10`, marginBottom: 2 }}>
            <span style={{ color: s.valid ? C.green : C.red, fontSize: 10.5, fontFamily: mono, flexShrink: 0 }}>{s.valid ? "✓" : "✗"}</span>
            <div><span style={{ color: C.blue, fontSize: 8.5, fontFamily: mono, fontWeight: 700 }}>{s.action} </span><span style={{ color: C.muted, fontSize: 11, lineHeight: 1.4 }}>{s.note}</span></div>
          </div>
        ))}
        {tab === "issues" && (result.issues?.length ? result.issues.map((is, i) => (
          <div key={i} style={{ padding: "5px 8px", borderRadius: 4, borderLeft: `3px solid ${is.severity === "error" ? C.red : C.accent}`, background: is.severity === "error" ? `${C.red}10` : `${C.accent}10`, marginBottom: 3 }}>
            <div style={{ color: is.severity === "error" ? C.red : C.accent, fontSize: 9, fontFamily: mono, fontWeight: 700 }}>{is.severity.toUpperCase()}</div>
            <div style={{ color: C.muted, fontSize: 11, lineHeight: 1.5, marginBottom: 2 }}>{is.description}</div>
            {is.suggestion && <div style={{ color: C.faint, fontSize: 10.5, fontStyle: "italic" }}>→ {is.suggestion}</div>}
          </div>
        )) : <div style={{ color: C.faint, fontSize: 10.5, fontFamily: mono }}>No issues.</div>)}
        {tab === "hint" && <div style={{ color: C.muted, fontSize: 12, lineHeight: 1.7 }}>{result.next_hint}</div>}
      </div>
      <div style={{ padding: "5px 12px 8px", borderTop: `1px solid ${C.border}`, display: "flex", gap: 8 }}>
        <button onClick={toggleSol} style={{ padding: "4px 10px", borderRadius: 3, fontSize: 9.5, fontFamily: mono, background: C.bg2, border: `1px solid ${C.border}`, color: C.muted, cursor: "pointer" }}>{showSol ? "Hide Solution" : "📖 Show Solution"}</button>
      </div>
      {showSol && result.model_proof && <div style={{ padding: "0 12px 10px" }}><div style={{ background: C.bg0, border: `1px solid ${C.green}30`, borderRadius: 5, padding: "8px 10px", color: C.green, fontSize: 11, fontFamily: mono, lineHeight: 1.8, whiteSpace: "pre-wrap", opacity: 0.85 }}>{result.model_proof}</div></div>}
    </div>
  );
}

export function ProblemView({ 
  problem, module, onBack, 
  state // From useProblemState
}) {
  const dConf = { easy: "easy", medium: "medium", hard: "hard" };

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0 }}>
      {/* Top bar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "5px 12px", borderBottom: `1px solid ${C.border}`, background: C.bg1, flexWrap: "wrap", gap: 4 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button onClick={onBack} style={{ background: "none", border: "none", color: C.faint, cursor: "pointer", fontSize: 10.5, fontFamily: mono, padding: 0 }}>← back</button>
          <span style={{ color: C.text, fontWeight: 600, fontSize: 12.5 }}>{problem.title}</span>
          <Badge type={dConf[problem.difficulty]} />
        </div>
        <div style={{ display: "flex", gap: 8, fontSize: 9.5, fontFamily: mono }}>
          <span style={{ color: C.accent }}>+{problem.xp}xp</span>
          <span style={{ color: C.faint }}>{problem.ref}</span>
        </div>
      </div>

      <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
        {/* LEFT PANEL */}
        <div style={{ width: "42%", borderRight: `1px solid ${C.border}`, display: "flex", flexDirection: "column", minWidth: 260 }}>
          <Tabs 
            tabs={[["description", "Problem"], ["definitions", "Defs"], ["lecture", "Lecture"], ["hints", "Hints"]]}
            activeTab={state.leftTab}
            onTabChange={state.setLeftTab}
            small
          />
          <div style={{ flex: 1, overflowY: "auto", padding: "12px 14px" }}>
            {state.leftTab === "description" && <div>
              <div style={{ color: C.text, fontSize: 13, lineHeight: 1.8, whiteSpace: "pre-wrap", fontFamily: mono, marginBottom: 12 }}>{problem.statement}</div>
              <div style={{ display: "flex", gap: 4 }}>{problem.allowedProofTypes.map(t => <span key={t} style={{ fontSize: 9, fontFamily: mono, color: C.blue, padding: "2px 5px", borderRadius: 3, background: `${C.blue}10`, border: `1px solid ${C.blue}20` }}>{t}</span>)}</div>
            </div>}
            {state.leftTab === "definitions" && <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {module.definitions.map((d, i) => <div key={i} style={{ padding: "7px 9px", background: C.bg2, borderRadius: 5, border: `1px solid ${C.border}` }}>
                <div style={{ color: C.blue, fontSize: 9.5, fontFamily: mono, fontWeight: 700, marginBottom: 2 }}>{d.term}</div>
                <div style={{ color: C.muted, fontSize: 11.5, lineHeight: 1.5 }}>{d.def}</div>
              </div>)}
            </div>}
            {state.leftTab === "lecture" && <div style={{ color: C.muted, fontSize: 12, lineHeight: 1.8 }}>{module.lecture}</div>}
            {state.leftTab === "hints" && <div>
              <div style={{ color: C.faint, fontSize: 9.5, fontFamily: mono, marginBottom: 6 }}>LEVEL {state.hintLevel}/{problem.hints.length} — conceptual → definition → structural → partial step</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 5, marginBottom: 10 }}>
                {problem.hints.slice(0, state.hintLevel).map((h, i) => <div key={i} style={{ padding: "6px 8px", borderRadius: 4, borderLeft: `3px solid ${C.accent}`, background: `${C.accent}12` }}>
                  <span style={{ color: C.faint, fontFamily: mono, fontSize: 8.5, fontWeight: 700 }}>L{i + 1} </span>
                  <span style={{ color: C.muted, fontSize: 11.5, lineHeight: 1.5 }}>{h}</span>
                </div>)}
              </div>
              {state.hintLevel < problem.hints.length ? <button onClick={() => state.setHintLevel(state.hintLevel + 1)} style={{ padding: "5px 12px", borderRadius: 3, fontSize: 10.5, fontFamily: mono, background: C.bg2, border: `1px solid ${C.border}`, color: C.accent, cursor: "pointer", fontWeight: 600 }}>
                💡 Hint {state.hintLevel + 1} <span style={{ color: C.faint, fontWeight: 400 }}>({["conceptual", "definition", "structural", "next step"][state.hintLevel]})</span>
              </button> : <div style={{ color: C.faint, fontSize: 10.5, fontFamily: mono }}>All hints revealed.</div>}
            </div>}
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 280 }}>
          <Tabs 
            tabs={[["structured", "Structured"], ["freewrite", "Freewrite"], ["latex", "LaTeX"], ["photo", "📷 Photo"]]}
            activeTab={state.edMode}
            onTabChange={state.setEdMode}
            small
          />
          <div style={{ flex: 1, overflowY: "auto", padding: "8px 12px", display: "flex", flexDirection: "column" }}>
            {(state.edMode === "freewrite" || state.edMode === "latex") && <SymbolToolbar onInsert={state.insertSym} />}
            {state.edMode === "structured" && <StructuredEditor steps={state.structSteps} setSteps={state.setStructSteps} />}
            {state.edMode === "freewrite" && <FreewriteEditor ref={state.taRef} value={state.freeText} onChange={state.setFreeText} />}
            {state.edMode === "latex" && <LatexEditor ref={state.taRef} value={state.freeText} onChange={state.setFreeText} />}
            {state.edMode === "photo" && <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <PhotoUpload onTranscribed={t => { state.setPhotoText(t); state.setFreeText(t); }} busy={state.photoBusy} setBusy={state.setPhotoBusy} />
              {state.photoText && <><div style={{ color: C.faint, fontSize: 8.5, fontFamily: mono, fontWeight: 700 }}>TRANSCRIPTION</div>
                <textarea ref={state.taRef} value={state.photoText} onChange={e => state.setPhotoText(e.target.value)} style={{ minHeight: 80, padding: "7px 9px", background: C.bg0, border: `1px solid ${C.border}`, borderRadius: 5, outline: "none", resize: "vertical", color: C.text, fontSize: 11.5, fontFamily: mono, lineHeight: 1.6, caretColor: C.accent }} /></>}
            </div>}
          </div>
          <div style={{ padding: "6px 12px", borderTop: `1px solid ${C.border}`, display: "flex", alignItems: "center", gap: 8 }}>
            <Button onClick={state.submit} disabled={!state.proofText.trim() || state.grading || state.photoBusy}>
              {state.grading ? "⏳ compiling..." : "▶ Submit"}
            </Button>
            {state.grading && <span style={{ color: C.faint, fontSize: 9.5, fontFamily: mono }}>validating steps...</span>}
          </div>
          <ResultsView result={state.curResult} showSol={state.showSol} toggleSol={() => state.setShowSol(!state.showSol)} />
        </div>
      </div>
    </div>
  );
}

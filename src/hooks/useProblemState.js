import { useState, useRef, useCallback } from "react";
import { MODULES } from "../data/modules";

// Proof grading logic (moved from App.jsx)
function buildEnginePrompt(problem, module) {
  return `You are the Proof Engine for a Discrete Structures platform.
You evaluate reasoning, NOT writing style. Accept Unicode (∀,∃,∈,ℤ), LaTeX, or plain English.

PROBLEM [${problem.ref}]: ${problem.statement}

DEFINITIONS:
${module.definitions.map(d => `• ${d.term}: ${d.def}`).join("
")}

EXPECTED PROOF TYPE: ${problem.allowedProofTypes.join(" or ")}

RUBRIC (required logical actions):
${problem.rubric.map((r, i) => `${i + 1}. ${r}`).join("
")}

COMMON MISTAKES TO DETECT:
${problem.commonMistakes.map(m => `✗ ${m}`).join("
")}

VALIDATION RULES:
✓ hypothesis assumed correctly  ✓ arbitrary element introduced  ✓ definitions applied correctly
✓ algebraic manipulation legal  ✓ inference laws valid  ✓ conclusion follows logically
REJECT: ✗ unjustified conclusion  ✗ circular reasoning  ✗ proof by example  ✗ same variable reuse  ✗ missing witness

Respond ONLY with this JSON (no markdown, no backticks):
{
  "status": "correct" | "partial" | "incorrect",
  "score": <0-100>,
  "validated_steps": [
    {"action": "<ASSUME|APPLY_DEFINITION|ALGEBRAIC_TRANSFORMATION|DERIVATION|CASE_ANALYSIS|CONTRADICTION_ASSUMPTION|CONTRAPOSITIVE_ASSUMPTION|INFERENCE_RULE|CONCLUSION>", "content": "<student's step>", "valid": true|false, "note": "<brief>"}
  ],
  "issues": [
    {"severity": "error"|"warning", "description": "<specific>", "suggestion": "<fix>"}
  ],
  "next_hint": "<ONE hint targeting their specific gap — do NOT reveal future steps>",
  "confidence": <0.0-1.0>,
  "detected_proof_type": "<direct|contrapositive|contradiction|cases|counterexample|induction|strong_induction|element_method>",
  "model_proof": "<clean correct proof, 4-8 lines>"
}`;
}

async function gradeProof(problem, module, userProof) {
  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514", max_tokens: 1000,
        system: buildEnginePrompt(problem, module),
        messages: [{ role: "user", content: `STUDENT PROOF:
${userProof}` }]
      })
    });
    const d = await r.json();
    const t = d.content.map(c => c.text || "").join("");
    return JSON.parse(t.replace(/```json|```/g, "").trim());
  } catch (e) { console.error(e); return null; }
}

export function useProblemState(selProblem, results, setResults, setXp) {
  const [edMode, setEdMode] = useState("freewrite");
  const [freeText, setFreeText] = useState("");
  const [structSteps, setStructSteps] = useState([]);
  const [photoText, setPhotoText] = useState("");
  const [photoBusy, setPhotoBusy] = useState(false);
  const [leftTab, setLeftTab] = useState("description");
  const [hintLevel, setHintLevel] = useState(0);
  const [grading, setGrading] = useState(false);
  const [curResult, setCurResult] = useState(null);
  const [showSol, setShowSol] = useState(false);
  const taRef = useRef(null);

  const reset = useCallback(() => {
    setFreeText("");
    setStructSteps([]);
    setPhotoText("");
    setCurResult(null);
    setHintLevel(0);
    setShowSol(false);
    setLeftTab("description");
    setEdMode("freewrite");
  }, []);

  const proofText = edMode === "structured" 
    ? structSteps.map(s => `[${s.type.toUpperCase()}] ${s.text}`).join("
") 
    : edMode === "photo" ? photoText : freeText;

  const submit = async () => {
    if (!proofText.trim() || grading) return;
    setGrading(true); setCurResult(null); setShowSol(false);
    const mod = MODULES.find(m => m.id === selProblem.module);
    const res = await gradeProof(selProblem, mod, proofText);
    setCurResult(res); setGrading(false);
    if (res) {
      const prev = results[selProblem.id];
      const ps = prev?.score || 0;
      if (res.score > ps) {
        const pxp = ps >= 80 ? selProblem.xp : ps >= 40 ? Math.round(selProblem.xp * 0.3) : 0;
        const nxp = res.score >= 80 ? selProblem.xp : res.score >= 40 ? Math.round(selProblem.xp * 0.3) : 0;
        setXp(x => x + (nxp - pxp));
        setResults(r => ({ ...r, [selProblem.id]: res }));
      }
    }
  };

  const insertSym = useCallback(sym => {
    if (edMode === "structured") return;
    const ta = taRef.current; if (!ta) return;
    const s = ta.selectionStart, e = ta.selectionEnd;
    const src = edMode === "photo" ? photoText : freeText;
    const nv = src.slice(0, s) + sym + src.slice(e);
    edMode === "photo" ? setPhotoText(nv) : setFreeText(nv);
    setTimeout(() => { ta.selectionStart = ta.selectionEnd = s + sym.length; ta.focus(); }, 0);
  }, [edMode, freeText, photoText]);

  return {
    edMode, setEdMode,
    freeText, setFreeText,
    structSteps, setStructSteps,
    photoText, setPhotoText,
    photoBusy, setPhotoBusy,
    leftTab, setLeftTab,
    hintLevel, setHintLevel,
    grading, setGrading,
    curResult, setCurResult,
    showSol, setShowSol,
    taRef,
    reset,
    submit,
    insertSym,
    proofText
  };
}

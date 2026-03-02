import { useState } from "react";
import { MODULES } from "./data/modules";
import { useProblemState } from "./hooks/useProblemState";
import { ModuleList } from "./components/layout/ModuleList";
import { ProblemList } from "./components/layout/ProblemList";
import { ProblemView } from "./components/layout/ProblemView";

const C = {
  bg0: "#0d1117",
  bg3: "#21262d",
  text: "#c9d1d9",
};
const sans = "'Segoe UI',system-ui,sans-serif";

export default function App() {
  const [view, setView] = useState("modules"); // "modules" | "problems" | "solve"
  const [selModule, setSelModule] = useState(null);
  const [selProblem, setSelProblem] = useState(null);
  const [results, setResults] = useState({});
  const [xp, setXp] = useState(0);

  const problemState = useProblemState(selProblem, results, setResults, setXp);

  const openModule = m => { setSelModule(m); setView("problems"); };
  const openProblem = p => { 
    setSelProblem(p); 
    problemState.reset(); 
    if (results[p.id]) {
      problemState.setCurResult(results[p.id]);
    }
    setView("solve"); 
  };
  const backToModules = () => { setView("modules"); setSelModule(null); setSelProblem(null); problemState.reset(); };
  const backToProblems = () => { setView("problems"); setSelProblem(null); problemState.reset(); };

  const css = `@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700;800&display=swap');
*{box-sizing:border-box}@keyframes fadeIn{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}
::-webkit-scrollbar{width:4px}::-webkit-scrollbar-thumb{background:${C.bg3};border-radius:2px}textarea::placeholder{color:#484f58}`;

  return (
    <div style={{ minHeight: "100vh", background: C.bg0, color: C.text, fontFamily: sans, display: "flex", flexDirection: "column" }}>
      <style>{css}</style>
      
      {view === "modules" && (
        <ModuleList 
          onModuleSelect={openModule} 
          results={results} 
          xp={xp} 
        />
      )}

      {view === "problems" && (
        <ProblemList 
          module={selModule} 
          onProblemSelect={openProblem} 
          onBack={backToModules} 
          results={results} 
        />
      )}

      {view === "solve" && (
        <ProblemView 
          problem={selProblem} 
          module={selModule} 
          onBack={backToProblems} 
          state={problemState}
        />
      )}
    </div>
  );
}

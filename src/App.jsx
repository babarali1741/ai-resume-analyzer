import { useState } from "react";
import { AlertTriangle } from "lucide-react";
import { ResumeForm } from "./components/ResumeForm.jsx";
import { Scanning } from "./components/Scanning.jsx";
import { Dashboard } from "./components/Dashboard.jsx";
import { analyzeResume } from "./lib/gemini.js";

export default function App() {
  const [stage, setStage] = useState("form");
  const [values, setValues] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (v) => {
    setValues(v);
    setStage("scanning");
    setError(null);
    try {
      const result = await analyzeResume(v);
      setAnalysis(result);
      setStage("result");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
      setStage("error");
    }
  };

  const reset = () => { setStage("form"); setAnalysis(null); setError(null); };

  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute -left-32 top-10 w-96 h-96 rounded-full bg-brand/30 blur-3xl animate-blob" />
      <div className="pointer-events-none absolute -right-24 top-40 w-80 h-80 rounded-full bg-brand-2/30 blur-3xl animate-blob" style={{ animationDelay: "4s" }} />

      <div className="relative">
        {stage === "form" && <ResumeForm onSubmit={handleSubmit} />}
        {stage === "scanning" && <Scanning />}
        {stage === "result" && analysis && values && (
          <Dashboard
            resumeText={values.resumeText}
            jobTitle={values.jobTitle}
            companyName={values.companyName}
            analysis={analysis}
            onReset={reset}
          />
        )}
        {stage === "error" && (
          <div className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center px-4 text-center">
            <div className="rounded-2xl bg-red-500/20 p-3 text-destructive">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <h2 className="mt-4 text-xl font-semibold">Analysis failed</h2>
            <p className="mt-2 text-sm text-muted-foreground">{error}</p>
            <button onClick={reset} className="mt-6 rounded-xl bg-gradient-brand px-5 py-2.5 text-sm font-semibold text-primary-foreground">
              Try again
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

import { useRef, useState } from "react";
import { Briefcase, Building2, FileText, Sparkles, UploadCloud, Wand2 } from "lucide-react";

export function ResumeForm({ onSubmit }) {
  const [values, setValues] = useState({
    companyName: "",
    jobTitle: "",
    jobDescription: "",
    resumeText: "",
  });
  const [dragOver, setDragOver] = useState(false);
  const [fileName, setFileName] = useState(null);
  const fileInputRef = useRef(null);

  const update = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }));

  const readFile = async (file) => {
    setFileName(file.name);
    if (file.type.startsWith("text/") || file.name.endsWith(".txt") || file.name.endsWith(".md")) {
      const text = await file.text();
      setValues((v) => ({ ...v, resumeText: text }));
    }
  };

  const onDrop = async (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) await readFile(file);
  };

  // STRICT CHARACTER LIMIT REMOVED BY BABAR 🚀
  const canSubmit =
    values.companyName.trim() &&
    values.jobTitle.trim() &&
    values.jobDescription.trim() &&
    values.resumeText.trim();

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:py-16">
      <div className="mb-8 text-center animate-fade-up">
        <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs text-muted-foreground">
          <Sparkles className="w-3.5 h-3.5 text-brand" />
          AI-powered ATS optimization
        </div>
        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
          <span className="text-gradient">Resume Radiance</span>
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground sm:text-base">
          Paste your resume and the target role. Get a precise ATS score and strategic
          recommendations from Gemini in seconds.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (canSubmit) onSubmit(values);
        }}
        className="glass-strong rounded-3xl p-6 sm:p-8 animate-fade-up"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field icon={<Building2 className="w-4 h-4" />} label="Company Name">
            <input required value={values.companyName} onChange={update("companyName")} placeholder="Acme Inc." className="input" />
          </Field>
          <Field icon={<Briefcase className="w-4 h-4" />} label="Job Title">
            <input required value={values.jobTitle} onChange={update("jobTitle")} placeholder="Senior Frontend Engineer" className="input" />
          </Field>
        </div>

        <div className="mt-5">
          <Field icon={<FileText className="w-4 h-4" />} label="Job Description">
            <textarea required rows={5} value={values.jobDescription} onChange={update("jobDescription")} placeholder="Paste the full job description here..." className="input resize-y" />
          </Field>
        </div>

        <div className="mt-5">
          <label className="mb-2 flex items-center gap-2 text-sm font-medium">
            <UploadCloud className="w-4 h-4 text-brand" /> Resume
          </label>

          <div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={onDrop}
            onClick={() => fileInputRef.current?.click()}
            className={[
              "group cursor-pointer rounded-2xl border-2 border-dashed p-6 text-center transition-all",
              dragOver ? "border-brand bg-white/5 scale-[1.01]" : "border-white/15 hover:border-brand/60 hover:bg-white/5",
            ].join(" ")}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".txt,.md,text/plain"
              className="hidden"
              onChange={(e) => { const f = e.target.files?.[0]; if (f) readFile(f); }}
            />
            <div className="mx-auto flex w-14 h-14 items-center justify-center rounded-2xl bg-gradient-brand text-primary-foreground animate-float-slow">
              <UploadCloud className="w-7 h-7" />
            </div>
            <p className="mt-3 text-sm">
              <span className="font-medium text-gradient">Drop your resume</span>{" "}
              <span className="text-muted-foreground">or click to browse (.txt)</span>
            </p>
            {fileName && <p className="mt-1 text-xs text-muted-foreground">Loaded: {fileName}</p>}
            <p className="mt-1 text-xs text-muted-foreground">Or paste the full text below.</p>
          </div>

          <textarea required rows={8} value={values.resumeText} onChange={update("resumeText")} placeholder="Paste your full resume text here..." className="input mt-4 resize-y" />
        </div>

        <button
          type="submit"
          disabled={!canSubmit}
          className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-brand px-6 py-3.5 text-base font-semibold text-primary-foreground transition-all hover:scale-[1.01] hover:shadow-glow disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100 cursor-pointer"
        >
          <Wand2 className="w-5 h-5" />
          Evaluate with AI
        </button>
      </form>
    </div>
  );
}

function Field({ icon, label, children }) {
  return (
    <div>
      <label className="mb-2 flex items-center gap-2 text-sm font-medium">
        <span className="text-brand">{icon}</span>
        {label}
      </label>
      {children}
    </div>
  );
}
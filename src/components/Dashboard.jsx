import { useState } from "react";
import {
  ArrowLeft, Check, ChevronDown, FileText, Layout, Lightbulb,
  MessageSquare, Sparkles, Target, TrendingUp, X, Wrench,
} from "lucide-react";

export function Dashboard({ resumeText, jobTitle, companyName, analysis, onReset }) {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3 animate-fade-up">
        <div>
          <button onClick={onReset} className="mb-2 inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-white">
            <ArrowLeft className="w-3.5 h-3.5" /> New analysis
          </button>
          <h1 className="text-2xl font-bold sm:text-3xl">
            <span className="text-gradient">{jobTitle}</span>
            <span className="text-muted-foreground"> · {companyName}</span>
          </h1>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs text-muted-foreground">
          <Sparkles className="w-3.5 h-3.5 text-brand" />
          Analyzed with Gemini 1.5 Flash
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <section className="glass-strong rounded-3xl p-5 sm:p-6 animate-fade-up">
          <div className="mb-4 flex items-center gap-2 text-sm font-medium">
            <FileText className="w-4 h-4 text-brand" /> Resume Preview
          </div>
          <div className="max-h-[70vh] overflow-auto rounded-2xl bg-white/95 p-6 text-sm leading-relaxed text-zinc-800 shadow-inner">
            <pre className="whitespace-pre-wrap font-sans">{resumeText}</pre>
          </div>
        </section>

        <section className="space-y-6 animate-fade-up">
          <ScoreCard score={analysis.overallScore} verdict={analysis.verdict} />
          <KeywordPanel matching={analysis.matchingKeywords} missing={analysis.missingKeywords} />
          <RecommendationsPanel items={analysis.recommendations} />
          <div className="glass-strong overflow-hidden rounded-3xl">
            <Accordion icon={<MessageSquare className="w-4 h-4" />} title="Tone & Style" data={analysis.toneAndStyle} defaultOpen />
            <Accordion icon={<FileText className="w-4 h-4" />} title="Content" data={analysis.content} />
            <Accordion icon={<Layout className="w-4 h-4" />} title="Structure" data={analysis.structure} />
            <Accordion icon={<Wrench className="w-4 h-4" />} title="Skills" data={analysis.skills} />
          </div>
        </section>
      </div>
    </div>
  );
}

function ScoreCard({ score, verdict }) {
  const s = Math.max(0, Math.min(100, Math.round(score)));
  const color = s >= 80 ? "var(--success)" : s >= 60 ? "var(--warning)" : "var(--destructive)";
  const circumference = 2 * Math.PI * 52;
  const offset = circumference - (s / 100) * circumference;

  return (
    <div className="glass-strong flex flex-col items-center gap-4 rounded-3xl p-6 sm:flex-row sm:items-center sm:gap-6">
      <div className="relative w-32 h-32 shrink-0">
        <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
          <circle cx="60" cy="60" r="52" stroke="rgba(255,255,255,0.1)" strokeWidth="10" fill="none" />
          <circle cx="60" cy="60" r="52" stroke={color} strokeWidth="10" strokeLinecap="round" fill="none"
            strokeDasharray={circumference} strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 1.2s ease" }} />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold">{s}</span>
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">ATS Score</span>
        </div>
      </div>
      <div className="text-center sm:text-left">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-1 text-xs text-muted-foreground">
          <TrendingUp className="w-3.5 h-3.5 text-brand" /> Overall Match
        </div>
        <p className="mt-2 text-sm leading-relaxed">{verdict}</p>
      </div>
    </div>
  );
}

function KeywordPanel({ matching, missing }) {
  return (
    <div className="glass-strong grid gap-4 rounded-3xl p-5 sm:grid-cols-2 sm:p-6">
      <div>
        <div className="mb-3 flex items-center gap-2 text-sm font-medium">
          <Target className="w-4 h-4 text-success" /> Matching Keywords
        </div>
        <div className="flex flex-wrap gap-1.5">
          {matching?.length ? matching.map((k) => (
            <span key={k} className="inline-flex items-center gap-1 rounded-full bg-green-500/15 px-2.5 py-1 text-xs text-success">
              <Check className="w-3 h-3" /> {k}
            </span>
          )) : <span className="text-xs text-muted-foreground">None detected</span>}
        </div>
      </div>
      <div>
        <div className="mb-3 flex items-center gap-2 text-sm font-medium">
          <X className="w-4 h-4 text-destructive" /> Missing Keywords
        </div>
        <div className="flex flex-wrap gap-1.5">
          {missing?.length ? missing.map((k) => (
            <span key={k} className="inline-flex items-center gap-1 rounded-full bg-red-500/15 px-2.5 py-1 text-xs text-destructive">{k}</span>
          )) : <span className="text-xs text-muted-foreground">Great coverage!</span>}
        </div>
      </div>
    </div>
  );
}

function RecommendationsPanel({ items }) {
  if (!items?.length) return null;
  return (
    <div className="glass-strong rounded-3xl p-5 sm:p-6">
      <div className="mb-3 flex items-center gap-2 text-sm font-medium">
        <Lightbulb className="w-4 h-4 text-warning" /> Strategic Recommendations
      </div>
      <ul className="space-y-2">
        {items.map((r, i) => (
          <li key={i} className="flex gap-2 text-sm text-muted-foreground">
            <span className="mt-1 w-1.5 h-1.5 shrink-0 rounded-full bg-gradient-brand" />
            <span>{r}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Accordion({ icon, title, data, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const s = Math.max(0, Math.min(100, Math.round(data?.score ?? 0)));
  const tone = s >= 80 ? "text-success" : s >= 60 ? "text-warning" : "text-destructive";

  return (
    <div className="border-b border-white/10 last:border-b-0">
      <button onClick={() => setOpen((o) => !o)} className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition-colors hover:bg-white/5">
        <div className="flex items-center gap-3">
          <span className="rounded-lg bg-white/5 p-2 text-brand">{icon}</span>
          <span className="font-medium">{title}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className={`text-sm font-semibold ${tone}`}>{s}/100</span>
          <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} />
        </div>
      </button>
      {open && data && (
        <div className="space-y-4 px-5 pb-5 animate-fade-up">
          <p className="text-sm text-muted-foreground">{data.summary}</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-success">Strengths</div>
              <ul className="space-y-1.5">
                {data.strengths?.map((s, i) => (
                  <li key={i} className="flex gap-2 text-sm">
                    <Check className="mt-0.5 w-4 h-4 shrink-0 text-success" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-warning">Improvements</div>
              <ul className="space-y-1.5">
                {data.improvements?.map((s, i) => (
                  <li key={i} className="flex gap-2 text-sm">
                    <Lightbulb className="mt-0.5 w-4 h-4 shrink-0 text-warning" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

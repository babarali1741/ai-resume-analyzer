import { FileSearch, ScanLine, Sparkles } from "lucide-react";

export function Scanning() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-4 py-12 animate-fade-up">
      <div className="relative">
        <div className="relative h-[360px] w-[260px] overflow-hidden rounded-2xl glass-strong p-5 shadow-glow">
          <div className="space-y-3">
            <div className="h-3 w-2/3 rounded bg-white/20" />
            <div className="h-2 w-1/2 rounded bg-white/15" />
            <div className="mt-4 space-y-2">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="h-2 rounded bg-white/10" style={{ width: `${60 + ((i * 13) % 35)}%` }} />
              ))}
            </div>
            <div className="mt-4 h-2 w-1/3 rounded bg-white/20" />
            <div className="space-y-2">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-2 rounded bg-white/10" style={{ width: `${50 + ((i * 11) % 40)}%` }} />
              ))}
            </div>
          </div>

          <div
            className="pointer-events-none absolute left-0 right-0 h-1.5 animate-laser"
            style={{
              background: "linear-gradient(90deg, transparent, #a855f7, #38bdf8, transparent)",
              boxShadow: "0 0 24px 6px rgba(168,85,247,0.6)",
            }}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: "repeating-linear-gradient(0deg, transparent 0 6px, rgba(255,255,255,0.04) 6px 7px)" }}
          />
        </div>

        <div className="absolute -left-10 -top-6 animate-float-slow rounded-xl bg-gradient-brand p-2.5 text-primary-foreground shadow-glow">
          <ScanLine className="w-5 h-5" />
        </div>
        <div className="absolute -right-8 top-10 animate-float-slow rounded-xl glass p-2.5 text-brand" style={{ animationDelay: "1s" }}>
          <FileSearch className="w-5 h-5" />
        </div>
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 animate-float-slow rounded-xl glass p-2.5 text-warning" style={{ animationDelay: "1.6s" }}>
          <Sparkles className="w-5 h-5" />
        </div>
      </div>

      <div className="mt-12 text-center">
        <h2 className="text-2xl font-semibold sm:text-3xl">
          <span className="text-gradient">Scanning your resume…</span>
        </h2>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          Gemini is parsing keywords, tone, structure and skills against the job description.
        </p>
        <div className="mx-auto mt-6 flex max-w-xs items-center gap-2 text-xs text-muted-foreground">
          <Dot /> Extracting keywords
          <Dot delay="0.4s" /> Matching skills
          <Dot delay="0.8s" /> Scoring
        </div>
      </div>
    </div>
  );
}

function Dot({ delay = "0s" }) {
  return <span className="inline-block w-1.5 h-1.5 animate-pulse rounded-full bg-brand" style={{ animationDelay: delay }} />;
}

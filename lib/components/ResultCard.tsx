// Reusable card displaying fingerprint match metadata.

import { BookIcon, MicIcon } from "@/lib/components/Icons";
import type { FingerprintMatch } from "@/lib/data";

interface ResultCardProps {
  result: FingerprintMatch;
}

export function ResultCard({ result }: ResultCardProps) {
  return (
    <div className="rounded-xl border border-indigo-500/20 bg-gradient-to-br from-indigo-500/5 via-slate-900 to-slate-800/80 p-5 shadow-lg shadow-indigo-500/5">
      <div className="mb-3 flex items-center gap-2">
        <span className="inline-flex items-center rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-medium text-emerald-400 ring-1 ring-emerald-500/20">
          {Math.round(result.confidence * 100)}% match
        </span>
        <span className="text-xs text-slate-500">on-device fingerprint</span>
      </div>

      <div className="space-y-3">
        <div className="flex items-start gap-3">
          <BookIcon className="mt-0.5 h-5 w-5 shrink-0 text-indigo-400" />
          <div>
            <p className="text-sm text-slate-400">Course</p>
            <p className="text-base font-semibold text-white">{result.courseName}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <MicIcon className="mt-0.5 h-5 w-5 shrink-0 text-indigo-400" />
          <div>
            <p className="text-sm text-slate-400">Professor</p>
            <p className="text-base font-medium text-slate-200">{result.professor}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <svg className="mt-0.5 h-5 w-5 shrink-0 text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <div>
            <p className="text-sm text-slate-400">Date</p>
            <p className="text-base font-medium text-slate-200">{result.date}</p>
          </div>
        </div>

        <div className="mt-1 rounded-lg bg-slate-800/60 p-3 ring-1 ring-white/5">
          <p className="text-xs text-slate-400 mb-1">Transcript snippet</p>
          <p className="text-sm italic text-slate-300 leading-relaxed">
            &ldquo;{result.transcriptChunk}&rdquo;
          </p>
        </div>
      </div>
    </div>
  );
}

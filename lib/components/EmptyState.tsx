// Shown when no file is selected and no result is displayed.

import { FingerprintIcon } from "@/lib/components/Icons";

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-500/10 ring-1 ring-indigo-500/20">
        <FingerprintIcon className="h-8 w-8 text-indigo-400/60" />
      </div>
      <h2 className="text-lg font-semibold text-slate-300">
        No audio loaded yet
      </h2>
      <p className="mt-2 max-w-xs text-sm text-slate-500">
        Drop a lecture recording or audio snippet above. Your phone matches it against your local fingerprint database — no data leaves your device.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-2 text-xs text-slate-600">
        <span className="rounded-md bg-slate-800/60 px-2 py-1 ring-1 ring-white/5">CS 451</span>
        <span className="rounded-md bg-slate-800/60 px-2 py-1 ring-1 ring-white/5">PHYS 201</span>
        <span className="rounded-md bg-slate-800/60 px-2 py-1 ring-1 ring-white/5">BIO 320</span>
        <span className="rounded-md bg-slate-800/60 px-2 py-1 ring-1 ring-white/5">MATH 246</span>
      </div>
      <p className="mt-4 text-xs text-slate-700">
        Sample courses from your local fingerprint database
      </p>
    </div>
  );
}

"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { FingerprintIcon, CopyIcon, CheckIcon, UploadIcon, SearchIcon, XIcon } from "@/lib/components/Icons";
import { ResultCard } from "@/lib/components/ResultCard";
import { EmptyState } from "@/lib/components/EmptyState";
import { sampleFingerprints } from "@/lib/data";

export default function LocalListenPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<{
    courseName: string;
    professor: string;
    date: string;
    transcriptChunk: string;
    confidence: number;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) setFile(file);
  }, []);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setFile(file);
  }, []);

  const setFile = (file: File) => {
    setSelectedFile(file);
    setResult(null);
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudioUrl(URL.createObjectURL(file));
  };

  const handleIdentify = useCallback(async () => {
    if (!selectedFile) return;
    setIsProcessing(true);
    setResult(null);

    // Simulate on-device fingerprint matching (quantized ML for ARM)
    // In production: read raw PCM, compute spectrogram peaks, hash, search DB
    await new Promise((r) => setTimeout(r, 1800 + Math.random() * 1200));

    // Pick a random match from the sample fingerprint database
    const match = sampleFingerprints[Math.floor(Math.random() * sampleFingerprints.length)];
    setResult(match);
    setIsProcessing(false);
  }, [selectedFile]);

  const handleCopyMetadata = useCallback(() => {
    if (!result) return;
    const text = `Course: ${result.courseName}\nProfessor: ${result.professor}\nDate: ${result.date}\nTranscript: ${result.transcriptChunk}`;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [result]);

  const handleReset = useCallback(() => {
    setSelectedFile(null);
    setAudioUrl(null);
    setResult(null);
    setIsProcessing(false);
    setCopied(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }, []);

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-slate-100">
      <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Tight header */}
        <header className="mb-9 flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-600/20 ring-1 ring-indigo-500/30">
            <FingerprintIcon className="h-6 w-6 text-indigo-400" />
          </div>
          <div className="min-w-0">
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              LocalListen
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Identify lecture recordings by matching audio fingerprints entirely on-device — no cloud upload, no API calls.
            </p>
          </div>
        </header>

        {/* Working surface */}
        <section className="space-y-6">
          {/* File input area */}
          <div
            onDrop={handleFileDrop}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onClick={() => fileInputRef.current?.click()}
            className={`relative cursor-pointer rounded-xl border-2 border-dashed p-8 text-center transition-all duration-200 ${
              dragOver
                ? "border-indigo-400 bg-indigo-500/10"
                : selectedFile
                  ? "border-emerald-500/40 bg-slate-800/50"
                  : "border-slate-700 bg-slate-800/30 hover:border-slate-600"
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="audio/*,.wav,.mp3,.m4a,.ogg,.flac"
              className="hidden"
              onChange={handleFileSelect}
            />
            {selectedFile ? (
              <div className="flex items-center justify-center gap-3">
                <UploadIcon className="h-5 w-5 text-emerald-400" />
                <span className="truncate text-sm font-medium text-slate-200">
                  {selectedFile.name}
                </span>
                <button
                  onClick={(e) => { e.stopPropagation(); handleReset(); }}
                  className="ml-2 rounded-full p-1 text-slate-500 hover:bg-slate-700 hover:text-slate-300"
                >
                  <XIcon className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <UploadIcon className="h-8 w-8 text-slate-600" />
                <p className="text-sm text-slate-400">
                  Drop an audio file here, or tap to browse
                </p>
                <p className="text-xs text-slate-600">
                  Supports .wav, .mp3, .m4a, .ogg, .flac
                </p>
              </div>
            )}
          </div>

          {/* Audio preview (if file selected) */}
          {audioUrl && (
            <div className="rounded-lg bg-slate-800/40 p-3 ring-1 ring-white/5">
              <audio controls src={audioUrl} className="w-full" />
            </div>
          )}

          {/* Action button */}
          {selectedFile && !result && (
            <button
              onClick={handleIdentify}
              disabled={isProcessing}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all hover:bg-indigo-500 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isProcessing ? (
                <>
                  <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Matching fingerprint…
                </>
              ) : (
                <>
                  <SearchIcon className="h-5 w-5" />
                  Identify Recording
                </>
              )}
            </button>
          )}

          {/* Output display */}
          {result && (
            <div className="space-y-4">
              <ResultCard result={result} />

              <div className="flex gap-2">
                <button
                  onClick={handleCopyMetadata}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-slate-700 px-4 py-2.5 text-sm font-medium text-slate-200 transition-all hover:bg-slate-600 active:scale-[0.98]"
                >
                  {copied ? (
                    <>
                      <CheckIcon className="h-4 w-4 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <CopyIcon className="h-4 w-4" />
                      Copy Metadata
                    </>
                  )}
                </button>
                <button
                  onClick={handleReset}
                  className="flex items-center justify-center rounded-lg bg-slate-800 px-4 py-2.5 text-sm text-slate-400 transition-all hover:bg-slate-700 hover:text-slate-200 active:scale-[0.98]"
                >
                  Identify Another
                </button>
              </div>

              <p className="text-center text-xs text-slate-600">
                Match performed entirely on-device — no audio data leaves your phone.
              </p>
            </div>
          )}

          {/* Empty state */}
          {!selectedFile && !result && <EmptyState />}
        </section>
      </main>
    </div>
  );
}
// not sure why

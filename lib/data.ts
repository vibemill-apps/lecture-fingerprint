// Local lecture fingerprint database (quantized, on-device).
// In production these would be hashed spectrogram landmarks.
// For the demo we keep a small catalog of sample courses.

export interface FingerprintMatch {
  courseName: string;
  professor: string;
  date: string;
  transcriptChunk: string;
  confidence: number; // 0–1
}

export const sampleFingerprints: FingerprintMatch[] = [
  {
    courseName: "CS 451 — Machine Learning",
    professor: "Dr. Maya Chen",
    date: "2025-02-12",
    transcriptChunk: "…the loss landscape of deep networks is highly non-convex, yet SGD reliably finds minima that generalize well…",
    confidence: 0.94,
  },
  {
    courseName: "PHYS 201 — Quantum Mechanics",
    professor: "Prof. James Okonkwo",
    date: "2025-03-03",
    transcriptChunk: "…solutions to the time-independent Schrödinger equation for the infinite square well produce discrete energy levels…",
    confidence: 0.88,
  },
  {
    courseName: "BIO 320 — Neurobiology",
    professor: "Dr. Sarah Voss",
    date: "2025-01-27",
    transcriptChunk: "…action potentials propagate along the axon via voltage-gated sodium channels opening in a wave…",
    confidence: 0.91,
  },
  {
    courseName: "HIST 211 — Modern European History",
    professor: "Prof. Anders Lindqvist",
    date: "2024-11-14",
    transcriptChunk: "…the Treaty of Versailles imposed harsh reparations on Germany, sowing economic resentment that fueled extremism…",
    confidence: 0.82,
  },
  {
    courseName: "MATH 246 — Differential Equations",
    professor: "Dr. Priya Nair",
    date: "2025-04-01",
    transcriptChunk: "…the characteristic equation method reduces a linear ODE with constant coefficients to an algebraic problem…",
    confidence: 0.96,
  },
  {
    courseName: "ECON 101 — Principles of Microeconomics",
    professor: "Prof. Robert Lin",
    date: "2025-02-19",
    transcriptChunk: "…the demand curve slopes downward because of diminishing marginal utility…",
    confidence: 0.79,
  },
  {
    courseName: "CHEM 301 — Organic Chemistry",
    professor: "Dr. Elena Torres",
    date: "2024-10-08",
    transcriptChunk: "…electrophilic aromatic substitution requires a Lewis acid catalyst to generate the electrophile…",
    confidence: 0.87,
  },
  {
    courseName: "CS 215 — Computer Architecture",
    professor: "Prof. David Osei",
    date: "2025-01-15",
    transcriptChunk: "…the MIPS pipeline has five stages: IF, ID, EX, MEM, WB. Data hazards are resolved with forwarding…",
    confidence: 0.93,
  },
];

// Generate a seed database for building from course catalog (placeholder)
export function generateEmptyDatabase(): { courses: FingerprintMatch[] } {
  return { courses: [] };
}
// fix later
// works
// fix later

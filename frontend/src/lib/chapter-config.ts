export interface ChapterConfig {
  id: string;
  label: string;
  shortLabel: string;
  index: number;
}

export const CHAPTERS: ChapterConfig[] = [
  { id: "landing", label: "The Beginning", shortLabel: "Start", index: 0 },
  { id: "school", label: "School Days", shortLabel: "School", index: 1 },
  { id: "coaching", label: "The Grind", shortLabel: "Coaching", index: 2 },
  { id: "mains", label: "JEE Mains", shortLabel: "Mains", index: 3 },
  { id: "advanced", label: "JEE Advanced", shortLabel: "Advanced", index: 4 },
  { id: "results", label: "Results Day", shortLabel: "Results", index: 5 },
  { id: "college", label: "IIT Dharwad", shortLabel: "College", index: 6 },
  { id: "genesis", label: "Genesis 2.0", shortLabel: "Genesis", index: 7 },
];

export const GENESIS_EVENT = {
  name: "Genesis 2.0",
  tagline: "The journey was the exam. This is the celebration.",
  date: "2026-09-15T18:00:00+05:30", // Placeholder — update with real date
  venue: "IIT Dharwad Amphitheatre",
  dressCode: "Neon Noir — Dress in black with neon accents",
  registrationUrl: "#register", // Placeholder — update with real URL
  description:
    "IIT Dharwad's premier freshers' party. A night of music, dance, and celebration.",
};

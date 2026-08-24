"use client";

import { CHAPTERS } from "@/lib/chapter-config";
import { useScrollProgress } from "@/hooks/useScrollProgress";

export default function ProgressIndicator() {
  const { activeChapter } = useScrollProgress();

  const scrollToChapter = (index: number) => {
    const sections = document.querySelectorAll("[data-chapter]");
    if (sections[index]) {
      sections[index].scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="progress-track" aria-label="Journey progress">
      {CHAPTERS.map((ch, i) => (
        <div key={ch.id} className="flex flex-col items-center">
          <button
            onClick={() => scrollToChapter(i)}
            className={`progress-dot ${
              i === activeChapter ? "active" : i < activeChapter ? "passed" : ""
            }`}
            aria-label={`Navigate to ${ch.label}`}
            title={ch.label}
          >
            <span className="progress-label">{ch.shortLabel}</span>
          </button>
          {i < CHAPTERS.length - 1 && (
            <div
              className={`progress-line ${i < activeChapter ? "active" : ""}`}
            />
          )}
        </div>
      ))}
    </div>
  );
}

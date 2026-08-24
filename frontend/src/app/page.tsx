"use client";

import dynamic from "next/dynamic";

// Dynamic imports for code splitting — each chapter loads on demand
const Chapter0Landing = dynamic(() => import("@/components/chapters/Chapter0Landing"), { ssr: false });
const Chapter1School = dynamic(() => import("@/components/chapters/Chapter1School"), { ssr: false });
const Chapter2Coaching = dynamic(() => import("@/components/chapters/Chapter2Coaching"), { ssr: false });
const Chapter3Mains = dynamic(() => import("@/components/chapters/Chapter3Mains"), { ssr: false });
const Chapter4Advanced = dynamic(() => import("@/components/chapters/Chapter4Advanced"), { ssr: false });
const Chapter5Results = dynamic(() => import("@/components/chapters/Chapter5Results"), { ssr: false });
const Chapter6College = dynamic(() => import("@/components/chapters/Chapter6College"), { ssr: false });
const Chapter7Genesis = dynamic(() => import("@/components/chapters/Chapter7Genesis"), { ssr: false });
const ProgressIndicator = dynamic(() => import("@/components/journey/ProgressIndicator"), { ssr: false });

export default function Home() {
  return (
    <main className="relative">
      <ProgressIndicator />
      <Chapter0Landing />
      <Chapter1School />
      <Chapter2Coaching />
      <Chapter3Mains />
      <Chapter4Advanced />
      <Chapter5Results />
      <Chapter6College />
      <Chapter7Genesis />
    </main>
  );
}

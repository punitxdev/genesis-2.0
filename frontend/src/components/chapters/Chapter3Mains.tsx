"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap-setup";

// Deterministic array to simulate realistic exam responses (Green, Red, Purple)
// 60% Answered, 25% Not Answered, 15% Marked for Review
const PRE_DETERMINED_STATUS = Array.from({ length: 90 }, (_, i) => {
  // Use a pseudo-random seed based on index to keep it consistent across renders
  const seed = (i * 137) % 100;
  if (seed < 60) return "answered";
  if (seed < 85) return "not_answered";
  return "review";
});

export default function Chapter3Mains() {
  const sectionRef = useRef<HTMLElement>(null);
  const examContainerRef = useRef<HTMLDivElement>(null);
  const timerTextRef = useRef<HTMLSpanElement>(null);
  const questionPaletteRef = useRef<HTMLDivElement>(null);
  const thoughtTextRef = useRef<HTMLParagraphElement>(null);
  const submitModalRef = useRef<HTMLDivElement>(null);
  const heartbeatAudioRef = useRef<HTMLAudioElement | null>(null);

  const hasLockedAtEndRef = useRef(false);

  useEffect(() => {
    // We create a dummy audio context for the heartbeat, though we won't actually play sound 
    // unless user interacted, we can simulate the "stress" purely visually with red vignette.
    
    const ctx = gsap.context(() => {
      // 1. Initial fade-in of the CBT (Computer Based Test) screen
      gsap.fromTo(examContainerRef.current,
        { opacity: 0, scale: 0.95, filter: "blur(10px)" },
        { 
          opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.5, ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 60%" }
        }
      );

      // 2. The core Exam Scroll Logic (Scrubbable forwards and backwards)
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=3500", // 3.5k pixels of sheer panic
        pin: true,
        scrub: 1, // Allows smooth forward and backward scrolling
        onEnter: () => {
          if (submitModalRef.current) gsap.set(submitModalRef.current, { opacity: 0, scale: 0.8, pointerEvents: "none" });
        },
        onLeaveBack: () => {
          if (submitModalRef.current) gsap.set(submitModalRef.current, { opacity: 0, scale: 0.8, pointerEvents: "none" });
        },
        onUpdate: (self) => {
          if (!self.isActive) return;

          const progress = self.progress;

          // Timer Math (180 mins)
          const totalSeconds = 180 * 60;
          const remaining = Math.max(0, Math.floor(totalSeconds * (1 - progress)));
          const hrs = Math.floor(remaining / 3600);
          const mins = Math.floor((remaining % 3600) / 60);
          const secs = remaining % 60;
          
          if (timerTextRef.current) {
            timerTextRef.current.textContent = `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
            
            // Urgency effects
            if (progress > 0.9) {
              timerTextRef.current.style.color = "#EF4444"; // Red
              gsap.to(timerTextRef.current, { x: () => Math.random() * 2 - 1, duration: 0.05, repeat: 1 });
            } else {
              timerTextRef.current.style.color = "#374151"; // Dark gray in real NTA
            }
          }

          // Question Palette Logic
          const attemptedCount = Math.floor(progress * 90);
          if (questionPaletteRef.current) {
            const boxes = questionPaletteRef.current.querySelectorAll('.q-box');
            boxes.forEach((box, index) => {
              const el = box as HTMLElement;
              if (index < attemptedCount) {
                // Apply predetermined status
                const status = PRE_DETERMINED_STATUS[index];
                if (el.dataset.currentStatus !== status) {
                  el.dataset.currentStatus = status;
                  if (status === "answered") {
                    el.style.backgroundColor = "#22C55E";
                    el.style.color = "white";
                    el.style.borderColor = "#16A34A";
                  } else if (status === "not_answered") {
                    el.style.backgroundColor = "#EF4444";
                    el.style.color = "white";
                    el.style.borderColor = "#DC2626";
                  } else if (status === "review") {
                    el.style.backgroundColor = "#A855F7";
                    el.style.color = "white";
                    el.style.borderColor = "#9333EA";
                  }
                  gsap.fromTo(el, { scale: 1.2 }, { scale: 1, duration: 0.2 });
                }
              } else {
                // Not visited yet
                if (el.dataset.currentStatus !== "not_visited") {
                  el.dataset.currentStatus = "not_visited";
                  el.style.backgroundColor = "#F3F4F6";
                  el.style.color = "#374151";
                  el.style.borderColor = "#D1D5DB";
                }
              }
            });
          }

          // Internal Monologue / Emotional Narrative
          if (thoughtTextRef.current) {
            if (progress < 0.1) {
              thoughtTextRef.current.innerHTML = "Physics first. Keep calm. <br/> Just use dimensional analysis if stuck.";
            } else if (progress < 0.3) {
              thoughtTextRef.current.innerHTML = "Why is this rotational mechanics question taking 10 minutes? <br/> Skip. Next. Skip. Save & Next.";
            } else if (progress < 0.5) {
              thoughtTextRef.current.innerHTML = "Chemistry. Inorganic is a lifesaver. <br/> Do I remember the exceptions in p-block?";
            } else if (progress < 0.7) {
              thoughtTextRef.current.innerHTML = "Math. The calculations are so lengthy. <br/> I need 40 more marks. Just 10 more questions.";
            } else if (progress < 0.9) {
              thoughtTextRef.current.innerHTML = "Time is flying. <br/> Should I guess the purple ones? <br/> Negative marking... no, don't risk it.";
            } else if (progress < 0.99) {
              thoughtTextRef.current.innerHTML = "<span class='text-red-600 font-bold'>PANIC.</span> <br/> 5 minutes left. Click anything. Just save the marked for review ones!";
            } else {
              thoughtTextRef.current.innerHTML = "";
            }
          }

          // Final Submit Modal & 1-Second Dramatic Lock
          if (progress > 0.99 && submitModalRef.current) {
            if (submitModalRef.current.style.opacity !== "1") {
              gsap.to(submitModalRef.current, { opacity: 1, scale: 1, pointerEvents: "auto", duration: 0.3, ease: "back.out(1.5)" });
              gsap.fromTo(".flash-overlay", { opacity: 1 }, { opacity: 0, duration: 1 });

              // Lock scroll for 1 second when exam finishes
              if (!hasLockedAtEndRef.current) {
                hasLockedAtEndRef.current = true;
                document.body.style.overflow = "hidden";
                setTimeout(() => {
                  document.body.style.overflow = "";
                }, 1000);
              }
            }
          } else if (progress <= 0.95 && submitModalRef.current) {
             gsap.to(submitModalRef.current, { opacity: 0, scale: 0.8, pointerEvents: "none", duration: 0.2 });
             hasLockedAtEndRef.current = false;
          }

          // Red Vignette pulsing near the end
          if (progress > 0.85) {
            const intensity = (progress - 0.85) / 0.15;
            gsap.set(".stress-vignette", { opacity: intensity * 0.5 });
          } else {
            gsap.set(".stress-vignette", { opacity: 0 });
          }
        },
      });

    }, sectionRef);
    return () => {
      document.body.style.overflow = "";
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} data-chapter="mains" className="chapter-section relative w-full overflow-hidden bg-white" style={{ background: "#FFFFFF" }}>
      
      {/* Clean Cinematic Header outside the pinned container */}
      <div className="w-full pt-16 pb-12 px-4 flex flex-col items-center justify-center relative">
        {/* Decorative background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[200px] bg-blue-500/5 rounded-full blur-[80px] pointer-events-none"></div>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[10px] font-mono font-bold uppercase tracking-[0.2em] mb-6 z-10">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
          Phase III &bull; Execution
        </div>
        
        <h2 className="text-4xl md:text-6xl font-display font-black text-gray-900 mb-6 tracking-tighter text-center relative z-10 uppercase">
          JEE Main: <span className="text-blue-700">Battle Arena</span>
        </h2>

        <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full mb-6 z-10"></div>

        <div className="max-w-2xl text-center px-4 z-10">
          <p className="text-gray-500 font-serif italic text-base md:text-xl leading-relaxed relative z-10">
            "All the coaching, all the sacrifices... it all boils down to a 15-inch LCD screen, a cheap plastic mouse, and 180 minutes of absolute terror."
          </p>
        </div>
      </div>

      <div className="flex justify-center w-full px-3 md:px-8 pb-12 pt-4 relative z-10">
        
        {/* The Realistic CBT Interface Wrapper (ORIGINAL NTA JEE LIGHT THEME) */}
        <div ref={examContainerRef} className="w-full max-w-6xl bg-white rounded-lg overflow-hidden shadow-2xl relative border border-gray-300 flex flex-col" style={{ height: "80vh", minHeight: "650px", boxShadow: "0 20px 50px -10px rgba(0, 0, 0, 0.18)" }}>
          
          {/* Stress Vignette */}
          <div className="stress-vignette absolute inset-0 pointer-events-none z-50 opacity-0" style={{ boxShadow: "inset 0 0 100px 20px rgba(239,68,68,1)" }}></div>
          {/* Flash Overlay */}
          <div className="flash-overlay absolute inset-0 bg-white pointer-events-none z-50 opacity-0"></div>

          {/* Header - NTA Style */}
          <div className="bg-[#1E40AF] text-white px-4 md:px-6 py-2 flex justify-between items-center border-b-4 border-blue-400 shrink-0 h-[64px]">
            <div className="flex items-center gap-3 md:gap-4">
              <div className="hidden md:flex w-9 h-9 bg-white/20 rounded items-center justify-center font-extrabold text-xs tracking-wider">NTA</div>
              <div>
                <h1 className="font-bold text-sm md:text-lg tracking-wide">JEE (Main) 2025</h1>
                <p className="text-[10px] md:text-xs opacity-80 font-medium">B.E/B.Tech Paper 1</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-[10px] md:text-xs opacity-80 uppercase tracking-wider font-medium">Time Left</p>
                <p ref={timerTextRef} className="font-bold text-base md:text-xl font-mono tracking-wider bg-white px-2.5 py-0.5 rounded text-gray-800 shadow-inner border border-gray-300">180:00</p>
              </div>
              <div className="w-12 h-12 bg-gray-200 rounded border border-gray-300 overflow-hidden hidden md:flex items-center justify-center shrink-0">
                <span className="text-[7px] text-gray-500 font-bold text-center leading-tight">CANDIDATE<br/>PHOTO</span>
              </div>
            </div>
          </div>

          <div className="flex flex-1 overflow-hidden">
            
            {/* Left Panel - Question Area */}
            <div className="flex-1 border-r border-gray-300 flex flex-col bg-gray-50 relative overflow-hidden">
              
              {/* Question Header */}
              <div className="bg-gray-100 px-4 py-2.5 border-b border-gray-300 flex justify-between items-center shrink-0">
                <span className="font-bold text-xs md:text-sm text-gray-700">Question Status & Monologue</span>
                <span className="text-xs text-blue-600 cursor-not-allowed font-semibold hover:underline">View In: English ▼</span>
              </div>

              {/* Question Content (The Monologue) */}
              <div className="flex-1 p-6 md:p-12 overflow-y-auto flex flex-col justify-center items-center relative bg-white min-h-[300px]">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none select-none">
                  <span className="text-[120px] md:text-[180px] font-black text-gray-900 tracking-tighter">NTA</span>
                </div>
                
                <p ref={thoughtTextRef} className="text-lg md:text-2xl font-serif text-gray-800 text-center leading-relaxed max-w-2xl px-4 z-10" style={{ textShadow: "0 1px 2px rgba(0,0,0,0.05)" }}>
                  Waiting for exam to start...
                </p>
              </div>

              {/* Bottom Buttons - Authentic NTA Style */}
              <div className="bg-gray-100 px-3 md:px-4 py-4 border-t border-gray-300 flex flex-wrap items-center gap-2 md:gap-3 shrink-0 mt-auto shadow-[0_-2px_10px_rgba(0,0,0,0.02)] relative z-20 min-h-[70px]">
                <button className="px-3 md:px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-xs font-bold rounded shadow-sm transition-colors whitespace-nowrap">Save & Next</button>
                <button className="px-3 md:px-4 py-2 bg-white hover:bg-gray-50 text-gray-700 text-xs font-bold rounded border border-gray-300 shadow-sm transition-colors whitespace-nowrap">Clear</button>
                <button className="px-3 md:px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold rounded shadow-sm transition-colors whitespace-nowrap">Save & Mark for Review</button>
                <button className="px-3 md:px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded shadow-sm transition-colors ml-auto hidden lg:block whitespace-nowrap">Mark for Review & Next</button>
              </div>
            </div>

            {/* Right Panel - Palette */}
            <div className="w-[160px] md:w-[300px] bg-white flex flex-col shrink-0 border-l border-gray-300 overflow-hidden">
              
              {/* Profile Info */}
              <div className="p-3 border-b border-gray-300 hidden md:flex items-center gap-3 bg-gray-50 shrink-0">
                <div className="w-10 h-10 bg-gray-200 border border-gray-300 rounded-full flex items-center justify-center text-[10px] text-gray-500 font-bold shrink-0">Photo</div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-gray-800 truncate">Candidate Name</p>
                  <p className="text-[10px] text-gray-500 truncate">Physics, Chem, Math</p>
                </div>
              </div>

              {/* Palette Legend */}
              <div className="p-3 border-b border-gray-300 bg-gray-100 hidden md:flex flex-col gap-2.5 text-[10px] text-gray-700 font-medium shrink-0">
                <div className="flex items-center gap-2"><div className="w-5 h-5 bg-[#22C55E] text-white flex items-center justify-center rounded-sm font-bold text-[10px]">1</div> Answered</div>
                <div className="flex items-center gap-2"><div className="w-5 h-5 bg-[#EF4444] text-white flex items-center justify-center rounded-sm font-bold text-[10px]">2</div> Not Answered</div>
                <div className="flex items-center gap-2"><div className="w-5 h-5 bg-[#F3F4F6] border border-gray-300 text-gray-600 flex items-center justify-center rounded-sm font-bold text-[10px]">3</div> Not Visited</div>
                <div className="flex items-center gap-2"><div className="w-5 h-5 bg-[#A855F7] text-white flex items-center justify-center rounded-sm font-bold text-[10px]">4</div> Marked</div>
              </div>

              {/* The Grid */}
              <div className="p-3 overflow-y-auto flex-1 bg-[#F8FAFC]">
                <h3 className="text-[11px] font-bold text-blue-900 mb-2 px-1 tracking-wider uppercase">Physics</h3>
                <div ref={questionPaletteRef} className="grid grid-cols-5 md:grid-cols-5 lg:grid-cols-10 gap-1.5 content-start">
                  {[...Array(90)].map((_, i) => {
                    // Inject sub-headers for Chem and Math
                    const isChem = i === 30;
                    const isMath = i === 60;
                    return (
                      <div key={i} className="relative contents">
                        {isChem && <div className="col-span-5 md:col-span-10 text-[11px] font-bold text-blue-900 mt-3 mb-1.5 px-1 tracking-wider uppercase">Chemistry</div>}
                        {isMath && <div className="col-span-5 md:col-span-10 text-[11px] font-bold text-blue-900 mt-3 mb-1.5 px-1 tracking-wider uppercase">Mathematics</div>}
                        <div 
                          className="q-box w-full h-5 md:h-6 bg-[#F3F4F6] border border-[#D1D5DB] text-[#374151] flex flex-col items-center justify-center text-[8px] md:text-[10px] font-bold rounded-sm shadow-sm relative overflow-hidden transition-all"
                          data-current-status="not_visited"
                        >
                          {/* Top cutoff NTA style styling */}
                          <div className="absolute top-0 left-0 w-full h-[2px] bg-black/10"></div>
                          {i + 1}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              
              <div className="p-2.5 border-t border-gray-300 bg-gray-100 flex justify-center shrink-0">
                <button className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded shadow-sm transition-colors">Submit Exam</button>
              </div>

            </div>

          </div>

          {/* Submission Modal Overlay (Triggered at End) */}
          <div ref={submitModalRef} className="absolute inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 opacity-0 pointer-events-none">
            <div className="bg-white rounded-lg shadow-2xl max-w-md w-full border-t-8 border-blue-600 overflow-hidden">
              <div className="p-6 md:p-8 text-center">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Exam Submitted Successfully</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  Your responses for JEE (Main) 2025 have been recorded. <br/>
                  The 3 hours are over. <br/>
                  The anxiety, however, has just begun.
                </p>
                <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-md hover:bg-blue-700 shadow-md transition-colors text-sm">
                  Return to Dashboard
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

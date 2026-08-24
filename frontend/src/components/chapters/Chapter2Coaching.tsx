"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap-setup";

// Helper for circular positioning
const getX = (angle: number, dist: number) => Math.cos((angle * Math.PI) / 180) * dist;
const getY = (angle: number, dist: number) => Math.sin((angle * Math.PI) / 180) * dist;

const SACRIFICES = [
  { text: "8 Hours Sleep", angle: 30, dist: 350 },
  { text: "Weekends", angle: 90, dist: 450 },
  { text: "Hobbies", angle: 150, dist: 320 },
  { text: "Social Life", angle: 210, dist: 400 },
  { text: "Free Time", angle: 270, dist: 480 },
  { text: "Peace of Mind", angle: 330, dist: 380 },
];

const GAINS = [
  { text: "HC VERMA VOL 1", angle: 345, dist: 600 },
  { text: "MOCK TEST #42", angle: 75, dist: 450 },
  { text: "IRODOV", angle: 150, dist: 500 },
  { text: "DPP #108", angle: 210, dist: 500 },
  { text: "INFINITE BACKLOG", angle: 285, dist: 450 },
];

export default function Chapter2Coaching() {
  const sectionRef = useRef<HTMLElement>(null);
  const diskRef = useRef<HTMLDivElement>(null);
  const blackHoleRef = useRef<HTMLDivElement>(null);
  const daysRef = useRef<HTMLSpanElement>(null);
  const pressureRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background continuous spins
      gsap.to(".spin-slow", { rotation: 360, duration: 40, repeat: -1, ease: "none" });
      gsap.to(".spin-normal", { rotation: 360, duration: 25, repeat: -1, ease: "none" });
      gsap.to(".spin-reverse", { rotation: -360, duration: 30, repeat: -1, ease: "none" });
      gsap.to(".spin-fast", { rotation: 360, duration: 15, repeat: -1, ease: "none" });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=4000", // Long scroll for extremely smooth sequencing
          pin: true,
          scrub: 1.5,
          onUpdate: (self) => {
            // HUD Updates
            if (daysRef.current) daysRef.current.textContent = String(Math.floor(self.progress * 730));
            if (pressureRef.current) {
              const pressure = Math.floor(self.progress * 100);
              pressureRef.current.textContent = String(pressure) + "%";
              if (pressure > 85) pressureRef.current.style.color = "#EF4444";
              else if (pressure > 60) pressureRef.current.style.color = "#F97316";
              else pressureRef.current.style.color = "#FBBF24";
            }
            
            // Accretion disk tilts up slightly as we fall in
            if (diskRef.current) {
              const tilt = 85 - self.progress * 25;
              const scale = 1 + self.progress * 1.2;
              diskRef.current.style.transform = `translate(-50%, -50%) rotateX(${tilt}deg) scale(${scale})`;
            }
          }
        }
      });

      // 1. Enter the Void
      tl.to(".title-sequence", { opacity: 0, scale: 1.2, duration: 1, ease: "power2.inOut" }, 0);
      tl.fromTo(blackHoleRef.current, { scale: 0 }, { scale: 1, opacity: 1, duration: 1.5, ease: "power2.out" }, 0.2);
      tl.fromTo(".accretion-disk", { opacity: 0 }, { opacity: 1, duration: 1.5, ease: "power2.out" }, 0.2);

      // 2. The Sucking (Lovely goes inside)
      // Wrapper rotates for spiral effect
      tl.to(".sacrifice-wrapper", { rotation: 360, duration: 3.5, ease: "power1.inOut" }, 1);
      
      // Items get pulled to exact center (0,0) smoothly
      tl.to(".sacrifice-item", {
        x: 0, 
        y: 0,
        scale: 0,
        opacity: 0,
        duration: 2.5,
        stagger: 0.2, // Beautifully staggered one by one
        ease: "power2.in"
      }, 1.2);

      // 3. The Pulse (Digesting)
      tl.to(blackHoleRef.current, { 
        scale: 1.25, 
        boxShadow: "0 0 0 2px rgba(255,255,255,0.2), 0 0 150px 80px rgba(245, 158, 11, 0.6)", 
        duration: 0.8, 
        ease: "sine.inOut" 
      }, "+=0.2");
      tl.to(blackHoleRef.current, { scale: 1, duration: 0.6, ease: "sine.inOut" });

      // 4. The Ejection (Unusual things come out with Blackhole Effect)
      tl.fromTo(".gain-item", 
        { 
          x: 0, 
          y: 0, 
          scale: 0, 
          scaleY: 6, // Extreme vertical stretch (Spaghettification)
          scaleX: 0.1, // Extreme horizontal squash
          opacity: 0, 
          rotation: -720, // Spin wildly
          filter: "blur(20px) contrast(200%) hue-rotate(90deg)" // Gravitational distortion
        },
        {
          x: (i, el) => getX(Number(el.dataset.angle), Number(el.dataset.dist)),
          y: (i, el) => getY(Number(el.dataset.angle), Number(el.dataset.dist)),
          scale: (i) => 1 + (i % 2) * 0.3,
          scaleY: (i) => 1 + (i % 2) * 0.3,
          scaleX: (i) => 1 + (i % 2) * 0.3,
          opacity: 1,
          rotation: (i) => (i % 2 === 0 ? 15 : -15),
          filter: "blur(0px) contrast(100%) hue-rotate(0deg)",
          duration: 2.5,
          stagger: 0.3, // Shoot out one by one
          ease: "expo.out" // Explosive escape velocity
        },
        "+=0.2"
      );

      // Expansion of space (letter-spacing explosion)
      tl.fromTo(".gain-item span",
        { letterSpacing: "-15px" },
        { letterSpacing: "normal", duration: 2.5, stagger: 0.3, ease: "expo.out" },
        "<"
      );

      // 5. Final descent: Event horizon expands to consume the screen
      tl.to(blackHoleRef.current, {
        scale: 40,
        opacity: 1,
        duration: 2.5,
        ease: "power3.in"
      }, "+=1.5");
      
      tl.to(".accretion-disk", { scale: 0, opacity: 0, duration: 1.5, ease: "power3.in" }, "<");
      tl.to(".gain-item", { scale: 4, opacity: 0, duration: 1.5, ease: "power2.in" }, "<0.2");

    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section data-chapter="coaching" className="chapter-section relative w-full overflow-hidden" style={{ background: "#030305" }}>
      <div ref={sectionRef} className="relative w-full min-h-screen font-sans text-white">

        {/* =========================================
            HUD (Heads Up Display) - Ultra Clean
            ========================================= */}
        {/* Top Left */}
        <div className="absolute top-8 left-8 md:top-12 md:left-12 flex flex-col z-40 mix-blend-screen pointer-events-none border-l border-t border-amber-500/20 pt-3 pl-4">
          <div className="text-[9px] text-amber-400/50 uppercase tracking-[0.3em] mb-1">System State</div>
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></div>
            <span className="font-mono text-xs md:text-sm tracking-[0.2em] text-amber-100">COACHING_VOID_ACTIVE</span>
          </div>
        </div>

        {/* Top Right */}
        <div className="absolute top-8 right-8 md:top-12 md:right-12 flex flex-col items-end z-40 mix-blend-screen pointer-events-none border-r border-t border-amber-500/20 pt-3 pr-4 text-right">
          <div className="text-[9px] text-amber-400/50 uppercase tracking-[0.3em] mb-1">Pressure Gauge</div>
          <span ref={pressureRef} className="font-mono text-xl tracking-widest text-amber-400 transition-colors duration-300">0%</span>
        </div>

        {/* Bottom Left */}
        <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 flex flex-col z-40 mix-blend-screen pointer-events-none border-l border-b border-amber-500/20 pb-3 pl-4">
          <div className="text-[9px] text-amber-400/50 uppercase tracking-[0.3em] mb-1">Environment</div>
          <span className="font-mono text-xs text-white/60 tracking-widest">ISOLATION: MAX</span>
        </div>

        {/* Bottom Right */}
        <div className="absolute bottom-8 right-8 md:bottom-12 md:right-12 flex flex-col items-end z-40 mix-blend-screen pointer-events-none border-r border-b border-amber-500/20 pb-3 pr-4 text-right">
          <div className="text-[9px] text-amber-400/50 uppercase tracking-[0.3em] mb-1">Time Dilation Exposure</div>
          <div className="font-mono font-light text-4xl md:text-5xl text-white tracking-tighter">
            T-<span ref={daysRef} className="font-medium">0</span>
          </div>
        </div>


        {/* =========================================
            CENTRAL SINGULARITY (THE BLACK HOLE)
            ========================================= */}
        
        {/* The Accretion Disk (Tilted 3D Rings) */}
        <div ref={diskRef} className="accretion-disk absolute top-1/2 left-1/2 z-20 opacity-0 pointer-events-none" style={{ transform: "translate(-50%, -50%) rotateX(85deg)" }}>
          {/* Core Glow Ring */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] md:w-[450px] md:h-[450px] rounded-full"
               style={{ boxShadow: "0 0 120px 40px rgba(245, 158, 11, 0.15), inset 0 0 60px 20px rgba(245, 158, 11, 0.2)" }} />

          {/* Bright Inner Accretion Layer */}
          <div className="spin-fast absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] md:w-[600px] md:h-[600px] rounded-full mix-blend-screen" 
               style={{ background: "conic-gradient(from 0deg, transparent, rgba(255,255,255,0.9), rgba(251, 146, 60, 0.9), transparent, rgba(255,255,255,0.9), rgba(251, 146, 60, 0.9), transparent)" }} />
          
          {/* Wide Outer Accretion Layer */}
          <div className="spin-reverse absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] md:w-[900px] md:h-[900px] rounded-full mix-blend-screen opacity-60" 
               style={{ background: "conic-gradient(from 180deg, transparent, rgba(245, 158, 11, 0.4), transparent, rgba(249, 115, 22, 0.5), transparent)" }} />

          {/* Grid/Dashed structural ring */}
          <div className="spin-slow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[850px] md:w-[1100px] md:h-[1100px] rounded-full border border-dashed border-orange-500/20" />
        </div>

        {/* The Event Horizon (Pitch Black Center) */}
        <div ref={blackHoleRef} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black rounded-full z-30 opacity-0 pointer-events-none"
             style={{ 
               width: "200px", height: "200px",
               boxShadow: "0 0 0 1px rgba(255,255,255,0.05), 0 0 80px 20px rgba(245, 158, 11, 0.3)" 
             }}>
        </div>


        {/* =========================================
            THE SACRIFICES (LOVELY GOES INSIDE)
            ========================================= */}
        <div className="sacrifice-wrapper absolute top-1/2 left-1/2 w-full h-full -translate-x-1/2 -translate-y-1/2 pointer-events-none z-40">
          {SACRIFICES.map((item, i) => (
            <div key={i} className="sacrifice-item absolute top-1/2 left-1/2"
                 style={{ 
                   transform: `translate(-50%, -50%) translate(${getX(item.angle, item.dist)}px, ${getY(item.angle, item.dist)}px)`
                 }}>
              <span className="text-xl md:text-3xl font-serif italic text-white/50 whitespace-nowrap blur-[1px]">
                {item.text}
              </span>
            </div>
          ))}
        </div>

        {/* =========================================
            THE GAINS (UNUSUAL THINGS COME OUT)
            ========================================= */}
        <div className="absolute top-1/2 left-1/2 w-full h-full -translate-x-1/2 -translate-y-1/2 pointer-events-none z-50">
          {GAINS.map((item, i) => (
            <div key={i} className="gain-item absolute top-1/2 left-1/2 opacity-0"
                 data-angle={item.angle} data-dist={item.dist}
                 style={{ transform: "translate(-50%, -50%)" }}>
              <span className="text-3xl md:text-5xl font-serif italic whitespace-nowrap text-white/50">
                {item.text}
              </span>
            </div>
          ))}
        </div>


        {/* =========================================
            INITIAL TITLE SEQUENCE
            ========================================= */}
        <div className="title-sequence absolute inset-0 flex flex-col items-center justify-center z-50 pointer-events-none text-center">
          <div className="overflow-hidden mb-6">
            <span className="text-xs text-amber-500 tracking-[0.4em] uppercase block opacity-80">Phase II</span>
          </div>
          <h2 className="heading-display text-7xl md:text-9xl font-light tracking-tighter text-white uppercase"
              style={{ textShadow: "0 20px 50px rgba(0,0,0,0.5)" }}>
            The Grind
          </h2>
          <p className="mt-8 text-lg md:text-xl font-serif italic text-white/50 tracking-wide">
            Welcome to the Singularity.
          </p>
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-40 animate-pulse">
            <span className="text-[10px] uppercase tracking-[0.2em] mb-3">Initiate Sequence</span>
            <div className="w-[1px] h-16 bg-gradient-to-b from-white to-transparent"></div>
          </div>
        </div>

      </div>
    </section>
  );
}

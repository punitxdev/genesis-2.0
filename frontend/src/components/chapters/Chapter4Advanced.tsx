"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap-setup";

export default function Chapter4Advanced() {
  const sectionRef = useRef<HTMLElement>(null);
  const mountainContainerRef = useRef<HTMLDivElement>(null);
  const climberRef = useRef<HTMLDivElement>(null);
  const stormRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const elements = sectionRef.current?.querySelectorAll(".reveal-item");
      if (elements) {
        gsap.fromTo(elements, { opacity: 0, y: 50 }, {
          opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 60%", toggleActions: "play none none reverse" },
        });
      }

      // Parallax mountain effect
      gsap.to(".mountain-far", {
        y: -100, ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: true }
      });
      gsap.to(".mountain-mid", {
        y: -250, ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: true }
      });

      // Pinned mountain climb sequence
      ScrollTrigger.create({
        trigger: mountainContainerRef.current,
        start: "top top",
        end: "+=1500",
        pin: true,
        scrub: 1,
        onUpdate: (self) => {
          const p = self.progress;

          // Climber ascends and gets smaller/fainter near top
          if (climberRef.current) {
            const startY = 400;
            const endY = 50;
            const currentY = startY - (startY - endY) * p;
            const wobble = Math.sin(p * Math.PI * 12) * 4;
            const scale = 1 - (p * 0.4);
            climberRef.current.style.transform = `translate(-50%, ${currentY}px) translateX(${wobble}px) scale(${scale})`;
            climberRef.current.style.opacity = String(1 - p * 0.2);
          }

          // Storm intensifies dramatically
          if (stormRef.current) {
            stormRef.current.style.opacity = String(Math.pow(p, 1.5));
            const bgDarkness = Math.floor(10 - p * 10);
            if (sectionRef.current) sectionRef.current.style.backgroundColor = `rgb(${bgDarkness}, ${bgDarkness}, ${bgDarkness + 8})`;
          }

          // Aggressive Lightning
          const flash = sectionRef.current?.querySelector(".lightning-flash") as HTMLElement;
          if (flash) {
            // Flash points at specific progress milestones
            const shouldFlash = (p > 0.45 && p < 0.47) || (p > 0.65 && p < 0.68) || (p > 0.85 && p < 0.89);
            const intensity = p > 0.8 ? "0.8" : p > 0.6 ? "0.5" : "0.3";
            flash.style.opacity = shouldFlash ? intensity : "0";
            if (shouldFlash) {
              flash.style.mixBlendMode = "overlay";
            }
          }

          // Glitching HUD near top
          if (hudRef.current) {
            if (p > 0.8) {
               hudRef.current.style.transform = `translate(${Math.random()*4-2}px, ${Math.random()*4-2}px)`;
               if (Math.random() > 0.8) {
                 hudRef.current.style.opacity = "0.7";
                 hudRef.current.style.filter = "hue-rotate(90deg) contrast(150%)";
               } else {
                 hudRef.current.style.opacity = "1";
                 hudRef.current.style.filter = "none";
               }
            } else {
               hudRef.current.style.transform = "none";
               hudRef.current.style.filter = "none";
               hudRef.current.style.opacity = "1";
            }
          }

          // Heartbeat bar
          const heartbeat = sectionRef.current?.querySelector(".heartbeat-bar") as HTMLElement;
          if (heartbeat) {
            const intensity = Math.max(0, p * 3);
            const freq = 10 + p * 50;
            heartbeat.style.transform = `scaleY(${1 + Math.abs(Math.sin(p * freq)) * intensity})`;
            heartbeat.style.backgroundColor = p > 0.8 ? "#EF4444" : "#6366F1";
          }

          // Pressure text
          const pressureEl = sectionRef.current?.querySelector(".pressure-text") as HTMLElement;
          if (pressureEl) {
            const pressureVal = (p * 100).toFixed(1);
            pressureEl.textContent = `${pressureVal}%`;
            pressureEl.style.color = p > 0.85 ? "#EF4444" : p > 0.5 ? "#F59E0B" : "#6366F1";
            if (p > 0.9) {
              pressureEl.style.textShadow = "0 0 15px rgba(239,68,68,0.8)";
            }
          }
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} data-chapter="advanced" className="chapter-section transition-colors duration-300"
      style={{ background: "#0a0a12", minHeight: "250vh", perspective: "1000px" }}>

      {/* Aggressive Lightning flash overlay */}
      <div className="lightning-flash fixed inset-0 pointer-events-none z-50 opacity-0 bg-white" />

      {/* Chapter intro */}
      <div className="chapter-inner relative z-20" style={{ minHeight: "auto", paddingBottom: "2rem" }}>
        <div className="reveal-item mb-4">
          <span className="text-xs tracking-widest uppercase font-bold" style={{ color: "#6366F1", textShadow: "0 0 20px rgba(99,102,241,0.5)" }}>Chapter IV — The Summit</span>
        </div>
        <h2 className="reveal-item text-6xl md:text-8xl lg:text-9xl mb-4 tracking-tighter"
          style={{ color: "#E0E0F0", fontFamily: "var(--font-display)", fontWeight: 900 }}>
          JEE Advanced
        </h2>
        <p className="reveal-item text-xl md:text-3xl max-w-2xl" style={{ color: "#8A8AAB", fontFamily: "var(--font-serif)", fontStyle: "italic", lineHeight: 1.4 }}>
          The one exam that separates dreamers from IITians.
        </p>
      </div>

      {/* Pinned mountain climb */}
      <div ref={mountainContainerRef} className="relative w-full overflow-hidden flex items-end justify-center" style={{ height: "100vh" }}>
        
        {/* Storm layer */}
        <div ref={stormRef} className="absolute inset-0 opacity-0 pointer-events-none z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[#050510] to-transparent opacity-80" />
          {[...Array(60)].map((_, i) => (
            <div key={`rain-${i}`} className="absolute bg-white/20" style={{
              width: Math.random() > 0.8 ? "2px" : "1px", 
              height: `${40 + Math.random() * 60}px`,
              left: `${Math.random() * 100}%`,
              top: `-${Math.random() * 100}%`,
              transform: "rotate(20deg)",
              animation: `rain-fall ${0.5 + Math.random() * 0.5}s linear infinite`,
              animationDelay: `${Math.random()}s`,
            }} />
          ))}
          {/* Dense fog */}
          <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#0a0a12] to-transparent opacity-90 blur-xl" />
        </div>

        {/* Multi-layer Parallax Mountains */}
        <div className="absolute inset-0 pointer-events-none z-10 flex items-end">
          {/* Far background mountain */}
          <svg className="mountain-far absolute bottom-0 w-full" viewBox="0 0 1200 400" preserveAspectRatio="none" style={{ height: "60vh", opacity: 0.3 }}>
            <path d="M0 400 L200 150 L350 250 L550 100 L800 280 L1000 120 L1200 200 L1200 400 Z" fill="#1e1e38" />
          </svg>
          
          {/* Midground mountain */}
          <svg className="mountain-mid absolute bottom-0 w-full" viewBox="0 0 1200 500" preserveAspectRatio="none" style={{ height: "75vh", opacity: 0.6 }}>
            <path d="M0 500 L150 200 L300 350 L500 150 L650 300 L900 100 L1100 250 L1200 150 L1200 500 Z" fill="#131326" />
          </svg>

          {/* Foreground main peak (static, climber ascends this) */}
          <svg className="absolute bottom-0 w-full" viewBox="0 0 1200 600" preserveAspectRatio="none" style={{ height: "85vh" }}>
            <path d="M200 600 L600 50 L1000 600 Z" fill="#0d0d1a" />
            <path d="M540 160 L600 50 L660 160 Q600 180 540 160 Z" fill="#1a1a3a" /> {/* Snow cap */}
            {/* Trail */}
            <path d="M500 600 Q530 450 560 350 Q580 250 595 150 L600 50" fill="none" stroke="rgba(99,102,241,0.3)" strokeWidth="3" strokeDasharray="10 10" />
          </svg>
        </div>

        {/* Climber Figure */}
        <div ref={climberRef} className="absolute left-1/2 z-20 origin-bottom" style={{ transform: "translate(-50%, 400px)" }}>
          <div className="relative flex flex-col items-center">
             <div className="absolute w-24 h-24 bg-indigo-500/20 rounded-full blur-xl animate-pulse" />
             {/* Improved Climber Icon (Geometric/Abstract) */}
             <svg width="32" height="48" viewBox="0 0 24 32" fill="none" className="relative z-10 drop-shadow-[0_0_10px_rgba(99,102,241,0.8)]">
               <circle cx="12" cy="6" r="4" fill="#818CF8" />
               <path d="M12 10 L12 20 M7 14 L17 14 M12 20 L8 28 M12 20 L16 28" stroke="#818CF8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
             </svg>
             <div className="w-8 h-2 bg-indigo-900/50 rounded-full blur-sm mt-1" />
          </div>
        </div>

        {/* Technical HUD Overlay */}
        <div ref={hudRef} className="absolute top-8 left-8 right-8 flex justify-between items-start pointer-events-none z-30 transition-all duration-100">
          
          <div className="glass-dark p-5 rounded-lg border border-indigo-500/20 shadow-[0_0_30px_rgba(0,0,0,0.5)] backdrop-blur-md relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-50" />
            <p className="text-[10px] tracking-widest uppercase mb-2 font-bold" style={{ color: "#6366F1" }}>Atmospheric Pressure</p>
            <p className="pressure-text text-4xl md:text-5xl font-black tracking-tighter" style={{ color: "#818CF8", fontFamily: "var(--font-neon)" }}>0.0%</p>
            
            <div className="mt-4 h-1.5 w-32 bg-gray-900 rounded overflow-hidden flex items-center">
               <div className="heartbeat-bar h-full w-full bg-indigo-500 origin-left transition-colors" />
            </div>
          </div>

          <div className="glass-dark p-5 rounded-lg border border-red-500/20 shadow-[0_0_30px_rgba(0,0,0,0.5)] backdrop-blur-md text-right">
            <div className="flex flex-col items-end gap-4">
              <div>
                <p className="text-[10px] tracking-widest uppercase mb-1" style={{ color: "#9CA3AF" }}>System Difficulty</p>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  <p className="text-lg font-black tracking-widest text-red-500">EXTREME</p>
                </div>
              </div>
              <div>
                <p className="text-[10px] tracking-widest uppercase mb-1" style={{ color: "#9CA3AF" }}>Survival Rate</p>
                <p className="text-xl font-black text-amber-500 font-mono">~2.5%</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes rain-fall {
          0% { transform: translateY(-10vh) rotate(20deg); }
          100% { transform: translateY(110vh) rotate(20deg); }
        }
      `}} />
    </section>
  );
}

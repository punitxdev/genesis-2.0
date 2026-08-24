"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap-setup";
import confetti from "canvas-confetti";

export default function Chapter5Results() {
  const sectionRef = useRef<HTMLElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const notificationRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const confettiFired = useRef(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const elements = sectionRef.current?.querySelectorAll(".reveal-item");
      if (elements) {
        gsap.fromTo(elements, { opacity: 0, y: 50 }, {
          opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 60%", toggleActions: "play none none reverse" },
        });
      }

      // Initial state for notification
      if (notificationRef.current) {
        gsap.set(notificationRef.current, { y: 100, opacity: 0, scale: 0.8 });
      }

      ScrollTrigger.create({
        trigger: revealRef.current,
        start: "top center",
        end: "+=1000",
        pin: true,
        scrub: 1,
        onUpdate: (self) => {
          const card = cardRef.current;
          const overlay = revealRef.current?.querySelector(".card-overlay") as HTMLElement;
          const result = revealRef.current?.querySelector(".result-text") as HTMLElement;
          const shine = revealRef.current?.querySelector(".card-shine") as HTMLElement;
          const bg = sectionRef.current as HTMLElement;
          const burst = sectionRef.current?.querySelector(".radial-burst") as HTMLElement;

          if (card) {
            // Complex 3D Card flip with perspective and scale
            if (self.progress < 0.5) {
              const rotateY = self.progress * 360; // 0 to 180 flip
              const scale = 0.8 + (self.progress * 0.4); // slightly pop out during flip
              const rotateX = Math.sin(self.progress * Math.PI) * 15; // slight tilt up during spin
              
              card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`;
              card.style.boxShadow = `0 ${20 + self.progress * 50}px ${40 + self.progress * 40}px rgba(0,0,0,0.5)`;
              
              // Specular shine moves across card
              if (shine) {
                shine.style.transform = `translateX(${-100 + self.progress * 400}%)`;
                shine.style.opacity = String(Math.sin(self.progress * Math.PI) * 0.5);
              }
            } else {
              card.style.transform = "rotateX(0deg) rotateY(180deg) scale(1)";
              if (shine) shine.style.opacity = "0";
            }
          }

          if (overlay) {
            overlay.style.opacity = self.progress < 0.25 ? "1" : "0";
          }

          if (result) {
            result.style.opacity = self.progress > 0.25 ? String(Math.min(1, (self.progress - 0.25) * 4)) : "0";
          }

          // Background color transition — dark to golden via radial burst
          if (burst) {
             const scale = Math.max(0, (self.progress - 0.4) * 5); // expands rapidly after 40%
             burst.style.transform = `translate(-50%, -50%) scale(${scale})`;
             burst.style.opacity = self.progress > 0.4 ? "1" : "0";
          }
          
          if (bg) {
             if (self.progress > 0.8) {
               bg.style.background = "#FFFAF0"; // Final solid gold-white background
             } else {
               bg.style.background = "#030308";
             }
          }

          // Fire confetti and show notification at the reveal moment
          if (self.progress > 0.5 && !confettiFired.current) {
            confettiFired.current = true;
            setRevealed(true);
            fireConfetti();
            
            // Pop in notification with spring physics
            if (notificationRef.current) {
               gsap.to(notificationRef.current, { 
                 y: 0, opacity: 1, scale: 1, 
                 duration: 1.2, ease: "elastic.out(1, 0.5)",
                 delay: 0.5
               });
            }
          }
          if (self.progress < 0.4) {
            confettiFired.current = false;
            setRevealed(false);
            if (notificationRef.current) {
               gsap.to(notificationRef.current, { y: 100, opacity: 0, scale: 0.8, duration: 0.3 });
            }
          }
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const fireConfetti = () => {
    const duration = 4000;
    const end = Date.now() + duration;
    const colors = ["#FFD700", "#F59E0B", "#FFA500", "#FF6B35", "#A855F7", "#EC4899", "#4ADE80"];

    const frame = () => {
      confetti({ particleCount: 4, angle: 60, spread: 65, origin: { x: 0 }, colors, zIndex: 100 });
      confetti({ particleCount: 4, angle: 120, spread: 65, origin: { x: 1 }, colors, zIndex: 100 });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();

    // Center explosion
    confetti({ particleCount: 150, spread: 120, origin: { y: 0.6 }, colors, startVelocity: 60, zIndex: 100 });
  };

  return (
    <section ref={sectionRef} data-chapter="results" className="chapter-section relative overflow-hidden transition-colors"
      style={{ background: "#030308", minHeight: "250vh" }}>

      {/* Radial Burst for background transition */}
      <div className="radial-burst absolute top-1/2 left-1/2 w-[100vw] h-[100vw] rounded-full pointer-events-none" 
           style={{ 
             background: "radial-gradient(circle, #FFF4D4 0%, #FFE082 40%, #030308 80%)",
             transform: "translate(-50%, -50%) scale(0)", opacity: 0, zIndex: 0
           }} />

      <div className="chapter-inner relative z-10" style={{ minHeight: "auto", paddingBottom: "2rem" }}>
        <div className="reveal-item mb-4">
          <span className="text-xs tracking-widest uppercase font-bold" style={{ color: "#F59E0B", textShadow: "0 0 15px rgba(245,158,11,0.5)" }}>Chapter V — The Turn</span>
        </div>
        <h2 className="reveal-item text-6xl md:text-8xl lg:text-9xl mb-4 tracking-tighter"
          style={{ color: revealed ? "#1F2937" : "#E0E0F0", fontFamily: "var(--font-display)", fontWeight: 900, transition: "color 0.5s ease" }}>
          Results Day
        </h2>
        <p className="reveal-item text-xl md:text-3xl max-w-2xl"
          style={{ color: revealed ? "#4B5563" : "#5A5A7A", fontFamily: "var(--font-serif)", fontStyle: "italic", transition: "color 0.5s ease" }}>
          All those nights. All that grind. It led here.
        </p>
      </div>

      {/* Pinned card reveal */}
      <div ref={revealRef} className="flex items-center justify-center relative z-20" style={{ minHeight: "100vh", perspective: "1500px" }}>
        <div className="text-center w-full max-w-lg mx-auto px-4 flex flex-col items-center">
          
          {/* The 3D Rank Card */}
          <div ref={cardRef} className="relative mx-auto rounded-3xl overflow-hidden shadow-2xl"
            style={{ 
              width: "100%", maxWidth: "380px", aspectRatio: "3/4", 
              transformStyle: "preserve-3d", transformOrigin: "center center"
            }}>
            
            {/* Specular highlight overlay */}
            <div className="card-shine absolute inset-0 z-50 pointer-events-none bg-gradient-to-tr from-transparent via-white to-transparent opacity-0 mix-blend-overlay" style={{ width: "200%" }} />

            {/* Card back (visible before flip) */}
            <div className="card-overlay absolute inset-0 flex items-center justify-center rounded-3xl z-10"
              style={{ background: "linear-gradient(135deg, #1e1b4b, #0f172a)", border: "1px solid rgba(255,255,255,0.1)", backfaceVisibility: "hidden" }}>
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 1px, transparent 10px)" }} />
              <div className="text-center relative z-10">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-white/5 flex items-center justify-center border border-white/10 backdrop-blur-sm">
                  <span className="text-3xl">🎯</span>
                </div>
                <p className="text-xl font-bold tracking-widest uppercase" style={{ color: "#94A3B8", fontFamily: "var(--font-display)" }}>
                  Result Card
                </p>
                <p className="text-xs uppercase tracking-widest opacity-40 mt-4" style={{ color: "#64748B" }}>
                  Scroll to reveal
                </p>
              </div>
            </div>

            {/* Card front (result) */}
            <div className="result-text absolute inset-0 flex items-center justify-center rounded-3xl opacity-0"
              style={{ 
                background: "linear-gradient(135deg, #ffffff, #fdfbf7)", 
                border: "4px solid #F59E0B",
                transform: "rotateY(180deg)", backfaceVisibility: "hidden",
                boxShadow: "inset 0 0 40px rgba(245,158,11,0.1)"
              }}>
              <div className="text-center p-8 w-full">
                
                {/* Decorative header */}
                <div className="flex justify-between items-center mb-6">
                  <div className="w-12 h-1 bg-amber-500/20 rounded"></div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-amber-600">Confidential</span>
                  <div className="w-12 h-1 bg-amber-500/20 rounded"></div>
                </div>

                <div className="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center shadow-lg"
                  style={{ background: "linear-gradient(135deg, #1e1b4b, #312e81)" }}>
                  <span className="text-2xl font-black" style={{ color: "#FFD700", fontFamily: "var(--font-display)" }}>IIT</span>
                </div>
                
                <p className="text-xs uppercase tracking-widest mb-1 font-bold" style={{ color: "#92400E" }}>Indian Institute of Technology</p>
                <p className="text-[10px] uppercase tracking-widest mb-6 opacity-60" style={{ color: "#B45309" }}>Joint Entrance Examination (Adv) 2025</p>

                <div className="py-5 px-6 rounded-2xl mb-6 shadow-inner" style={{ background: "linear-gradient(to bottom, #F0FDF4, #DCFCE7)", border: "1px solid #bbf7d0" }}>
                  <p className="text-[10px] uppercase tracking-widest mb-2 font-bold text-green-700">Status</p>
                  <p className="text-3xl font-black tracking-tight text-green-600">
                    QUALIFIED
                  </p>
                </div>

                <p className="text-xs uppercase tracking-widest opacity-60 mb-1" style={{ color: "#92400E" }}>
                  Seat Allocated
                </p>
                <p className="text-2xl font-black tracking-tighter" style={{ color: "#1E1B4B", fontFamily: "var(--font-display)" }}>
                  IIT Dharwad
                </p>
              </div>
            </div>
          </div>

          {/* Celebration & Notification */}
          <div className="mt-12 h-40 relative w-full flex justify-center">
            {revealed && (
              <p className="absolute top-0 text-3xl md:text-5xl font-black tracking-tighter" 
                 style={{ color: "#1E1B4B", fontFamily: "var(--font-serif)", fontStyle: "italic", animation: "reveal-up 0.5s ease-out" }}>
                You made it. 🎉
              </p>
            )}
            
            {/* Bouncy Phone notification mockup */}
            <div ref={notificationRef} className="absolute top-16 mx-auto w-full max-w-sm rounded-2xl p-4 shadow-[0_20px_40px_rgba(0,0,0,0.1)] backdrop-blur-md flex items-center gap-4" 
                 style={{ background: "rgba(255, 255, 255, 0.9)", border: "1px solid rgba(255,255,255,1)" }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-inner shrink-0" style={{ background: "linear-gradient(135deg, #1e1b4b, #312e81)" }}>
                <span className="text-sm font-bold" style={{ color: "#FFD700" }}>JEE</span>
              </div>
              <div className="flex-1 text-left">
                <div className="flex justify-between items-center mb-1">
                  <p className="text-sm font-bold text-gray-900">JoSAA Counselling</p>
                  <p className="text-[10px] font-medium text-gray-500 uppercase tracking-wider">Now</p>
                </div>
                <p className="text-sm text-gray-600">
                  Seat allotted: <strong className="text-indigo-900 font-bold">IIT Dharwad</strong> 🎓
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

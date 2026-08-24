"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap-setup";

export default function Chapter6College() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const elements = sectionRef.current?.querySelectorAll(".reveal-item");
      if (elements) {
        gsap.fromTo(elements, { opacity: 0, y: 50 }, {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 60%", toggleActions: "play none none reverse" },
        });
      }

      // Parallax clouds
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
        onUpdate: (self) => {
          const clouds = sectionRef.current?.querySelectorAll(".cloud");
          clouds?.forEach((cloud, i) => {
            const el = cloud as HTMLElement;
            el.style.transform = `translateX(${self.progress * (30 + i * 20) - 20}px)`;
          });
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const moments = [
    { emoji: "🏫", title: "First Day", desc: "Walking through the campus gate with a suitcase and a dream" },
    { emoji: "🛏️", title: "Hostel Life", desc: "Roommates who become family. 2 AM Maggi. Endless conversations." },
    { emoji: "📚", title: "New Classes", desc: "Professors who inspire. Labs that excite. Knowledge that expands." },
    { emoji: "🍛", title: "Mess Food", desc: "You'll complain about it daily but miss it forever." },
    { emoji: "🎭", title: "Clubs & Fests", desc: "Dance, code, debate, design — find your tribe." },
    { emoji: "🌅", title: "Sunsets", desc: "The Dharwad sky paints something new every evening." },
  ];

  return (
    <section ref={sectionRef} data-chapter="college" className="chapter-section"
      style={{ background: "linear-gradient(180deg, #F0F9FF 0%, #E0F2FE 50%, #F0F9FF 100%)" }}>

      {/* Decorative clouds */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="cloud absolute rounded-full blur-2xl" style={{
            width: `${150 + Math.random() * 200}px`,
            height: `${40 + Math.random() * 40}px`,
            background: "rgba(255,255,255,0.6)",
            left: `${Math.random() * 80}%`,
            top: `${10 + i * 15}%`,
          }} />
        ))}
      </div>

      <div className="chapter-inner relative z-10">
        <div className="reveal-item mb-4">
          <span className="text-micro" style={{ color: "#06B6D4" }}>Chapter VI</span>
        </div>

        <h2 className="reveal-item text-5xl md:text-6xl lg:text-7xl mb-4"
          style={{ color: "#0F172A", fontFamily: "var(--font-display)", fontWeight: 700 }}>
          Welcome to
          <span className="block" style={{ color: "#06B6D4" }}>IIT Dharwad</span>
        </h2>

        <p className="reveal-item text-xl md:text-2xl mb-12 max-w-xl"
          style={{ color: "#64748B", fontFamily: "var(--font-display)", fontWeight: 300, lineHeight: 1.6 }}>
          New campus. New people. New chapter.
        </p>

        {/* Campus gate illustration */}
        <div className="reveal-item mb-16">
          <div className="mx-auto max-w-2xl rounded-2xl overflow-hidden" style={{ background: "linear-gradient(135deg, #0EA5E9, #06B6D4, #14B8A6)", padding: "2px" }}>
            <div className="rounded-2xl p-8 text-center" style={{ background: "linear-gradient(135deg, #F0F9FF, #E0F2FE)" }}>
              <svg width="200" height="120" viewBox="0 0 200 120" fill="none" className="mx-auto mb-4">
                {/* Gate pillars */}
                <rect x="30" y="30" width="12" height="90" rx="2" fill="#0F172A" opacity="0.7" />
                <rect x="158" y="30" width="12" height="90" rx="2" fill="#0F172A" opacity="0.7" />
                {/* Gate arch */}
                <path d="M30 30 Q100 -10 170 30" fill="none" stroke="#0F172A" strokeWidth="4" opacity="0.7" />
                {/* IIT text */}
                <text x="100" y="22" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="bold" fontFamily="var(--font-neon)">IIT DHARWAD</text>
                {/* Path */}
                <path d="M80 120 L90 60 L110 60 L120 120" fill="#E2E8F0" opacity="0.5" />
              </svg>
              <p className="text-lg font-semibold" style={{ color: "#0F172A", fontFamily: "var(--font-display)" }}>
                Indian Institute of Technology Dharwad
              </p>
              <p className="text-sm opacity-60 mt-1" style={{ color: "#64748B" }}>Est. 2016 • Karnataka, India</p>
            </div>
          </div>
        </div>

        {/* College moments grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {moments.map((m, i) => (
            <div key={i} className="reveal-item glass-light p-6 rounded-xl hover:scale-[1.02] transition-transform duration-300 cursor-default">
              <p className="text-3xl mb-3">{m.emoji}</p>
              <p className="text-lg font-semibold mb-2" style={{ color: "#0F172A", fontFamily: "var(--font-display)" }}>{m.title}</p>
              <p className="text-sm" style={{ color: "#64748B", lineHeight: 1.6 }}>{m.desc}</p>
            </div>
          ))}
        </div>

        {/* Transition hint */}
        <div className="reveal-item mt-16 text-center">
          <p className="text-lg" style={{ color: "#64748B", fontFamily: "var(--font-serif)", fontStyle: "italic" }}>
            But there&apos;s one night that changes everything...
          </p>
          <div className="mt-4 animate-scroll-bounce">
            <svg width="20" height="28" viewBox="0 0 20 28" className="mx-auto opacity-40">
              <path d="M10 2 L10 22 M4 16 L10 22 L16 16" stroke="#06B6D4" strokeWidth="2" fill="none" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

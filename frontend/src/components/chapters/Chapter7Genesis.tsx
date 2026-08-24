"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap-setup";
import { GENESIS_EVENT } from "@/lib/chapter-config";

export default function Chapter7Genesis() {
  const sectionRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  // Live countdown timer
  useEffect(() => {
    const target = new Date(GENESIS_EVENT.date).getTime();
    const tick = () => {
      const now = Date.now();
      const diff = Math.max(0, target - now);
      setCountdown({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Logo reveal pinned
      ScrollTrigger.create({
        trigger: logoRef.current,
        start: "top 80%",
        end: "top 20%",
        scrub: 1,
        onUpdate: (self) => {
          const logo = logoRef.current?.querySelector(".genesis-logo") as HTMLElement;
          const tagline = logoRef.current?.querySelector(".genesis-tagline") as HTMLElement;
          if (logo) {
            const s = 0.3 + self.progress * 0.7;
            logo.style.transform = `scale(${s})`;
            logo.style.opacity = String(Math.min(1, self.progress * 2));
          }
          if (tagline) {
            tagline.style.opacity = String(Math.max(0, (self.progress - 0.5) * 2));
            tagline.style.transform = `translateY(${(1 - Math.min(1, (self.progress - 0.5) * 2)) * 20}px)`;
          }
        },
      });

      // Stagger reveal for cards
      const cards = sectionRef.current?.querySelectorAll(".genesis-card");
      if (cards) {
        gsap.fromTo(cards, { opacity: 0, y: 60, scale: 0.95 }, {
          opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.15, ease: "power2.out",
          scrollTrigger: { trigger: cards[0], start: "top 80%", toggleActions: "play none none reverse" },
        });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const countdownItems = [
    { val: countdown.days, label: "Days" },
    { val: countdown.hours, label: "Hours" },
    { val: countdown.minutes, label: "Minutes" },
    { val: countdown.seconds, label: "Seconds" },
  ];

  return (
    <section ref={sectionRef} data-chapter="genesis" className="chapter-section" style={{ background: "#050508" }}>

      {/* Animated gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 rounded-full blur-[150px] opacity-20 animate-float"
          style={{ background: "#A855F7", top: "10%", left: "20%", animationDuration: "8s" }} />
        <div className="absolute w-80 h-80 rounded-full blur-[120px] opacity-15 animate-float"
          style={{ background: "#EC4899", top: "40%", right: "10%", animationDuration: "10s", animationDelay: "2s" }} />
        <div className="absolute w-72 h-72 rounded-full blur-[100px] opacity-15 animate-float"
          style={{ background: "#3B82F6", bottom: "20%", left: "30%", animationDuration: "12s", animationDelay: "4s" }} />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
        <div className="w-full h-full" style={{
          backgroundImage: "linear-gradient(rgba(168,85,247,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }} />
      </div>

      {/* Logo reveal */}
      <div ref={logoRef} className="min-h-screen flex items-center justify-center relative z-10">
        <div className="text-center px-4">
          <div className="genesis-logo" style={{ opacity: 0, transform: "scale(0.3)" }}>
            {/* Genesis 2.0 Logo */}
            <div className="relative inline-block">
              <h2 className="heading-neon text-6xl md:text-8xl lg:text-9xl glow-text animate-beat"
                style={{ color: "#A855F7", textShadow: "0 0 20px #A855F780, 0 0 40px #A855F740, 0 0 80px #A855F720" }}>
                GENESIS
              </h2>
              <div className="flex items-center justify-center gap-4 mt-2">
                <div className="h-px flex-1" style={{ background: "linear-gradient(90deg, transparent, #A855F7, transparent)" }} />
                <span className="text-3xl md:text-5xl font-bold" style={{ color: "#EC4899", fontFamily: "var(--font-neon)" }}>2.0</span>
                <div className="h-px flex-1" style={{ background: "linear-gradient(90deg, transparent, #EC4899, transparent)" }} />
              </div>
            </div>
          </div>

          <p className="genesis-tagline mt-8 text-xl md:text-2xl max-w-lg mx-auto" style={{
            color: "#9CA3AF", fontFamily: "var(--font-serif)", fontStyle: "italic", opacity: 0
          }}>
            {GENESIS_EVENT.tagline}
          </p>
        </div>
      </div>

      {/* Countdown timer */}
      <div className="relative z-10 py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <p className="text-micro text-center mb-8" style={{ color: "#6B7280" }}>Countdown to the night</p>
          <div className="grid grid-cols-4 gap-3 md:gap-6 mb-16">
            {countdownItems.map((item) => (
              <div key={item.label} className="genesis-card glass-dark p-4 md:p-6 rounded-xl text-center glow-border">
                <p className="text-3xl md:text-5xl font-bold" style={{ color: "#A855F7", fontFamily: "var(--font-neon)" }}>
                  {String(item.val).padStart(2, "0")}
                </p>
                <p className="text-micro mt-2" style={{ color: "#6B7280" }}>{item.label}</p>
              </div>
            ))}
          </div>

          {/* Event details */}
          <div className="genesis-card glass-dark p-8 md:p-10 rounded-2xl mb-8 glow-box">
            <h3 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: "#FFFFFF", fontFamily: "var(--font-display)" }}>
              Event Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { icon: "📅", label: "Date", value: new Date(GENESIS_EVENT.date).toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" }) },
                { icon: "⏰", label: "Time", value: new Date(GENESIS_EVENT.date).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }) },
                { icon: "📍", label: "Venue", value: GENESIS_EVENT.venue },
                { icon: "👔", label: "Dress Code", value: GENESIS_EVENT.dressCode },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <p className="text-micro mb-1" style={{ color: "#6B7280" }}>{item.label}</p>
                    <p className="text-base font-medium" style={{ color: "#E5E7EB" }}>{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <div className="genesis-card text-center py-12">
            <a href={GENESIS_EVENT.registrationUrl}
              className="inline-block px-12 py-5 rounded-full text-xl font-bold transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(168,85,247,0.4)]"
              style={{
                background: "linear-gradient(135deg, #A855F7, #EC4899)",
                color: "#FFFFFF",
                fontFamily: "var(--font-display)",
                letterSpacing: "0.02em",
              }}>
              Enter Genesis →
            </a>
            <p className="mt-4 text-sm" style={{ color: "#6B7280" }}>
              {GENESIS_EVENT.description}
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 border-t py-8 px-4" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
        <div className="max-w-3xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm" style={{ color: "#4B5563" }}>
            Made with 💜 by the Genesis Tech Team • IIT Dharwad
          </p>
          <div className="flex gap-4">
            {["Instagram", "Twitter", "YouTube"].map((social) => (
              <a key={social} href="#" className="text-sm hover:opacity-100 transition-opacity" style={{ color: "#6B7280", opacity: 0.6 }}>
                {social}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </section>
  );
}

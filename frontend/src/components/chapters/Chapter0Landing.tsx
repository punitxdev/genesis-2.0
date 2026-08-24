"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap-setup";

const Typewriter = ({ phrases }: { phrases: string[] }) => {
  const [text, setText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const currentPhrase = phrases[phraseIndex];
    
    if (!isDeleting && text === currentPhrase) {
      timeout = setTimeout(() => setIsDeleting(true), 1750); // Pause at end of phrase
    } else if (isDeleting && text === "") {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
      timeout = setTimeout(() => {}, 400); // Pause before typing next
    } else {
      const typingSpeed = isDeleting ? 32 : 62;
      timeout = setTimeout(() => {
        const chars = Array.from(currentPhrase);
        const currentLength = Array.from(text).length;
        setText(chars.slice(0, currentLength + (isDeleting ? -1 : 1)).join(''));
      }, typingSpeed);
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, phraseIndex, phrases]);

  return (
    <span className="inline-flex items-center" style={{ minHeight: "1.5em" }}>
      {text}
      <span className="inline-block w-1.5 h-6 ml-1 bg-[#F5C542]" style={{ animation: "blink 1s step-end infinite" }}></span>
    </span>
  );
};

export default function Chapter0Landing() {
  const sectionRef = useRef<HTMLElement>(null);
  const lampRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const arrowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in elements on load
      const tl = gsap.timeline({ delay: 0.5 });
      tl.fromTo(
        lampRef.current,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 1.2, ease: "power3.out" }
      )
        .fromTo(
          titleRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
          "-=0.6"
        )
        .fromTo(
          subtextRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
          "-=0.4"
        )
        .fromTo(
          arrowRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.6 },
          "-=0.2"
        );

      // Parallax exit on scroll
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1,
        onUpdate: (self) => {
          if (lampRef.current) {
            gsap.set(lampRef.current, {
              y: self.progress * -80,
              opacity: 1 - self.progress * 1.5,
            });
          }
          if (titleRef.current) {
            gsap.set(titleRef.current, {
              y: self.progress * -60,
              opacity: 1 - self.progress * 2,
            });
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-chapter="landing"
      className="chapter-section flex items-center justify-center"
      style={{ background: "#0a0a12" }}
    >
      {/* Ambient particles background */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full animate-float"
            style={{
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              background: "rgba(255,255,255,0.15)",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center max-w-2xl mx-auto px-6">
        {/* Desk lamp illustration */}
        <div ref={lampRef} className="mb-12 flex justify-center">
          <div className="relative">
            {/* Lamp glow */}
            <div
              className="absolute -inset-8 rounded-full blur-3xl opacity-20"
              style={{
                background:
                  "radial-gradient(circle, #F5C542 0%, transparent 70%)",
              }}
            />
            {/* Lamp SVG */}
            <svg
              width="120"
              height="140"
              viewBox="0 0 120 140"
              fill="none"
              className="relative z-10"
            >
              {/* Desk */}
              <rect
                x="10"
                y="120"
                width="100"
                height="4"
                rx="2"
                fill="#2a2a3a"
              />
              {/* Lamp base */}
              <rect
                x="50"
                y="100"
                width="20"
                height="20"
                rx="3"
                fill="#3a3a4a"
              />
              {/* Lamp arm */}
              <line
                x1="60"
                y1="100"
                x2="60"
                y2="50"
                stroke="#4a4a5a"
                strokeWidth="3"
              />
              {/* Lamp shade */}
              <path d="M40 50 L60 35 L80 50 Z" fill="#5a5a6a" />
              {/* Light cone */}
              <path
                d="M45 50 L30 120 L90 120 L75 50 Z"
                fill="url(#lampGlow)"
                opacity="0.15"
              />
              {/* Clock */}
              <circle
                cx="95"
                cy="95"
                r="12"
                fill="none"
                stroke="#3a3a5a"
                strokeWidth="1.5"
              />
              <line
                x1="95"
                y1="95"
                x2="95"
                y2="87"
                stroke="#6a6a8a"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <line
                x1="95"
                y1="95"
                x2="101"
                y2="95"
                stroke="#6a6a8a"
                strokeWidth="1"
                strokeLinecap="round"
              />
              {/* Book */}
              <rect
                x="25"
                y="112"
                width="20"
                height="8"
                rx="1"
                fill="#4a3a5a"
              />
              <rect
                x="27"
                y="114"
                width="16"
                height="4"
                rx="0.5"
                fill="#5a4a6a"
              />
              <defs>
                <linearGradient id="lampGlow" x1="60" y1="50" x2="60" y2="120">
                  <stop stopColor="#F5C542" stopOpacity="0.6" />
                  <stop offset="1" stopColor="#F5C542" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>

        {/* Headline */}
        <h1
          ref={titleRef}
          className="heading-serif text-4xl md:text-6xl lg:text-7xl mb-6"
          style={{ color: "#e8e8ed" }}
        >
          Every story starts
          <br />
          <span style={{ color: "#F5C542" }}>somewhere.</span>
        </h1>

        {/* Subtext with Typewriter */}
        <div
          ref={subtextRef}
          className="text-xl md:text-2xl mb-16 h-8"
          style={{ color: "#8888aa", fontFamily: "var(--font-mono)" }}
        >
          <Typewriter phrases={[
            "Welcome to Genesis 2.0.", 
            "Your journey starts here.", 
            "Where strangers become lifelong friends.",
            "Meet. Connect. Celebrate.",
            "One campus. One family.",
            "The memories begin tonight.",
            "One night. Countless memories.",
            "Here's to new beginnings.",
            "The story is just beginning.",
            "Welcome to IIT Dharwad."
          ]} />
        </div>

        {/* Scroll prompt */}
        <div ref={arrowRef} className="animate-scroll-bounce">
          <svg
            width="24"
            height="36"
            viewBox="0 0 24 36"
            fill="none"
            className="mx-auto opacity-40"
          >
            <rect
              x="1"
              y="1"
              width="22"
              height="34"
              rx="11"
              stroke="white"
              strokeWidth="1.5"
            />
            <circle cx="12" cy="10" r="3" fill="white" opacity="0.6">
              <animate
                attributeName="cy"
                values="10;22;10"
                dur="2s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0.6;0.2;0.6"
                dur="2s"
                repeatCount="indefinite"
              />
            </circle>
          </svg>
          <p className="text-micro mt-3" style={{ color: "#555566" }}>
            Scroll to begin
          </p>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap-setup";

const BLACKBOARD_TOPICS = [
  {
    topic: "Quadratic Equations",
    quote: "Focus on this, it will come in JEE.",
    highlight: "it will come in JEE",
    author: "— Every teacher ever",
  },
  {
    topic: "Newton's Laws of Motion",
    quote: "F = ma is simple, but JEE will test your real brain!",
    highlight: "test your real brain",
    author: "— Physics Sir",
  },
  {
    topic: "Trigonometric Identities",
    quote: "Remember sin²θ + cos²θ = 1 or forget your dream.",
    highlight: "forget your dream",
    author: "— Math Teacher",
  },
  {
    topic: "Organic Reaction Mechanisms",
    quote: "Learn the mechanisms! Don't just memorize reactions!",
    highlight: "Learn the mechanisms",
    author: "— Chemistry Ma'am",
  },
];

function BlackboardAnim() {
  const [topicIndex, setTopicIndex] = useState(0);
  const [typedTopic, setTypedTopic] = useState("");
  const [typedQuote, setTypedQuote] = useState("");
  const [erasingLine, setErasingLine] = useState<0 | 3 | 2 | 1>(0); // 0 = typing, 3 = quote line, 2 = title line, 1 = header line

  const currentItem = BLACKBOARD_TOPICS[topicIndex];

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    if (erasingLine === 0) {
      // Step 1: Type Topic
      if (typedTopic.length < currentItem.topic.length) {
        timeoutId = setTimeout(() => {
          setTypedTopic(currentItem.topic.slice(0, typedTopic.length + 1));
        }, 40);
      } 
      // Step 2: Type Quote
      else if (typedQuote.length < currentItem.quote.length) {
        timeoutId = setTimeout(() => {
          setTypedQuote(currentItem.quote.slice(0, typedQuote.length + 1));
        }, 25);
      } 
      // Step 3: Pause then start line-by-line erasing from bottom line (Line 3)
      else {
        timeoutId = setTimeout(() => {
          setErasingLine(3);
        }, 2200);
      }
    } 
    // Line-by-line erasing sequence
    else if (erasingLine === 3) {
      // Erase Line 3 (Quote) -> then move to Line 2 (Title)
      timeoutId = setTimeout(() => {
        setTypedQuote("");
        setErasingLine(2);
      }, 450);
    } else if (erasingLine === 2) {
      // Erase Line 2 (Title) -> then move to Line 1 (Header)
      timeoutId = setTimeout(() => {
        setTypedTopic("");
        setErasingLine(1);
      }, 450);
    } else if (erasingLine === 1) {
      // Erase Line 1 (Header) -> switch topic and restart typing
      timeoutId = setTimeout(() => {
        setTopicIndex((prev) => (prev + 1) % BLACKBOARD_TOPICS.length);
        setErasingLine(0);
      }, 350);
    }

    return () => clearTimeout(timeoutId);
  }, [typedTopic, typedQuote, erasingLine, currentItem, topicIndex]);

  // Helper to render quote with highlighted text
  const renderHighlightedQuote = () => {
    if (!currentItem.highlight || !typedQuote.includes(currentItem.highlight)) {
      return typedQuote;
    }
    const parts = typedQuote.split(currentItem.highlight);
    return (
      <>
        {parts[0]}
        <span className="text-[#FFF59D] font-semibold">{currentItem.highlight}</span>
        {parts[1] || ""}
      </>
    );
  };

  return (
    <div className="relative z-10 w-full block">
      {/* LINE 1: Today's Topic Header */}
      <div className="relative block">
        <p className="font-mono text-xs md:text-sm uppercase tracking-widest opacity-70 block" style={{ color: "#E8F5E9", borderBottom: "1px solid rgba(232,245,233,0.4)", paddingBottom: "0.5rem", marginBottom: "1.5rem" }}>
          Today's Topic
        </p>

        {/* Duster Wipe for Line 1 (Left to Right) */}
        {erasingLine === 1 && (
          <div 
            className="absolute inset-0 z-30 pointer-events-none flex items-center justify-end overflow-hidden"
            style={{
              animation: "eraseLineLR 0.35s ease-in-out forwards",
              background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.8) 50%, #A5D6A7 100%)",
            }}
          >
            <div className="h-full w-6 bg-[#5C4033] border-l-2 border-[#3A2318] shadow-lg flex items-center justify-center">
              <div className="w-1 h-8 bg-[#D7CCC8] rounded-full opacity-80" />
            </div>
          </div>
        )}
      </div>
      
      {/* LINE 2: Topic Title */}
      <div className="relative block min-h-[3.5rem] md:min-h-[4.5rem]">
        <h3 className="text-3xl md:text-5xl lg:text-6xl block" style={{ color: "#FFFFFF", fontFamily: "var(--font-serif)", lineHeight: "1.2", marginTop: "0.5rem", marginBottom: "2rem" }}>
          {typedTopic}
          {typedTopic.length < currentItem.topic.length && erasingLine === 0 && (
            <span className="inline-block w-2 h-8 ml-1 bg-white animate-pulse" />
          )}
        </h3>

        {/* Duster Wipe for Line 2 (Right to Left sweep ⬅️) */}
        {erasingLine === 2 && (
          <div 
            className="absolute inset-0 z-30 pointer-events-none flex items-center justify-start overflow-hidden"
            style={{
              animation: "eraseLineRL 0.45s ease-in-out forwards",
              background: "linear-gradient(270deg, transparent 0%, rgba(255,255,255,0.85) 50%, #A5D6A7 100%)",
            }}
          >
            <div className="h-full w-8 bg-[#5C4033] border-r-3 border-[#3A2318] shadow-xl flex items-center justify-center">
              <div className="w-1.5 h-12 bg-[#D7CCC8] rounded-full opacity-90" />
            </div>
          </div>
        )}
      </div>

      {/* LINE 3: Quote & Author */}
      <div className="relative block min-h-[5rem]" style={{ marginTop: "1.5rem" }}>
        <p className="text-base md:text-lg block" style={{ color: "#A5D6A7", fontFamily: "var(--font-display)", lineHeight: "1.6", marginBottom: "0.75rem" }}>
          &ldquo;{renderHighlightedQuote()}&rdquo;
          {typedTopic.length === currentItem.topic.length && typedQuote.length < currentItem.quote.length && erasingLine === 0 && (
            <span className="inline-block w-2 h-5 ml-1 bg-[#A5D6A7] animate-pulse" />
          )}
        </p>
        
        {typedQuote.length === currentItem.quote.length && (
          <p className="text-xs md:text-sm italic block transition-opacity duration-300" style={{ color: "rgba(255, 255, 255, 0.75)", lineHeight: "1.6", marginTop: "0.5rem" }}>
            {currentItem.author}
          </p>
        )}

        {/* Duster Wipe for Line 3 (Left to Right sweep ➡️) */}
        {erasingLine === 3 && (
          <div 
            className="absolute inset-0 z-30 pointer-events-none flex items-center justify-end overflow-hidden"
            style={{
              animation: "eraseLineLR 0.45s ease-in-out forwards",
              background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.85) 50%, #A5D6A7 100%)",
            }}
          >
            <div className="h-full w-8 bg-[#5C4033] border-l-3 border-[#3A2318] shadow-xl flex items-center justify-center">
              <div className="w-1.5 h-12 bg-[#D7CCC8] rounded-full opacity-90" />
            </div>
          </div>
        )}
      </div>

      {/* CSS Keyframes for Line-by-Line Duster Animations */}
      <style jsx>{`
        @keyframes eraseLineLR {
          0% {
            clip-path: inset(0 100% 0 0);
            opacity: 1;
          }
          50% {
            clip-path: inset(0 0 0 0);
            opacity: 1;
          }
          100% {
            clip-path: inset(0 0 0 100%);
            opacity: 0;
          }
        }

        @keyframes eraseLineRL {
          0% {
            clip-path: inset(0 0 0 100%);
            opacity: 1;
          }
          50% {
            clip-path: inset(0 0 0 0);
            opacity: 1;
          }
          100% {
            clip-path: inset(0 100% 0 0);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}

const SPARK_QUOTES = [
  "“Bro, IIT jaana hai.”",
  "“Bhai, IITian banna hai.”",
  "“Bhai, engineer banna hai.”",
  "“Late night study sessions with friends.”",
  "“Dream big, work harder.”",
  "“Next stop: IIT Dharwad!”",
];

function SparkQuotesAnim() {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % SPARK_QUOTES.length);
        setFade(true);
      }, 300);
    }, 3200);

    return () => clearInterval(interval);
  }, []);

  return (
    <p 
      className="text-base md:text-lg font-bold block transition-all duration-300 transform min-h-[2rem]" 
      style={{ 
        color: "#000000", 
        marginTop: "0.5rem", 
        marginBottom: "0.75rem",
        opacity: fade ? 1 : 0,
        transform: fade ? "translateY(0)" : "translateY(-6px)",
      }}
    >
      {SPARK_QUOTES[index]}
    </p>
  );
}

export default function Chapter1School() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Stagger reveal all elements (Temporarily disabled for debugging)
      const elements = contentRef.current?.querySelectorAll(".reveal-item");
      // if (elements) {
      //   gsap.fromTo(
      //     elements,
      //     { opacity: 0, y: 50 },
      //     {
      //       opacity: 1,
      //       y: 0,
      //       duration: 1,
      //       stagger: 0.15,
      //       ease: "power3.out",
      //       scrollTrigger: {
      //         trigger: sectionRef.current,
      //         start: "top 65%",
      //         toggleActions: "play none none reverse",
      //       },
      //     }
      //   );
      // }

      // Card hover and entrance effects (Temporarily disabled for debugging)
      const cards = cardsRef.current?.querySelectorAll(".school-card");
      // if (cards) {
      //    gsap.fromTo(
      //      cards,
      //      { opacity: 0, scale: 0.9, y: 40 },
      //      {
      //        opacity: 1, scale: 1, y: 0,
      //        duration: 0.8,
      //        stagger: 0.1,
      //        ease: "back.out(1.2)",
      //        scrollTrigger: {
      //          trigger: cardsRef.current,
      //          start: "top 75%",
      //          toggleActions: "play none none reverse"
      //        }
      //      }
      //    );
      // }

      // Parallax background & floating dust
      gsap.to(".school-float", {
        y: "random(-30, 30)",
        x: "random(-20, 20)",
        rotation: "random(-45, 45)",
        duration: "random(3, 6)",
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.5,
        onUpdate: (self) => {
          const bg = sectionRef.current?.querySelector(".parallax-bg") as HTMLElement;
          if (bg) {
            gsap.set(bg, { y: self.progress * 150 - 75 });
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-chapter="school"
      className="chapter-section relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #FFF8E7 0%, #FFF3D6 100%)", perspective: "1000px" }}
    >
      {/* Background decorations */}
      <div className="parallax-bg absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft sun rays */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full blur-[100px] opacity-40 mix-blend-overlay" style={{ background: "radial-gradient(circle, #F5C542 0%, transparent 70%)", transform: "translate(30%, -30%)" }} />
        
        {/* Cartoon Illustrations */}
        <div className="absolute -left-10 top-[30%] w-[350px] opacity-90" style={{ transform: "rotate(-5deg)" }}>
          <img src="/images/school_student_walking_bgless.png" alt="Student walking" className="w-full h-auto drop-shadow-2xl" />
        </div>
        
        <div className="absolute -right-5 bottom-[10%] w-[400px] opacity-90" style={{ transform: "rotate(5deg)" }}>
          <img src="/images/school_student_studying_bgless.png" alt="Student studying" className="w-full h-auto drop-shadow-2xl" />
        </div>

        {/* Dust motes */}
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full school-float blur-[1px]"
            style={{
              width: `${Math.random() * 6 + 2}px`,
              height: `${Math.random() * 6 + 2}px`,
              background: `rgba(245, 197, 66, ${Math.random() * 0.4 + 0.1})`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      <div ref={contentRef} className="chapter-inner relative z-10">
        {/* Header Section */}
        <div className="max-w-3xl relative z-20" style={{ marginBottom: "4rem" }}>
          <div className="reveal-item" style={{ marginBottom: "1rem" }}>
            <span className="text-xs tracking-widest uppercase font-bold" style={{ color: "#E8A317" }}>Chapter I</span>
          </div>
          
          <h2 className="reveal-item text-5xl md:text-7xl lg:text-8xl tracking-tighter"
            style={{ color: "#2D2D2D", fontFamily: "var(--font-display)", fontWeight: 900, marginBottom: "1.5rem" }}>
            School Days
          </h2>
          
          <div className="reveal-item border-l-4 pl-6" style={{ borderColor: "#F5C542", paddingLeft: "1.5rem" }}>
            <p className="text-xl md:text-2xl" style={{ color: "#5A5A5A", fontFamily: "var(--font-serif)", fontStyle: "italic", lineHeight: 1.6, marginBottom: "1rem" }}>
              Class 9. The word <strong style={{ color: "#2D2D2D" }}>&ldquo;IIT&rdquo;</strong> first enters the chat.
            </p>
            <p className="text-base uppercase tracking-widest opacity-60" style={{ color: "#4A3A1A", fontFamily: "var(--font-mono)", marginTop: "1rem" }}>
              Nobody warns you what&apos;s coming.
            </p>
          </div>
        </div>

        {/* Visual Cards Grid */}
        <div ref={cardsRef} className="flex flex-col lg:flex-row gap-8 relative z-10" style={{ marginTop: "4rem", marginBottom: "4rem" }}>
          
          {/* Blackboard Card */}
          <div className="school-card lg:w-3/5 rounded-2xl relative overflow-hidden shadow-2xl group transition-transform duration-500 hover:-translate-y-2 min-h-[380px] flex flex-col justify-center"
            style={{ background: "#223E22", border: "12px solid #5C4033", outline: "2px solid #3A2318", padding: "2.5rem" }}>
            {/* Chalk smudges */}
            <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 30% 50%, rgba(255,255,255,0.4) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255,255,255,0.2) 0%, transparent 40%)", filter: "blur(4px)" }} />
            
            <BlackboardAnim />
          </div>

          <div className="lg:w-2/5 flex flex-col gap-6">
            {/* Cricket Card */}
            <div className="school-card flex-1 min-h-[160px] rounded-2xl relative overflow-hidden shadow-lg group transition-all duration-500 hover:shadow-xl hover:-translate-y-1 flex flex-col justify-center"
              style={{ background: "linear-gradient(135deg, #FFFDF5 0%, #FFF3D6 100%)", border: "1px solid #FFE8B3", padding: "2rem" }}>
              <div className="absolute top-4 right-4 opacity-20 text-5xl transform group-hover:scale-110 group-hover:rotate-12 transition-transform">🏏</div>
              <div className="relative z-10 block">
                <h3 className="text-xl md:text-2xl font-bold block" style={{ color: "#6B5A2F", fontFamily: "var(--font-display)", lineHeight: "1.3", marginBottom: "0.75rem" }}>
                  Cricket after school
                </h3>
                <p className="text-sm font-medium block" style={{ color: "#8B7A4F", lineHeight: "1.6" }}>
                  The golden hours you didn&apos;t know were numbered.
                </p>
              </div>
            </div>

            {/* Dream Card */}
            <div className="school-card flex-1 min-h-[180px] rounded-2xl relative overflow-hidden shadow-[0_10px_30px_rgba(245,197,66,0.3)] group transition-all duration-500 hover:shadow-[0_15px_40px_rgba(245,197,66,0.5)] hover:-translate-y-1 flex flex-col justify-center"
              style={{ background: "linear-gradient(135deg, #F5C542 0%, #E8A317 100%)", padding: "2rem" }}>
              <div className="absolute -right-4 -bottom-6 text-[8rem] font-black opacity-10 leading-none group-hover:scale-105 transition-transform" style={{ fontFamily: "var(--font-display)" }}>
                IIT
              </div>
              <div className="relative z-10 block">
                <h3 className="text-lg md:text-xl font-bold uppercase tracking-widest block" style={{ color: "#2D2D2D", lineHeight: "1.3", marginBottom: "1rem" }}>
                  The First Spark
                </h3>
                <p className="text-sm font-medium block" style={{ color: "#4A3A1A", lineHeight: "1.6", marginBottom: "0.75rem" }}>
                  A distant dream whispered in corridors.
                </p>
                <SparkQuotesAnim />
                <p className="text-sm font-medium block" style={{ color: "#4A3A1A", lineHeight: "1.6" }}>
                  The seed was planted.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Path widens metaphor */}
        <div className="reveal-item mt-16 text-center relative block">
          <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#E8A317] to-transparent opacity-30" />
          <p className="relative inline-block px-4 text-xs tracking-widest uppercase font-bold" style={{ color: "#8B7A4F", background: "#FFF3D6", fontFamily: "var(--font-mono)" }}>
            The path ahead was bright and wide — for now.
          </p>
        </div>
      </div>
    </section>
  );
}

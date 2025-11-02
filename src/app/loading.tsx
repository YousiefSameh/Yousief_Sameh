"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function LoadingScreen() {
  const containerRef = useRef(null);
  const numberRef = useRef(null);
  const textRef = useRef(null);
  const badgeRef = useRef(null);
  const [currentNumber, setCurrentNumber] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const loadGSAP = async () => {
      try {
        const ctx = gsap.context(() => {
          // Set initial states
          gsap.set(textRef.current, { opacity: 0, y: 30 });
          gsap.set(badgeRef.current, { opacity: 0, y: 20 });

          // Create timeline
          const tl = gsap.timeline({
            onComplete: () => {
              // Increased timeout for more visible transition
              setTimeout(() => setIsComplete(true), 1500);
            },
          });

          // Counter animation - slower and more dramatic
          const counter = { value: 0 };
          tl.to(counter, {
            value: 15,
            duration: 2.5,
            ease: "power1.inOut",
            onUpdate: function () {
              setCurrentNumber(Math.floor(counter.value));
            },
          });

          // Number pulse during counting - slower and more visible
          tl.to(
            numberRef.current,
            {
              scale: 1.15,
              duration: 0.3,
              repeat: 6,
              yoyo: true,
              ease: "power2.inOut",
            },
            0
          );

          // Text reveal
          tl.to(
            textRef.current,
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power3.out",
            },
            1.0
          );

          // Badge reveal
          tl.to(
            badgeRef.current,
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "back.out(1.7)",
            },
            1.3
          );

          // Final number pop with longer hold
          tl.to(
            numberRef.current,
            {
              scale: 1.2,
              duration: 0.6,
              ease: "back.out(2)",
            },
            2.5
          );

          // Hold before fade out
          tl.to({}, { duration: 1 });

          // Slower fade out
          tl.to(containerRef.current, {
            opacity: 0,
            duration: 1.2,
            ease: "power2.inOut",
          });
        }, containerRef);

        return () => ctx.revert();
      } catch (error) {
        console.error("GSAP loading error:", error);
        // Fallback - just fade out after delay
        setTimeout(() => setIsComplete(true), 3000);
      }
    };

    loadGSAP();
  }, []);

  if (isComplete) {
    return null;
  }

  return (
    <>
      <div
        ref={containerRef}
        className="fixed inset-0 bg-black z-50 flex items-center justify-center overflow-hidden"
      >
        {/* Gradient background */}
        <div className="absolute inset-0 bg-linear-to-br from-green-500/5 via-black to-emerald-500/5" />

        {/* Animated rings */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            className="absolute border border-green-500/30 rounded-full"
            style={{
              width: "300px",
              height: "300px",
              animation: "ping 2s cubic-bezier(0, 0, 0.2, 1) infinite",
            }}
          />
          <div
            className="absolute border border-green-500/20 rounded-full"
            style={{
              width: "400px",
              height: "400px",
              animation: "ping 3s cubic-bezier(0, 0, 0.2, 1) infinite",
            }}
          />
          <div
            className="absolute border border-green-500/10 rounded-full"
            style={{
              width: "500px",
              height: "500px",
              animation: "ping 4s cubic-bezier(0, 0, 0.2, 1) infinite",
            }}
          />
        </div>

        {/* Glowing orb behind number */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            className="w-64 h-64 bg-green-500/20 rounded-full blur-3xl"
            style={{ animation: "pulse 3s ease-in-out infinite" }}
          />
        </div>

        {/* Main content */}
        <div className="relative z-10 text-center px-6">
          {/* Giant number */}
          <div className="mb-4">
            <div
              ref={numberRef}
              className="text-[140px] sm:text-[180px] md:text-[220px] font-black leading-none"
              style={{
                background: "linear-gradient(to bottom, #ffffff, #22c55e)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                textShadow: "0 0 80px rgba(34, 197, 94, 0.3)",
                letterSpacing: "-0.02em",
                willChange: "transform",
              }}
            >
              {currentNumber}
            </div>
          </div>

          {/* Text */}
          <div ref={textRef} className="space-y-4" style={{ opacity: 0 }}>
            <p className="text-xl sm:text-2xl md:text-3xl font-light text-white/80">
              years old
            </p>

            <div
              ref={badgeRef}
              className="inline-block px-5 py-3 rounded-full bg-green-500/10 border border-green-500/20 backdrop-blur-sm"
              style={{ opacity: 0 }}
            >
              <p className="text-sm sm:text-base font-medium text-green-400">
                My superpower is being{" "}
                <span className="font-bold">young & hungry</span>
              </p>
            </div>
          </div>
        </div>

        {/* Corner info */}
        <div className="absolute bottom-6 right-6 text-right">
          <p className="text-xs text-white/30 font-light uppercase tracking-widest">
            Yousief Sameh
          </p>
          <p className="text-xs text-green-500/50 font-medium">
            Alexandria, Egypt
          </p>
        </div>

        <style jsx>{`
          @keyframes ping {
            0% {
              transform: scale(1);
              opacity: 1;
            }
            75%,
            100% {
              transform: scale(1.3);
              opacity: 0;
            }
          }

          @keyframes pulse {
            0%,
            100% {
              opacity: 0.3;
              transform: scale(1);
            }
            50% {
              opacity: 0.5;
              transform: scale(1.1);
            }
          }
        `}</style>
      </div>
    </>
  );
}

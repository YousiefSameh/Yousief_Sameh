"use client";

import * as React from "react";
import { Moon, Sun, Monitor } from "lucide-react";
import { useTheme } from "next-themes";
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";

interface ModeToggleProps {
  className?: string;
  variant?: "default" | "menu";
}

export function ModeToggle({ className = "", variant = "default" }: ModeToggleProps) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [currentTheme, setCurrentTheme] = useState<string>("system");
  
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const sunRef = useRef<SVGSVGElement>(null);
  const moonRef = useRef<SVGSVGElement>(null);
  const monitorRef = useRef<SVGSVGElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useLayoutEffect(() => {
    setMounted(true);
    setCurrentTheme(theme || "system");
  }, [theme]);

  useLayoutEffect(() => {
    if (!mounted) return;

    const ctx = gsap.context(() => {
      const sun = sunRef.current;
      const moon = moonRef.current;
      const monitor = monitorRef.current;
      const glow = glowRef.current;

      if (!sun || !moon || !monitor || !glow) return;

      // Set initial states
      gsap.set([sun, moon, monitor], {
        scale: 0,
        rotation: -180,
        transformOrigin: "center center",
      });

      gsap.set(glow, {
        scale: 0,
        opacity: 0,
      });

      // Animate based on current theme
      const animateToTheme = (newTheme: string) => {
        const tl = gsap.timeline();
        
        // Hide all icons first
        tl.to([sun, moon, monitor], {
          scale: 0,
          rotation: -180,
          duration: 0.3,
          ease: "back.in(1.7)",
        });

        // Show the appropriate icon
        let targetIcon;
        let glowColor;
        
        switch (newTheme) {
          case "light":
            targetIcon = sun;
            glowColor = "#fbbf24";
            break;
          case "dark":
            targetIcon = moon;
            glowColor = "#60a5fa";
            break;
          default:
            targetIcon = monitor;
            glowColor = "#22c55e";
        }

        tl.to(targetIcon, {
          scale: 1,
          rotation: 0,
          duration: 0.5,
          ease: "elastic.out(1, 0.5)",
        }, "-=0.1");

        // Animate glow
        tl.to(glow, {
          scale: 1.2,
          opacity: 0.6,
          duration: 0.3,
          ease: "power2.out",
        }, "-=0.3")
        .to(glow, {
          scale: 1,
          opacity: 0.3,
          duration: 0.4,
          ease: "power2.out",
        });

        // Set glow color
        gsap.set(glow, { backgroundColor: glowColor });
      };

      animateToTheme(currentTheme);
    }, containerRef);

    return () => ctx.revert();
  }, [mounted, currentTheme]);

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme);
    setCurrentTheme(newTheme);
    setIsOpen(false);
    
    // Trigger button press animation
    if (buttonRef.current) {
      gsap.to(buttonRef.current, {
        scale: 0.95,
        duration: 0.1,
        yoyo: true,
        repeat: 1,
        ease: "power2.inOut",
      });
    }
  };

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
    
    if (dropdownRef.current) {
      if (!isOpen) {
        gsap.fromTo(dropdownRef.current, 
          { 
            opacity: 0, 
            y: -10, 
            scale: 0.95,
            transformOrigin: "top center"
          },
          { 
            opacity: 1, 
            y: 0, 
            scale: 1,
            duration: 0.3, 
            ease: "back.out(1.7)" 
          }
        );
      } else {
        gsap.to(dropdownRef.current, {
          opacity: 0,
          y: -10,
          scale: 0.95,
          duration: 0.2,
          ease: "power2.in",
        });
      }
    }
  };

  if (!mounted) {
    return (
      <div className={`w-10 h-10 rounded-full bg-gray-200 animate-pulse ${className}`} />
    );
  }

  const baseClasses = variant === "menu" 
    ? "relative inline-flex items-center justify-center w-12 h-12 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 backdrop-blur-sm hover:bg-black/10 dark:hover:bg-white/10 hover:border-primary/30 transition-all duration-300 cursor-pointer group"
    : "relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/5 dark:bg-black/5 border border-white/10 dark:border-black/10 backdrop-blur-sm hover:bg-white/10 dark:hover:bg-black/10 hover:border-primary/30 transition-all duration-300 cursor-pointer group";

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        ref={buttonRef}
        onClick={toggleDropdown}
        className={baseClasses}
        aria-label="Toggle theme"
        type="button"
      >
        {/* Animated Glow */}
        <div
          ref={glowRef}
          className="absolute inset-0 rounded-full blur-md opacity-30 group-hover:opacity-50 transition-opacity duration-300"
        />
        
        {/* Icons */}
        <Sun
          ref={sunRef}
          className="absolute w-5 h-5 text-amber-500"
        />
        <Moon
          ref={moonRef}
          className="absolute w-5 h-5 text-blue-400"
        />
        <Monitor
          ref={monitorRef}
          className="absolute w-5 h-5 text-primary"
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          ref={dropdownRef}
          className={`absolute ${variant === "menu" ? "top-full left-0 mt-2" : "top-full right-0 mt-2"} z-50 min-w-[120px] rounded-xl bg-white/95 dark:bg-black/95 backdrop-blur-md border border-black/10 dark:border-white/10 shadow-2xl overflow-hidden`}
        >
          <div className="py-1">
            <button
              onClick={() => handleThemeChange("light")}
              className="w-full px-4 py-3 text-left text-sm font-medium text-black dark:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors duration-200 flex items-center gap-3"
            >
              <Sun className="w-4 h-4 text-amber-500" />
              Light
            </button>
            <button
              onClick={() => handleThemeChange("dark")}
              className="w-full px-4 py-3 text-left text-sm font-medium text-black dark:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors duration-200 flex items-center gap-3"
            >
              <Moon className="w-4 h-4 text-blue-400" />
              Dark
            </button>
            <button
              onClick={() => handleThemeChange("system")}
              className="w-full px-4 py-3 text-left text-sm font-medium text-black dark:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors duration-200 flex items-center gap-3"
            >
              <Monitor className="w-4 h-4 text-primary" />
              System
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

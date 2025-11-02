"use client";

import { useLayoutEffect, useRef, useState, useEffect } from "react";
import { Terminal, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import gsap from "gsap";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Magnet from "@/components/ui/Magnet";

const MY_AGE = process.env.MY_AGE || 14;

export default function HeroSection() {
  const router = useRouter();
  const heroRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const descriptionRef = useRef<HTMLDivElement>(null);
  const techStackRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);
  const profileCardRef = useRef<HTMLDivElement>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Initial state
      gsap.set(
        [
          headlineRef.current,
          descriptionRef.current,
          techStackRef.current,
          ctaRef.current,
          imageContainerRef.current,
        ],
        {
          y: 50,
          opacity: 0,
        }
      );

      gsap.set(headlineRef.current, {
        scale: 0.5,
      });

      // Image section initial state
      gsap.set(imageContainerRef.current, {
        scale: 0.8,
        rotationY: -30,
        transformPerspective: 1000,
      });

      gsap.set(profileCardRef.current, {
        y: 100,
        opacity: 0,
        scale: 0.9,
        rotationX: 15,
      });

      // Animation timeline
      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      tl.to(
        headlineRef.current,
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
        },
        "-=0.4"
      )
        .to(
          descriptionRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
          },
          "-=0.4"
        )
        .to(
          techStackRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
          },
          "-=0.4"
        )
        .to(
          ctaRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
          },
          "-=0.4"
        )
        .to(
          imageContainerRef.current,
          {
            y: 0,
            opacity: 1,
            scale: 1,
            rotationY: 0,
            duration: 1.2,
            ease: "back.out(1.7)",
          },
          "-=0.6"
        )
        .to(
          profileCardRef.current,
          {
            y: 0,
            opacity: 1,
            scale: 1,
            rotationX: 0,
            duration: 1,
            ease: "elastic.out(1, 0.5)",
          },
          "-=0.8"
        );

      // Tech stack floating animation
      const techItems = techStackRef.current?.children;
      if (techItems) {
        gsap.to(Array.from(techItems), {
          y: -10,
          duration: 1.5,
          ease: "power1.inOut",
          stagger: {
            each: 0.2,
            repeat: -1,
            yoyo: true,
          },
        });
      }

      // Particle system animation
      const particles = particlesRef.current?.children;
      if (particles) {
        gsap.to(Array.from(particles), {
          y: "random(-50, 50)",
          x: "random(-30, 30)",
          rotation: "random(0, 360)",
          duration: "random(2, 6)",
          ease: "none",
          repeat: -1,
          yoyo: true,
          stagger: {
            each: 0.1,
            from: "random",
          },
        });
      }

      // Continuous floating animation for image container
      gsap.to(imageContainerRef.current, {
        y: -15,
        duration: 3,
        ease: "power1.inOut",
        repeat: -1,
        yoyo: true,
        delay: 2,
      });

      // Mouse movement parallax effect
      const handleMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;
        const xPos = (clientX / innerWidth - 0.5) * 2;
        const yPos = (clientY / innerHeight - 0.5) * 2;

        gsap.to(imageContainerRef.current, {
          rotationY: xPos * 5,
          rotationX: -yPos * 5,
          duration: 0.5,
          ease: "power2.out",
        });

        if (particles) {
          gsap.to(Array.from(particles), {
            x: xPos * 20,
            y: yPos * 20,
            duration: 1,
            ease: "power2.out",
            stagger: 0.02,
          });
        }
      };

      window.addEventListener("mousemove", handleMouseMove);

      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
      };
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={heroRef} className="relative h-screen bg-white dark:bg-[#222] text-black dark:text-white overflow-hidden transition-colors duration-300">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(34, 197, 94, 0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(34, 197, 94, 0.1) 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Floating Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-48 sm:w-72 lg:w-96 h-48 sm:h-72 lg:h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-1/4 right-1/4 w-48 sm:w-72 lg:w-96 h-48 sm:h-72 lg:h-96 bg-primary/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="p-[1em_1.5em] sm:p-[1.5em_2em] md:p-[2em_3em] lg:p-[2em_4em] h-screen mx-auto grid grid-cols-1 lg:grid-cols-5 items-center gap-4 sm:gap-6 lg:gap-8">
        {/* Main Headline */}
        <div className="lg:col-span-3 space-y-4 sm:space-y-5 lg:space-y-6">
          <h1
            ref={headlineRef}
            className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight"
          >
            <span className="bg-gradient-to-r from-black dark:from-white to-primary bg-clip-text text-transparent">
              Yousief Sameh
            </span>
          </h1>

          {/* Age Feature Statement */}
          <div ref={descriptionRef}>
            <p className="text-lg sm:text-xl md:text-3xl lg:text-4xl font-light text-gray-600 dark:text-gray-300 leading-relaxed mb-4 sm:mb-6">
              {MY_AGE} years old.{" "}
              <span className="text-primary font-medium">
                Frontend Developer.
              </span>
            </p>

            {/* Core Message */}
            <div className="inline-block px-4 sm:px-6 py-2 sm:py-3 rounded-xl sm:rounded-2xl bg-primary/20 border border-primary/30 backdrop-blur-md mb-4 sm:mb-6">
              <p className="text-base sm:text-lg md:text-2xl font-medium">
                My age is not a{" "}
                <span className="text-red-400 line-through">bug</span> —
                it&apos;s my <span className="text-primary">feature</span>.
              </p>
            </div>

            {/* Description */}
            <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-3xl leading-relaxed">
              Building next-generation web experiences with React, Next.js, and
              TypeScript. Crafting interfaces that move, breathe, and tell
              stories. Proving that mastery has no age limit — just dedication,
              passion, and code.
            </p>
          </div>

          {/* Tech Stack Pills */}
          <div
            ref={techStackRef}
            className="flex flex-wrap gap-2 sm:gap-3 justify-start mt-6 sm:mt-8"
          >
            {["React", "Next.js", "TypeScript", "Tailwind", "GSAP"].map(
              (tech) => (
                <div
                  key={tech}
                  className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 backdrop-blur-sm hover:bg-primary/10 hover:border-primary/30 transition-all duration-300 cursor-default group"
                >
                  <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 group-hover:text-primary transition-colors">
                    {tech}
                  </span>
                </div>
              )
            )}
          </div>

          {/* CTA Buttons */}
          <div
            ref={ctaRef}
            className="flex flex-row gap-3 sm:gap-4 justify-start mt-8 sm:mt-10 lg:mt-12"
          >
            <Magnet padding={50} disabled={false} magnetStrength={50}>
              <Button
                size="lg"
                className="group relative px-6 sm:px-8 py-3 sm:py-4 rounded-xl bg-primary text-black font-semibold overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-primary/50 text-sm sm:text-base"
                onClick={() => router.push("/projects")}
              >
                <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative flex items-center gap-2">
                  <Code2 className="w-4 h-4 sm:w-5 sm:h-5" />
                  View My Work
                </span>
              </Button>
            </Magnet>
            <Magnet padding={50} disabled={false} magnetStrength={50}>
              <Button
                size="lg"
                variant="outline"
                className="group px-6 sm:px-8 py-3 sm:py-4 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 backdrop-blur-sm font-semibold hover:bg-black/10 dark:hover:bg-white/10 hover:border-primary/30 transition-all duration-300 text-sm sm:text-base"
                onClick={() => router.push("/contact")}
              >
                <span className="flex items-center gap-2 text-black dark:text-white group-hover:text-primary">
                  <Terminal className="w-4 h-4 sm:w-5 sm:h-5" />
                  Get In Touch
                </span>
              </Button>
            </Magnet>
          </div>
        </div>

        {/* Revolutionary 3D Image Section */}
        <div className="lg:col-span-2 relative h-48 sm:h-64 md:h-80 lg:h-full flex items-center justify-center">
          {/* 3D Container with Perspective */}
          <div ref={imageContainerRef} className="relative w-full h-full max-w-xs sm:max-w-sm lg:max-w-lg perspective-1000 flex items-center justify-center">
            {/* Floating Particle System */}
            <div
              ref={particlesRef}
              className="absolute inset-0 overflow-y-hidden pointer-events-none"
            >
              {isClient && Array.from({ length: 50 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-primary rounded-full opacity-60 animate-float"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 3}s`,
                    animationDuration: `${3 + Math.random() * 4}s`,
                  }}
                />
              ))}
            </div>

            {/* Morphing Geometric Background */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-96 h-96">
                {/* Rotating Rings */}
                <div className="absolute inset-0 border-2 border-primary/30 rounded-full animate-spin-slow" />
                <div className="absolute inset-4 border-2 border-accent/40 rounded-full animate-spin-reverse" />
                <div className="absolute inset-8 border border-primary/20 rounded-full animate-pulse" />

                {/* Morphing Hexagon */}
                <div className="absolute inset-12 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full animate-morph backdrop-blur-sm" />

                {/* Floating Cubes */}
                <div className="absolute top-8 left-8 w-4 h-4 bg-primary/60 animate-float-cube transform-gpu" />
                <div className="absolute bottom-8 right-8 w-3 h-3 bg-accent/60 animate-float-cube-reverse transform-gpu" />
                <div className="absolute top-1/2 right-4 w-2 h-2 bg-primary/40 animate-bounce transform-gpu" />
              </div>
            </div>

            {/* Main 3D Image Container */}
            <div className="relative z-10 group cursor-pointer transform-gpu flex items-center justify-center">
              {/* Holographic Overlay */}
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-transparent to-accent/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-700 animate-pulse-glow" />

              {/* Magnetic Field Distortion */}
              <div className="absolute -inset-2 bg-gradient-conic from-primary/30 via-accent/20 to-primary/30 rounded-2xl opacity-0 group-hover:opacity-50 transition-all duration-500 animate-spin-slow blur-sm" />

              {/* 3D Transform Container */}
              <div className="relative transform-gpu transition-all duration-700 ease-out group-hover:scale-105 group-hover:rotate-y-12 group-hover:rotate-x-6 preserve-3d">
                {/* Glass Morphism Frame */}
                <div className="absolute -inset-3 bg-black/5 dark:bg-white/5 backdrop-blur-lg border border-black/10 dark:border-white/10 rounded-2xl shadow-2xl group-hover:shadow-primary/25 transition-all duration-500" />

                {/* Inner Glow Frame */}
                <div className="absolute -inset-1 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500 blur-sm" />

                {/* Profile Image */}
                <div
                  ref={profileCardRef}
                  className="relative overflow-y-hidden rounded-xl bg-gradient-to-br from-gray-100 to-gray-300 dark:from-gray-900 dark:to-black"
                >
                  <Image
                    src={"/me.jpg"}
                    alt="Yousief Sameh Image"
                    className="w-full h-auto transform-gpu"
                    width={500}
                    height={500}
                  />

                  {/* Scanline Effect */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/10 to-transparent h-8 animate-scanline opacity-0 group-hover:opacity-100" />
                </div>

                {/* 3D Depth Layers */}
                <div className="absolute -inset-2 bg-primary/5 rounded-xl transform translate-z-[-10px] opacity-60" />
                <div className="absolute -inset-4 bg-accent/5 rounded-xl transform translate-z-[-20px] opacity-40" />
              </div>

              {/* Interactive Light Rays */}
              <div className="absolute inset-0 overflow-y-hidden rounded-xl pointer-events-none">
                <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-primary/20 via-transparent to-accent/20 rotate-45 opacity-0 group-hover:opacity-100 transition-all duration-1000 animate-light-sweep" />
              </div>

              {/* Floating Info Cards */}
              <div className="absolute -right-8 top-1/4 transform translate-x-full opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-700 delay-200">
                <div className="bg-white/80 dark:bg-black/80 backdrop-blur-lg border border-primary/30 rounded-lg p-3 text-xs">
                  <div className="text-primary font-semibold">{MY_AGE} Years Old</div>
                  <div className="text-gray-600 dark:text-gray-400">Frontend Developer</div>
                </div>
              </div>

              <div className="absolute -left-8 bottom-1/4 transform -translate-x-full opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-700 delay-300">
                <div className="bg-white/80 dark:bg-black/80 backdrop-blur-lg border border-accent/30 rounded-lg p-3 text-xs">
                  <div className="text-accent font-semibold">React Expert</div>
                  <div className="text-gray-600 dark:text-gray-400">Next.js Specialist</div>
                </div>
              </div>
            </div>

            {/* Orbital Elements */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-1/4 left-0 w-2 h-2 bg-primary rounded-full animate-orbit-1" />
              <div className="absolute bottom-1/4 right-0 w-1 h-1 bg-accent rounded-full animate-orbit-2" />
              <div className="absolute top-1/2 right-1/4 w-1.5 h-1.5 bg-primary/60 rounded-full animate-orbit-3" />
            </div>

            {/* Energy Field */}
            <div className="absolute inset-0 bg-gradient-radial from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-all duration-1000 animate-pulse-energy pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
}

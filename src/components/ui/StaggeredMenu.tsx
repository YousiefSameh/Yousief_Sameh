"use client";

import React, { useCallback, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import Image from "next/image";
import Link from "next/link";
import { createPortal } from "react-dom";
import Magnet from "./Magnet";
import { ModeToggle } from "./mode-toggle";
import "./staggered-menu.css";

export interface StaggeredMenuSocialItem {
  label: string;
  link: string;
}

export interface StaggeredMenuItem {
  label: string;
  ariaLabel: string;
  link: string;
  subItems?: Array<{
    label: string;
    link: string;
  }>;
}

export interface StaggeredMenuProps {
  position?: "left" | "right";
  colors?: string[];
  items?: StaggeredMenuItem[];
  socialItems?: StaggeredMenuSocialItem[];
  displaySocials?: boolean;
  displayItemNumbering?: boolean;
  className?: string;
  logoUrl?: string;
  menuButtonColor?: string;
  accentColor?: string;
  isFixed: boolean;
  changeMenuColorOnOpen?: boolean;
  onMenuOpen?: () => void;
  onMenuClose?: () => void;
}

export const StaggeredMenu: React.FC<StaggeredMenuProps> = ({
  position = "right",
  colors = ["#0a0a0a", "#1a1a1a", "#22c55e"],
  items = [],
  socialItems = [],
  displaySocials = true,
  displayItemNumbering = true,
  className,
  logoUrl = "/logo.png",
  menuButtonColor = "#22c55e",
  changeMenuColorOnOpen = true,
  accentColor = "#22c55e",
  isFixed = true,
  onMenuOpen,
  onMenuClose,
}: StaggeredMenuProps) => {
  const openMenuButtonColor = "#22c55e";
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const openRef = useRef(false);

  const panelRef = useRef<HTMLDivElement | null>(null);
  const preLayersRef = useRef<HTMLDivElement | null>(null);
  const preLayerElsRef = useRef<HTMLElement[]>([]);

  const plusHRef = useRef<HTMLSpanElement | null>(null);
  const plusVRef = useRef<HTMLSpanElement | null>(null);
  const iconRef = useRef<HTMLSpanElement | null>(null);

  const textInnerRef = useRef<HTMLSpanElement | null>(null);
  const [textLines, setTextLines] = useState<string[]>(["Menu", "Close"]);

  const openTlRef = useRef<gsap.core.Timeline | null>(null);
  const closeTweenRef = useRef<gsap.core.Tween | null>(null);
  const spinTweenRef = useRef<gsap.core.Timeline | null>(null);
  const textCycleAnimRef = useRef<gsap.core.Tween | null>(null);
  const colorTweenRef = useRef<gsap.core.Tween | null>(null);

  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const busyRef = useRef(false);

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const subMenuRef = useRef<HTMLDivElement | null>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isOverSubmenuRef = useRef(false);
  const currentSubItemsRef = useRef<string | null>(null);

  useLayoutEffect(() => {
    setMounted(true);
  }, []);

  useLayoutEffect(() => {
    if (!mounted) return;

    const panel = panelRef.current;
    const preContainer = preLayersRef.current;

    if (!panel) return;

    const ctx = gsap.context(() => {
      const plusH = plusHRef.current;
      const plusV = plusVRef.current;
      const icon = iconRef.current;
      const textInner = textInnerRef.current;

      if (!plusH || !plusV || !icon || !textInner) return;

      // Set initial positions
      const offscreen = position === "left" ? -100 : 100;
      gsap.set(panel, { xPercent: offscreen, visibility: "visible" });

      if (preContainer) {
        const preLayers = Array.from(
          preContainer.querySelectorAll(".sm-prelayer")
        ) as HTMLElement[];
        preLayerElsRef.current = preLayers;
        gsap.set(preLayers, { xPercent: offscreen, visibility: "visible" });
      }

      // Set icon initial state
      gsap.set(plusH, { transformOrigin: "50% 50%", rotate: 0 });
      gsap.set(plusV, { transformOrigin: "50% 50%", rotate: 90 });
      gsap.set(icon, { rotate: 0, transformOrigin: "50% 50%" });
      gsap.set(textInner, { yPercent: 0 });

      if (toggleBtnRef.current) {
        gsap.set(toggleBtnRef.current, { color: menuButtonColor });
      }
    });

    return () => {
      ctx.revert();
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, [mounted, menuButtonColor, position]);

  const buildOpenTimeline = useCallback(() => {
    const panel = panelRef.current;
    const layers = preLayerElsRef.current;
    if (!panel) return null;

    openTlRef.current?.kill();
    if (closeTweenRef.current) {
      closeTweenRef.current.kill();
      closeTweenRef.current = null;
    }

    // Removed submenu animation setup since we now use inline sublinks

    const itemEls = Array.from(
      panel.querySelectorAll(".sm-panel-itemLabel")
    ) as HTMLElement[];
    const numberEls = Array.from(
      panel.querySelectorAll(".sm-panel-list[data-numbering] .sm-panel-item")
    ) as HTMLElement[];
    const socialTitle = panel.querySelector(
      ".sm-socials-title"
    ) as HTMLElement | null;
    const socialLinks = Array.from(
      panel.querySelectorAll(".sm-socials-link")
    ) as HTMLElement[];

    if (itemEls.length) gsap.set(itemEls, { yPercent: 140, rotate: 10 });
    if (numberEls.length)
      gsap.set(numberEls, { ["--sm-num-opacity" as any]: 0 });
    if (socialTitle) gsap.set(socialTitle, { opacity: 0 });
    if (socialLinks.length) gsap.set(socialLinks, { y: 25, opacity: 0 });

    const tl = gsap.timeline({ paused: true });

    // Animate layers
    layers.forEach((layer, i) => {
      tl.to(
        layer,
        { xPercent: 0, duration: 0.5, ease: "power4.out" },
        i * 0.07
      );
    });

    const lastTime = layers.length ? (layers.length - 1) * 0.07 : 0;
    const panelInsertTime = lastTime + (layers.length ? 0.08 : 0);
    const panelDuration = 0.65;

    // Animate panel
    tl.to(
      panel,
      { xPercent: 0, duration: panelDuration, ease: "power4.out" },
      panelInsertTime
    );

    // Animate items
    if (itemEls.length) {
      const itemsStartRatio = 0.15;
      const itemsStart = panelInsertTime + panelDuration * itemsStartRatio;

      tl.to(
        itemEls,
        {
          yPercent: 0,
          rotate: 0,
          duration: 1,
          ease: "power4.out",
          stagger: { each: 0.1, from: "start" },
        },
        itemsStart
      );

      if (numberEls.length) {
        tl.to(
          numberEls,
          {
            duration: 0.6,
            ease: "power2.out",
            ["--sm-num-opacity" as any]: 1,
            stagger: { each: 0.08, from: "start" },
          },
          itemsStart + 0.1
        );
      }
    }

    // Animate socials
    if (socialTitle || socialLinks.length) {
      const socialsStart = panelInsertTime + panelDuration * 0.4;

      if (socialTitle)
        tl.to(
          socialTitle,
          { opacity: 1, duration: 0.5, ease: "power2.out" },
          socialsStart
        );
      if (socialLinks.length) {
        tl.to(
          socialLinks,
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: "power3.out",
            stagger: { each: 0.08, from: "start" },
          },
          socialsStart + 0.04
        );
      }
    }

    openTlRef.current = tl;
    return tl;
  }, []);

  const playOpen = useCallback(() => {
    if (busyRef.current) return;
    busyRef.current = true;
    const tl = buildOpenTimeline();
    if (tl) {
      tl.eventCallback("onComplete", () => {
        busyRef.current = false;
      });
      tl.play(0);
    } else {
      busyRef.current = false;
    }
  }, [buildOpenTimeline]);

  const playClose = useCallback(() => {
    openTlRef.current?.kill();
    openTlRef.current = null;

    const panel = panelRef.current;
    const layers = preLayerElsRef.current;
    if (!panel) return;

    const all: HTMLElement[] = [...layers, panel];
    closeTweenRef.current?.kill();

    const offscreen = position === "left" ? -100 : 100;

    closeTweenRef.current = gsap.to(all, {
      xPercent: offscreen,
      duration: 0.32,
      ease: "power3.in",
      overwrite: "auto",
      onComplete: () => {
        const itemEls = Array.from(
          panel.querySelectorAll(".sm-panel-itemLabel")
        ) as HTMLElement[];
        if (itemEls.length) gsap.set(itemEls, { yPercent: 140, rotate: 10 });

        // Reset sublinks state
        setHoveredIndex(null);

        const numberEls = Array.from(
          panel.querySelectorAll(
            ".sm-panel-list[data-numbering] .sm-panel-item"
          )
        ) as HTMLElement[];
        if (numberEls.length)
          gsap.set(numberEls, { ["--sm-num-opacity" as any]: 0 });

        const socialTitle = panel.querySelector(
          ".sm-socials-title"
        ) as HTMLElement | null;
        const socialLinks = Array.from(
          panel.querySelectorAll(".sm-socials-link")
        ) as HTMLElement[];
        if (socialTitle) gsap.set(socialTitle, { opacity: 0 });
        if (socialLinks.length) gsap.set(socialLinks, { y: 25, opacity: 0 });

        busyRef.current = false;
      },
    });
  }, [position]);

  const animateIcon = useCallback((opening: boolean) => {
    const icon = iconRef.current;
    const h = plusHRef.current;
    const v = plusVRef.current;
    if (!icon || !h || !v) return;

    spinTweenRef.current?.kill();

    if (opening) {
      gsap.set(icon, { rotate: 0, transformOrigin: "50% 50%" });
      spinTweenRef.current = gsap
        .timeline({ defaults: { ease: "power4.out" } })
        .to(h, { rotate: 45, duration: 0.5 }, 0)
        .to(v, { rotate: -45, duration: 0.5 }, 0);
    } else {
      spinTweenRef.current = gsap
        .timeline({ defaults: { ease: "power3.inOut" } })
        .to(h, { rotate: 0, duration: 0.35 }, 0)
        .to(v, { rotate: 90, duration: 0.35 }, 0)
        .to(icon, { rotate: 0, duration: 0.001 }, 0);
    }
  }, []);

  const animateColor = useCallback(
    (opening: boolean) => {
      const btn = toggleBtnRef.current;
      if (!btn) return;
      colorTweenRef.current?.kill();
      if (changeMenuColorOnOpen) {
        const targetColor = opening ? openMenuButtonColor : menuButtonColor;
        colorTweenRef.current = gsap.to(btn, {
          color: targetColor,
          delay: 0.18,
          duration: 0.3,
          ease: "power2.out",
        });
      } else {
        gsap.set(btn, { color: menuButtonColor });
      }
    },
    [openMenuButtonColor, menuButtonColor, changeMenuColorOnOpen]
  );

  const animateText = useCallback((opening: boolean) => {
    const inner = textInnerRef.current;
    if (!inner) return;

    textCycleAnimRef.current?.kill();

    const currentLabel = opening ? "Menu" : "Close";
    const targetLabel = opening ? "Close" : "Menu";
    const cycles = 3;

    const seq: string[] = [currentLabel];
    let last = currentLabel;
    for (let i = 0; i < cycles; i++) {
      last = last === "Menu" ? "Close" : "Menu";
      seq.push(last);
    }
    if (last !== targetLabel) seq.push(targetLabel);
    seq.push(targetLabel);

    setTextLines(seq);
    gsap.set(inner, { yPercent: 0 });

    const lineCount = seq.length;
    const finalShift = ((lineCount - 1) / lineCount) * 100;

    textCycleAnimRef.current = gsap.to(inner, {
      yPercent: -finalShift,
      duration: 0.5 + lineCount * 0.07,
      ease: "power4.out",
    });
  }, []);

  const isMobile = useCallback(() => {
    return window.innerWidth <= 1024;
  }, []);

  const handleItemHover = useCallback(
    (index: number | null, immediate: boolean = false) => {
      if (!open) return;

      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
        hoverTimeoutRef.current = null;
      }

      const subMenu = subMenuRef.current;
      if (!subMenu) return;

      const delay = immediate ? 0 : 150;

      if (index !== null && items[index]?.subItems) {
        const newItemKey = `${index}-${items[index].label}`;
        const isNewItem = currentSubItemsRef.current !== newItemKey;

        hoverTimeoutRef.current = setTimeout(() => {
          setHoveredIndex(index);
          currentSubItemsRef.current = newItemKey;

          const subLinks = Array.from(
            subMenu.querySelectorAll(".sm-subitem")
          ) as HTMLElement[];

          gsap.killTweensOf([subMenu, ...subLinks]);

          if (isNewItem) {
            gsap.set(subLinks, { y: 20, opacity: 0 });
          }

          gsap.to(subMenu, {
            opacity: 1,
            xPercent: 0,
            duration: 0.4,
            ease: "power3.out",
          });

          gsap.to(subLinks, {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power3.out",
            stagger: {
              each: 0.08,
              from: "start",
            },
          });
        }, delay);
      } else if (!isOverSubmenuRef.current) {
        hoverTimeoutRef.current = setTimeout(() => {
          const subLinks = Array.from(
            subMenu.querySelectorAll(".sm-subitem")
          ) as HTMLElement[];
          gsap.killTweensOf([subMenu, ...subLinks]);

          gsap.to(subMenu, {
            opacity: 0,
            xPercent: 10,
            duration: 0.3,
            ease: "power2.in",
            onComplete: () => {
              setHoveredIndex(null);
              currentSubItemsRef.current = null;
            },
          });
        }, delay);
      }
    },
    [open, items]
  );

  const handleSubmenuEnter = useCallback(() => {
    isOverSubmenuRef.current = true;
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
  }, []);

  const handleSubmenuLeave = useCallback(() => {
    isOverSubmenuRef.current = false;
    handleItemHover(null);
  }, [handleItemHover]);

  const toggleMenu = useCallback(() => {
    const target = !openRef.current;
    openRef.current = target;
    setOpen(target);

    if (target) {
      onMenuOpen?.();
      playOpen();
    } else {
      onMenuClose?.();
      playClose();
    }

    animateIcon(target);
    animateColor(target);
    animateText(target);
  }, [
    playOpen,
    playClose,
    animateIcon,
    animateColor,
    animateText,
    onMenuOpen,
    onMenuClose,
  ]);

  const menuContent = mounted ? (
    <div
      className={`fixed inset-0 pointer-events-none ${
        open ? "z-[9999]" : "z-[9998]"
      }`}
      data-position={position}
      data-open={open || undefined}
    >
      {/* Prelayers */}
      <div
        ref={preLayersRef}
        className="sm-prelayers fixed inset-0 pointer-events-none"
        aria-hidden="true"
      >
        {(() => {
          const raw =
            colors && colors.length
              ? colors.slice(0, 4)
              : ["transparent", "transparent"];
          const arr = [...raw];
          return arr.map((c, i) => (
            <div
              key={i}
              className="sm-prelayer absolute inset-0"
              style={{ background: c }}
            />
          ));
        })()}
      </div>

      {/* Menu Panel */}
      <aside
        id="staggered-menu-panel"
        ref={panelRef}
        className={`staggered-menu-panel bg-[#f2fff7] dark:bg-[#222] fixed top-0 ${
          position === "right" ? "right-0" : "left-0"
        } w-full h-full flex flex-col p-[4em_1.5em_2em_1.5em] sm:p-[5em_2em_2em_2em] lg:p-[6em_4em_4em_4em] overflow-y-auto backdrop-blur-md ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
        style={{
          WebkitBackdropFilter: "blur(12px)",
        }}
        aria-hidden={!open}
      >
        <div className="sm-panel-main w-full flex flex-col gap-5">
          <ul
            className="sm-panel-list list-none m-0 p-0 flex flex-col gap-4"
            role="list"
            data-numbering={displayItemNumbering || undefined}
          >
            {items && items.length ? (
              items.map((it, idx) => (
                <li
                  className="sm-panel-itemWrap relative overflow-hidden leading-none"
                  key={it.label + idx}
                >
                  <div
                    onMouseEnter={() => handleItemHover(idx)}
                    onMouseLeave={() => {
                      if (!isOverSubmenuRef.current) {
                        handleItemHover(null);
                      }
                    }}
                  >
                    <Link
                      className="sm-panel-item relative text-black dark:text-white font-semibold text-[4rem] cursor-pointer leading-none tracking-[-2px] uppercase transition-[background,color] duration-150 ease-linear inline-block no-underline pr-[1.4em] hover:text-[var(--sm-accent,#22c55e)] dark:hover:text-[var(--sm-accent,#22c55e)]"
                      href={it.link}
                      aria-label={it.ariaLabel}
                      data-index={idx + 1}
                      onClick={(e) => {
                        if (it.subItems?.length) {
                          e.preventDefault();
                          setHoveredIndex(hoveredIndex === idx ? null : idx);
                        } else {
                          toggleMenu();
                        }
                      }}
                    >
                      <span className="sm-panel-itemLabel inline-block [transform-origin:50%_100%] will-change-transform">
                        {it.label}
                      </span>
                    </Link>

                    {/* Sublinks directly below main link */}
                    {it.subItems && it.subItems.length > 0 && (
                      <div
                        className={`sm-sublinks-container overflow-hidden transition-all duration-500 ease-out ${
                          hoveredIndex === idx
                            ? "max-h-96 opacity-100 mt-4"
                            : "max-h-0 opacity-0 mt-0"
                        }`}
                        onMouseEnter={handleSubmenuEnter}
                        onMouseLeave={handleSubmenuLeave}
                      >
                        <ul className="list-none m-0 p-0 flex flex-col gap-2 pl-8 border-l-2 border-[var(--sm-accent,#22c55e)]/20">
                          {it.subItems.map((sub, subIdx) => (
                            <li
                              key={sub.label + subIdx}
                              className="sm-subitem-wrap overflow-hidden"
                            >
                              <Link
                                href={sub.link}
                                className="sm-subitem block text-[1.8rem] font-medium text-black/70 dark:text-white/70 no-underline transition-all duration-300 hover:text-[var(--sm-accent,#22c55e)] 
                                dark:hover:text-[var(--sm-accent,#22c55e)] hover:translate-x-2 relative group py-2"
                                onClick={toggleMenu}
                              >
                                <span className="inline-block transition-transform duration-300 group-hover:scale-105">
                                  {sub.label}
                                </span>
                                <span className="absolute -left-6 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[var(--sm-accent,#22c55e)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </li>
              ))
            ) : (
              <li
                className="sm-panel-itemWrap relative overflow-hidden leading-none"
                aria-hidden="true"
              >
                <span className="sm-panel-item relative text-black dark:text-white font-semibold text-[4rem] cursor-pointer leading-none tracking-[-2px] uppercase transition-[background,color] duration-150 ease-linear inline-block no-underline pr-[1.4em]">
                  <span className="sm-panel-itemLabel inline-block [transform-origin:50%_100%] will-change-transform">
                    No items
                  </span>
                </span>
              </li>
            )}
          </ul>

          {/* Bottom Section with Mode Toggle and Socials */}
          <div className="mt-auto pt-8 flex flex-col gap-6">
            {/* Mode Toggle */}
            <div className="flex items-center gap-4">
              <ModeToggle variant="menu" />
            </div>

            {/* Social Links */}
            {displaySocials && socialItems && socialItems.length > 0 && (
              <div
                className="sm-socials flex flex-col gap-3"
                aria-label="Social links"
              >
                <h3 className="sm-socials-title m-0 text-base font-medium [color:var(--sm-accent,#22c55e)]">
                  Socials
                </h3>
                <ul
                  className="sm-socials-list list-none m-0 p-0 flex flex-row items-center gap-4 flex-wrap"
                  role="list"
                >
                  {socialItems.map((s, i) => (
                    <li key={s.label + i} className="sm-socials-item">
                      <a
                        href={s.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sm-socials-link text-[1.2rem] font-medium text-[#111] dark:text-white/90 no-underline hover:text-[var(--sm-accent,#22c55e)] transition-colors duration-300"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </aside>
    </div>
  ) : null;

  return (
    <div className="sm-scope">
      {/* Fixed Header */}
      <div
        className={
          (className ? className + " " : "") +
          "staggered-menu-header-wrapper fixed top-0 left-0 right-0 z-[10000] pointer-events-none"
        }
        style={
          accentColor
            ? ({ ["--sm-accent" as any]: accentColor } as React.CSSProperties)
            : undefined
        }
      >
        <header
          className="staggered-menu-header w-full flex items-center justify-between p-[1em_1.5em] sm:p-[1.5em_2em] md:p-[2em_3em] lg:p-[2em_4em] bg-transparent"
          aria-label="Main navigation header"
        >
          <Magnet padding={50} disabled={false} magnetStrength={50}>
            <button
              ref={toggleBtnRef}
              className="sm-toggle px-3 py-4 rounded-2xl relative inline-flex 
              bg-white dark:bg-[#333] items-center gap-[0.3rem] bg-transparent border-0 cursor-pointer font-medium leading-none overflow-visible pointer-events-auto z-[10001]"
              style={{ color: menuButtonColor }}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="staggered-menu-panel"
              onClick={toggleMenu}
              type="button"
            >
              <span
                className="sm-toggle-textWrap relative inline-block h-[1em] overflow-hidden whitespace-nowrap w-[var(--sm-toggle-width,auto)] min-w-[var(--sm-toggle-width,auto)] mr-2"
                aria-hidden="true"
              >
                <span
                  ref={textInnerRef}
                  className="sm-toggle-textInner flex flex-col leading-none"
                >
                  {textLines.map((l, i) => (
                    <span
                      className="sm-toggle-line block h-[1em] leading-none"
                      key={i}
                    >
                      {l}
                    </span>
                  ))}
                </span>
              </span>

              <span
                ref={iconRef}
                className="sm-icon relative w-[14px] h-[14px] shrink-0 inline-flex items-center justify-center [will-change:transform]"
                aria-hidden="true"
              >
                <span
                  ref={plusHRef}
                  className="sm-icon-line absolute left-1/2 top-1/2 w-full h-[2px] bg-current rounded-[2px] -translate-x-1/2 -translate-y-1/2 [will-change:transform]"
                />
                <span
                  ref={plusVRef}
                  className="sm-icon-line sm-icon-line-v absolute left-1/2 top-1/2 w-full h-[2px] bg-current rounded-[2px] -translate-x-1/2 -translate-y-1/2 [will-change:transform]"
                />
              </span>
            </button>
          </Magnet>
        </header>
      </div>

      {/* Menu Overlay in Portal */}
      {mounted &&
        typeof document !== "undefined" &&
        createPortal(menuContent, document.body)}

    </div>
  );
};

export default React.memo(StaggeredMenu);

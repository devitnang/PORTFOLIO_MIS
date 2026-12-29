"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./LiquidGlassTabBar.module.css";

export interface LiquidGlassSubItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

export interface LiquidGlassTabItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  subItems?: LiquidGlassSubItem[];
}

export interface LiquidGlassTabBarProps {
  items?: LiquidGlassTabItem[];
  value?: string;
  activeSubId?: string;
  onChange?: (id: string) => void;
  className?: string;
}

/* Filled inline SVG icons (zero external dependencies) */
const HomeIcon = () => (
  <svg viewBox="0 0 24 24" className={styles.iconSvg} fill="currentColor" aria-hidden="true">
    <path d="M11.18 3.22a1.3 1.3 0 0 1 1.64 0l7.4 6.18c.49.41.78 1.02.78 1.66v7.44A2.5 2.5 0 0 1 18.5 21h-3.75a1 1 0 0 1-1-1v-4.25a1.75 1.75 0 0 0-3.5 0V20a1 1 0 0 1-1 1H5.5A2.5 2.5 0 0 1 3 18.5v-7.44c0-.64.29-1.25.78-1.66l7.4-6.18Z" />
  </svg>
);

const ExploreIcon = () => (
  <svg viewBox="0 0 24 24" className={styles.iconSvg} fill="currentColor" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2.75a9.25 9.25 0 1 0 0 18.5 9.25 9.25 0 0 0 0-18.5Zm3.85 5.4L13.85 13.85 8.15 15.85 10.15 10.15 15.85 8.15ZM12 10.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2Z"
    />
  </svg>
);

const InboxIcon = () => (
  <svg viewBox="0 0 24 24" className={styles.iconSvg} fill="currentColor" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M6 4H18A3 3 0 0 1 21 7V17A3 3 0 0 1 18 20H6A3 3 0 0 1 3 17V7A3 3 0 0 1 6 4ZM5.2 6.7V12.6H9.4A2.6 2.6 0 0 0 14.6 12.6H18.8V6.7A0.5 0.5 0 0 0 18.3 6.2H5.7A0.5 0.5 0 0 0 5.2 6.7Z"
    />
  </svg>
);

const SavedIcon = () => (
  <svg viewBox="0 0 24 24" className={styles.iconSvg} fill="currentColor" aria-hidden="true">
    <path d="M6.75 3.5h10.5A2.25 2.25 0 0 1 19.5 5.75v14.32a.85.85 0 0 1-1.36.68L12 16.15l-6.14 4.6a.85.85 0 0 1-1.36-.68V5.75A2.25 2.25 0 0 1 6.75 3.5Z" />
  </svg>
);

const ProfileIcon = () => (
  <svg viewBox="0 0 24 24" className={styles.iconSvg} fill="currentColor" aria-hidden="true">
    <circle cx="12" cy="7.75" r="4" />
    <path d="M4.25 19.25c0-3.38 3.47-5.75 7.75-5.75s7.75 2.37 7.75 5.75c0 .83-.67 1.5-1.5 1.5H5.75c-.83 0-1.5-.67-1.5-1.5Z" />
  </svg>
);

const DEFAULT_ITEMS: LiquidGlassTabItem[] = [
  { id: "home", label: "Home", icon: <HomeIcon /> },
  { id: "explore", label: "Explore", icon: <ExploreIcon /> },
  { id: "inbox", label: "Inbox", icon: <InboxIcon /> },
  { id: "saved", label: "Saved", icon: <SavedIcon /> },
  { id: "profile", label: "Profile", icon: <ProfileIcon /> },
];

const LONG_PRESS_MS = 380;

function rubberBandClamp(
  val: number,
  min: number,
  max: number,
  overscroll = 14
): number {
  if (val < min) {
    const excess = min - val;
    return min - overscroll * (1 - Math.exp(-excess / 42));
  }
  if (val > max) {
    const excess = val - max;
    return max + overscroll * (1 - Math.exp(-excess / 42));
  }
  return val;
}

export function LiquidGlassTabBar({
  items = DEFAULT_ITEMS,
  value: controlledValue,
  activeSubId,
  onChange,
  className = "",
}: LiquidGlassTabBarProps) {
  const [internalId, setInternalId] = useState(items[0]?.id ?? "home");
  const [openMenuTabId, setOpenMenuTabId] = useState<string | null>(null);
  const [menuAnchorRight, setMenuAnchorRight] = useState<number>(8);
  const [menuOriginX, setMenuOriginX] = useState<string>("75%");
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  const activeId = controlledValue !== undefined ? controlledValue : internalId;
  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.id === activeId)
  );

  const wrapperRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const baseLayerRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const restFillRef = useRef<HTMLDivElement>(null);
  const glassShellRef = useRef<HTMLDivElement>(null);
  const blueLayerRef = useRef<HTMLDivElement>(null);

  const gestureRef = useRef({
    downX: 0,
    downTime: 0,
    didDrag: false,
    startCenterX: 0,
    touchedIdx: 0,
    longPressOpened: false,
  });

  const physicsRef = useRef({
    x: 0,
    vx: 0,
    targetX: 0,
    lift: 0,
    vLift: 0,
    targetLift: 0,
    dragging: false,
    initialized: false,
    barWidth: 0,
    barHeight: 64,
    padding: 5,
    slotWidth: 0,
    reducedMotion: false,
  });

  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const settleTimerRef = useRef<number | null>(null);
  const holdTimerRef = useRef<number | null>(null);

  const clearHoldTimer = useCallback(() => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      physicsRef.current.reducedMotion = reduced;
      const frame = window.requestAnimationFrame(() => setIsReducedMotion(reduced));
      return () => window.cancelAnimationFrame(frame);
    }
  }, []);

  useEffect(() => {
    if (!openMenuTabId) return;

    const handleOutside = (e: PointerEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpenMenuTabId(null);
      }
    };

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenuTabId(null);
    };

    document.addEventListener("pointerdown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("pointerdown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [openMenuTabId]);

  const getTabCenter = useCallback((index: number, slotW: number, pad: number) => {
    return pad + (index + 0.5) * slotW;
  }, []);

  const measureGeometry = useCallback(() => {
    const bar = barRef.current;
    if (!bar) return null;

    const rect = bar.getBoundingClientRect();
    const padding = 5;
    const barWidth = rect.width;
    const barHeight = rect.height || 64;
    const innerWidth = Math.max(0, barWidth - padding * 2);
    const slotWidth = innerWidth / Math.max(1, items.length);

    return { barWidth, barHeight, padding, slotWidth };
  }, [items.length]);

  const applyDOM = useCallback((centerX: number, vx: number, lift: number) => {
    const p = physicsRef.current;
    const lens = lensRef.current;
    const baseLayer = baseLayerRef.current;
    const restFill = restFillRef.current;
    const glassShell = glassShellRef.current;
    const blueLayer = blueLayerRef.current;

    if (!p.slotWidth || !p.barWidth || !lens) return;

    const W = p.barWidth;
    const H = p.barHeight;
    const clampedLift = Math.max(0, Math.min(1.2, lift));
    const visualLift = Math.max(0, Math.min(1, lift));

    const restW = p.slotWidth;
    const restH = H - 8;

    /* Raised iOS 26 optical droplet bulging smoothly above/below the bar */
    const liftedW = p.slotWidth + 28;
    const liftedH = H + 22;

    const speed = p.reducedMotion ? 0 : Math.abs(vx);
    const velNorm = Math.min(1, speed / 1100);
    const velStretchX = 1 + velNorm * 0.26 * visualLift;
    const velSquashY = 1 - velNorm * 0.12 * visualLift;

    const w = (restW + (liftedW - restW) * clampedLift) * velStretchX;
    const h = Math.max(restH, (restH + (liftedH - restH) * clampedLift) * velSquashY);

    const bx = centerX - w / 2;
    const by = H / 2 - h / 2;

    lens.style.opacity = "1";
    lens.style.width = `${w.toFixed(2)}px`;
    lens.style.height = `${h.toFixed(2)}px`;
    lens.style.transform = `translate3d(${bx.toFixed(2)}px, ${by.toFixed(2)}px, 0)`;

    if (restFill) {
      restFill.style.opacity = `${Math.max(0, 1 - visualLift * 2.1).toFixed(3)}`;
    }
    if (glassShell) {
      glassShell.style.opacity = `${Math.min(1, visualLift * 1.35).toFixed(3)}`;
    }

    if (blueLayer) {
      /* Stronger optical magnification inside the raised liquid droplet */
      const mag = p.reducedMotion ? 1 : 1 + 0.22 * visualLift;
      const tx = w / 2 - centerX * mag;
      const ty = h / 2 - (H / 2) * mag;
      blueLayer.style.width = `${W.toFixed(2)}px`;
      blueLayer.style.height = `${H.toFixed(2)}px`;
      blueLayer.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(
        2
      )}px, 0) scale(${mag.toFixed(4)})`;
    }

    if (baseLayer) {
      const r = Math.max(0, Math.min(w, h) / 2 - 0.05);
      const x1 = bx + r;
      const x2 = Math.max(x1, bx + w - r);
      const y1 = by;
      const y2 = by + h;

      baseLayer.style.clipPath = `path(evenodd, "M -120 -120 H ${(
        W + 120
      ).toFixed(1)} V ${(H + 120).toFixed(1)} H -120 Z M ${x1.toFixed(
        2
      )} ${y1.toFixed(2)} H ${x2.toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(
        2
      )} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} H ${x1.toFixed(
        2
      )} A ${r.toFixed(2)} ${r.toFixed(2)} 0 0 1 ${x1.toFixed(
        2
      )} ${y1.toFixed(2)} Z")`;
    }
  }, []);

  const startLoop = useCallback(() => {
    if (rafRef.current !== null) return;
    lastTimeRef.current = performance.now();

    const step = (now: number) => {
      const prev = lastTimeRef.current ?? now;
      const dt = Math.min(0.032, Math.max(0.001, (now - prev) / 1000));
      lastTimeRef.current = now;

      const p = physicsRef.current;

      const posStiffness = p.dragging ? 500 : 260;
      const posDamping = p.dragging ? 30 : 20;

      const ax = (p.targetX - p.x) * posStiffness - p.vx * posDamping;
      p.vx += ax * dt;
      p.x += p.vx * dt;

      const liftStiffness = p.targetLift > p.lift ? 410 : 260;
      const liftDamping = p.targetLift > p.lift ? 22 : 21;

      const aLift =
        (p.targetLift - p.lift) * liftStiffness - p.vLift * liftDamping;
      p.vLift += aLift * dt;
      p.lift += p.vLift * dt;
      if (p.lift < 0) p.lift = 0;

      applyDOM(p.x, p.vx, p.lift);

      const settled =
        !p.dragging &&
        Math.abs(p.targetX - p.x) < 0.06 &&
        Math.abs(p.vx) < 0.35 &&
        Math.abs(p.targetLift - p.lift) < 0.002 &&
        Math.abs(p.vLift) < 0.015;

      if (settled) {
        p.x = p.targetX;
        p.vx = 0;
        p.lift = p.targetLift;
        p.vLift = 0;
        applyDOM(p.x, 0, p.lift);
        rafRef.current = null;
        return;
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
  }, [applyDOM]);

  useEffect(() => {
    const syncLayout = () => {
      const geo = measureGeometry();
      if (!geo || !geo.slotWidth) return;

      const p = physicsRef.current;
      p.barWidth = geo.barWidth;
      p.barHeight = geo.barHeight;
      p.padding = geo.padding;
      p.slotWidth = geo.slotWidth;

      const centerX = getTabCenter(activeIndex, geo.slotWidth, geo.padding);

      if (!p.initialized) {
        p.x = centerX;
        p.targetX = centerX;
        p.initialized = true;
        applyDOM(centerX, 0, p.lift);
      } else if (!p.dragging) {
        p.targetX = centerX;
        startLoop();
      }
    };

    syncLayout();
    const ro = new ResizeObserver(syncLayout);
    if (barRef.current) ro.observe(barRef.current);
    return () => ro.disconnect();
  }, [activeIndex, applyDOM, getTabCenter, measureGeometry, startLoop]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
      }
      clearHoldTimer();
    };
  }, [clearHoldTimer]);

  const findNearestIndex = (x: number, slotW: number, pad: number) => {
    const rawIdx = Math.round((x - pad) / Math.max(1, slotW) - 0.5);
    return Math.max(0, Math.min(items.length - 1, rawIdx));
  };

  const openSubMenuForIndex = useCallback(
    (index: number) => {
      const item = items[index];
      if (!item?.subItems?.length) return;

      const p = physicsRef.current;
      const popoverW = Math.min(200, Math.max(176, p.barWidth - 16));
      const tabCenter = getTabCenter(index, p.slotWidth, p.padding);
      const minRight = 60;
      const rawRight = p.barWidth - (tabCenter + popoverW / 2);
      const clampedRight = Math.max(
        minRight,
        Math.min(Math.max(minRight, p.barWidth - popoverW - 4), rawRight)
      );
      const tabPosInPopover = tabCenter - (p.barWidth - clampedRight - popoverW);
      const originPct = Math.max(
        15,
        Math.min(85, (tabPosInPopover / popoverW) * 100)
      );

      setMenuAnchorRight(clampedRight);
      setMenuOriginX(`${originPct.toFixed(1)}%`);
      setOpenMenuTabId(item.id);
      if (typeof navigator !== "undefined" && "vibrate" in navigator) {
        try {
          navigator.vibrate(12);
        } catch {
          // Ignore devices/browsers that block vibration
        }
      }
    },
    [getTabCenter, items]
  );

  const commitTab = (index: number, withFlight = false) => {
    const clamped = Math.max(0, Math.min(items.length - 1, index));
    const targetItem = items[clamped];
    if (!targetItem) return;

    const p = physicsRef.current;
    p.targetX = getTabCenter(clamped, p.slotWidth, p.padding);

    if (withFlight) {
      p.targetLift = 1;
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
      }
      settleTimerRef.current = window.setTimeout(() => {
        if (!physicsRef.current.dragging) {
          physicsRef.current.targetLift = 0;
          startLoop();
        }
      }, 240);
    }

    if (controlledValue === undefined) setInternalId(targetItem.id);
    onChange?.(targetItem.id);
    startLoop();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const bar = barRef.current;
    if (!bar) return;
    bar.setPointerCapture(e.pointerId);

    clearHoldTimer();
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }

    const geo = measureGeometry();
    const p = physicsRef.current;
    if (geo) {
      p.barWidth = geo.barWidth;
      p.barHeight = geo.barHeight;
      p.padding = geo.padding;
      p.slotWidth = geo.slotWidth;
    }

    const rect = bar.getBoundingClientRect();
    const localX = e.clientX - rect.left;
    const touchedIdx = findNearestIndex(localX, p.slotWidth, p.padding);
    const exactCenter = getTabCenter(touchedIdx, p.slotWidth, p.padding);
    const touchedItem = items[touchedIdx];

    p.dragging = true;
    p.targetLift = 1;
    p.targetX = exactCenter;

    gestureRef.current = {
      downX: e.clientX,
      downTime: performance.now(),
      didDrag: false,
      startCenterX: exactCenter,
      touchedIdx,
      longPressOpened: false,
    };

    if (touchedItem?.subItems?.length) {
      holdTimerRef.current = window.setTimeout(() => {
        holdTimerRef.current = null;
        if (!gestureRef.current.didDrag) {
          gestureRef.current.longPressOpened = true;
          p.targetLift = 0;
          p.targetX = exactCenter;
          openSubMenuForIndex(touchedIdx);
          startLoop();
        }
      }, LONG_PRESS_MS);
    } else if (openMenuTabId) {
      setOpenMenuTabId(null);
    }

    startLoop();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = physicsRef.current;
    if (!p.dragging || gestureRef.current.longPressOpened) return;

    const deltaX = e.clientX - gestureRef.current.downX;
    if (!gestureRef.current.didDrag) {
      if (Math.abs(deltaX) <= 6) return;
      gestureRef.current.didDrag = true;
      clearHoldTimer();
      if (openMenuTabId) setOpenMenuTabId(null);
    }

    const minX = getTabCenter(0, p.slotWidth, p.padding);
    const maxX = getTabCenter(items.length - 1, p.slotWidth, p.padding);

    const nextX = gestureRef.current.startCenterX + deltaX;
    p.targetX = rubberBandClamp(nextX, minX, maxX, 14);
    startLoop();
  };

  const handlePointerUp = () => {
    clearHoldTimer();
    const p = physicsRef.current;
    if (!p.dragging) return;
    p.dragging = false;

    if (gestureRef.current.longPressOpened) {
      gestureRef.current.longPressOpened = false;
      p.targetLift = 0;
      startLoop();
      return;
    }

    const elapsed = performance.now() - gestureRef.current.downTime;
    const isQuickTap = !gestureRef.current.didDrag && elapsed < 260;

    const projectedX = gestureRef.current.didDrag
      ? p.targetX + p.vx * 0.03
      : p.targetX;
    const targetIdx = findNearestIndex(projectedX, p.slotWidth, p.padding);

    if (openMenuTabId) {
      setOpenMenuTabId(null);
    }

    if (isQuickTap) {
      commitTab(targetIdx, true);
    } else {
      p.targetLift = 0;
      commitTab(targetIdx, false);
    }
  };

  const handleSubItemSelect = (parentId: string, subId: string) => {
    setOpenMenuTabId(null);
    if (controlledValue === undefined) setInternalId(parentId);
    const parentIdx = items.findIndex((item) => item.id === parentId);
    if (parentIdx >= 0) {
      const p = physicsRef.current;
      p.targetX = getTabCenter(parentIdx, p.slotWidth, p.padding);
      p.targetLift = 0;
      startLoop();
    }
    onChange?.(subId);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const activeItem = items[activeIndex];
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setOpenMenuTabId(null);
      commitTab((activeIndex + 1) % items.length, true);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setOpenMenuTabId(null);
      commitTab((activeIndex - 1 + items.length) % items.length, true);
    } else if (e.key === "ArrowUp" && activeItem?.subItems?.length) {
      e.preventDefault();
      openSubMenuForIndex(activeIndex);
    } else if (e.key === "Home") {
      e.preventDefault();
      setOpenMenuTabId(null);
      commitTab(0, true);
    } else if (e.key === "End") {
      e.preventDefault();
      setOpenMenuTabId(null);
      commitTab(items.length - 1, true);
    }
  };

  const openMenuTab = openMenuTabId
    ? items.find((item) => item.id === openMenuTabId)
    : undefined;

  return (
    <div ref={wrapperRef} className={`${styles.wrapper} ${className}`}>
      {/* iOS 26 Context Popover Menu on Long-Press (e.g. Hold Projects -> Certificate) */}
      <AnimatePresence>
        {openMenuTab?.subItems?.length ? (
          <motion.div
            key={openMenuTab.id}
            role="menu"
            aria-label={`${openMenuTab.label} options`}
            className={styles.contextMenu}
            style={{
              right: `${menuAnchorRight}px`,
              transformOrigin: `${menuOriginX} 100%`,
            }}
            initial={
              isReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.78, y: 12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              isReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.85, y: 8, transition: { duration: 0.14 } }
            }
            transition={{
              type: "spring",
              stiffness: 420,
              damping: 26,
              mass: 0.75,
            }}
          >
            {openMenuTab.subItems.map((sub, idx) => {
              const isSelected = activeSubId === sub.id;
              return (
                <motion.button
                  key={sub.id}
                  type="button"
                  role="menuitem"
                  className={`${styles.menuRow} ${
                    isSelected ? styles.menuRowActive : ""
                  }`}
                  onClick={() => handleSubItemSelect(openMenuTab.id, sub.id)}
                  initial={isReducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: isReducedMotion ? 0 : idx * 0.04,
                    duration: 0.18,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <span className={styles.menuRowIcon} aria-hidden="true">
                    {sub.icon}
                  </span>
                  <span className={styles.menuRowLabel}>{sub.label}</span>
                  {isSelected && (
                    <span className={styles.menuActiveDot} aria-hidden="true" />
                  )}
                </motion.button>
              );
            })}
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div
        ref={barRef}
        role="tablist"
        aria-label="App Navigation"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onContextMenu={(e) => e.preventDefault()}
        className={styles.bar}
      >
        {/* Translucent glass bar base */}
        <div aria-hidden="true" className={styles.glassBase}>
          <div className={styles.baseSpecularRing} />
        </div>

        {/* Layer 1: Base icons (clipped to lens silhouette) */}
        <div ref={baseLayerRef} className={styles.baseLayer}>
          <div
            className={styles.grid}
            style={{
              gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))`,
            }}
          >
            {items.map((item, idx) => (
              <div
                key={item.id}
                role="tab"
                aria-selected={idx === activeIndex}
                aria-haspopup={item.subItems?.length ? "menu" : undefined}
                aria-expanded={
                  item.subItems?.length ? openMenuTabId === item.id : undefined
                }
                className={styles.tabItem}
              >
                <span className={styles.iconWrap}>{item.icon}</span>
                <span className={styles.label}>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Layer 2: Single Liquid Glass optical refraction droplet */}
        <div ref={lensRef} aria-hidden="true" className={styles.lens}>
          {/* Subtle rest pill fill */}
          <div ref={restFillRef} className={styles.restFill} />

          {/* Magnified active-color icon layer centered inside lens */}
          <div ref={blueLayerRef} className={styles.blueLayer}>
            <div
              className={styles.grid}
              style={{
                gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))`,
              }}
            >
              {items.map((item) => (
                <div key={item.id} className={styles.activeTabItem}>
                  <span className={styles.iconWrap}>{item.icon}</span>
                  <span className={styles.label}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Optical Liquid Glass shell with prism rainbow edge dispersion */}
          <div ref={glassShellRef} className={styles.glassShell}>
            <div className={styles.shellCausticGlow} />
            <div className={styles.shellTopDome} />
            <div className={styles.shellSpecularRing} />
            <div className={styles.shellChromaticRing} />
          </div>
        </div>
      </div>
    </div>
  );
}

export const Component = LiquidGlassTabBar;
export default LiquidGlassTabBar;

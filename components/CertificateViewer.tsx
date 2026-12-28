"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Eye,
  ExternalLink,
  X,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import LoadingImage from "./LoadingImage";
import styles from "./CertificateViewer.module.css";

interface CertificateSide {
  id: string;
  label: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

const certificateSides: CertificateSide[] = [
  {
    id: "front",
    label: "Front",
    src: "/certificate/front.png",
    alt: "Certificate of Foundation Year Course 2023-2024 — Front",
    width: 3545,
    height: 2659,
  },
  {
    id: "back",
    label: "Back",
    src: "/certificate/back.png",
    alt: "Certificate of Foundation Year Course 2023-2024 — Back",
    width: 3622,
    height: 2716,
  },
];

const MIN_ZOOM = 1;
const MAX_ZOOM = 4;
const ZOOM_STEP = 0.5;
const DOUBLE_TAP_ZOOM = 2.5;

function clamp(val: number, min: number, max: number) {
  return Math.max(min, Math.min(max, val));
}

export interface CertificateViewerProps {
  embedded?: boolean;
}

export default function CertificateViewer({
  embedded = false,
}: CertificateViewerProps) {
  const [flipDeg, setFlipDeg] = useState(0);
  const [flipCount, setFlipCount] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isGesturing, setIsGesturing] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const stageRef = useRef<HTMLDivElement>(null);
  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const zoomRef = useRef(1);
  const panRef = useRef({ x: 0, y: 0 });
  const gestureRef = useRef<{
    mode: "idle" | "pan" | "pinch";
    startDist: number;
    startZoom: number;
    startX: number;
    startY: number;
    startPanX: number;
    startPanY: number;
    moved: boolean;
    lastTapTime: number;
    singleTapTimer: number | null;
  }>({
    mode: "idle",
    startDist: 0,
    startZoom: 1,
    startX: 0,
    startY: 0,
    startPanX: 0,
    startPanY: 0,
    moved: false,
    lastTapTime: 0,
    singleTapTimer: null,
  });

  useEffect(() => {
    zoomRef.current = zoom;
  }, [zoom]);

  useEffect(() => {
    panRef.current = pan;
  }, [pan]);

  const activeIndex = ((flipDeg / 180) % 2 + 2) % 2;
  const activeSide = certificateSides[activeIndex];

  const clearPendingTap = useCallback(() => {
    if (gestureRef.current.singleTapTimer !== null) {
      window.clearTimeout(gestureRef.current.singleTapTimer);
      gestureRef.current.singleTapTimer = null;
    }
  }, []);

  const clampPan = useCallback((nextPan: { x: number; y: number }, scale: number) => {
    const stage = stageRef.current;
    if (!stage || scale <= 1) return { x: 0, y: 0 };

    const rect = stage.getBoundingClientRect();
    const maxX = Math.max(0, (rect.width * (scale - 1)) / 2);
    const maxY = Math.max(0, (rect.height * (scale - 1)) / 2);

    return {
      x: clamp(nextPan.x, -maxX, maxX),
      y: clamp(nextPan.y, -maxY, maxY),
    };
  }, []);

  const resetZoom = useCallback(() => {
    zoomRef.current = 1;
    panRef.current = { x: 0, y: 0 };
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, []);

  const applyZoomLevel = useCallback(
    (nextLevel: number) => {
      const clampedZoom = clamp(Number(nextLevel.toFixed(2)), MIN_ZOOM, MAX_ZOOM);
      const nextPan = clampPan(panRef.current, clampedZoom);
      zoomRef.current = clampedZoom;
      panRef.current = nextPan;
      setZoom(clampedZoom);
      setPan(nextPan);
    },
    [clampPan]
  );

  const openViewer = () => {
    clearPendingTap();
    setFlipDeg(0);
    setFlipCount(0);
    resetZoom();
    setLightboxOpen(true);
  };

  const closeViewer = useCallback(() => {
    clearPendingTap();
    pointersRef.current.clear();
    setIsGesturing(false);
    setLightboxOpen(false);
  }, [clearPendingTap]);

  const flipPrev = useCallback(() => {
    clearPendingTap();
    resetZoom();
    setFlipDeg((prev) => prev - 180);
    setFlipCount((prev) => prev + 1);
  }, [clearPendingTap, resetZoom]);

  const flipNext = useCallback(() => {
    clearPendingTap();
    resetZoom();
    setFlipDeg((prev) => prev + 180);
    setFlipCount((prev) => prev + 1);
  }, [clearPendingTap, resetZoom]);

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);

    const pointers = pointersRef.current;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    const g = gestureRef.current;

    if (pointers.size === 2) {
      clearPendingTap();
      const [a, b] = Array.from(pointers.values());
      const dist = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      g.mode = "pinch";
      g.startDist = dist;
      g.startZoom = zoomRef.current;
      g.moved = true;
      setIsGesturing(true);
    } else if (pointers.size === 1) {
      g.mode = zoomRef.current > 1 ? "pan" : "idle";
      g.startX = e.clientX;
      g.startY = e.clientY;
      g.startPanX = panRef.current.x;
      g.startPanY = panRef.current.y;
      g.moved = false;
      setIsGesturing(zoomRef.current > 1);
    }
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const pointers = pointersRef.current;
    if (!pointers.has(e.pointerId)) return;

    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const g = gestureRef.current;

    if (g.mode === "pinch" && pointers.size === 2) {
      const [a, b] = Array.from(pointers.values());
      const dist = Math.hypot(b.x - a.x, b.y - a.y);
      if (g.startDist > 0) {
        const nextZoom = clamp(g.startZoom * (dist / g.startDist), MIN_ZOOM, MAX_ZOOM);
        const nextPan = clampPan(panRef.current, nextZoom);
        zoomRef.current = nextZoom;
        panRef.current = nextPan;
        setZoom(nextZoom);
        setPan(nextPan);
      }
      return;
    }

    if (g.mode === "pan" && pointers.size === 1) {
      const dx = e.clientX - g.startX;
      const dy = e.clientY - g.startY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
        g.moved = true;
      }
      const nextPan = clampPan(
        { x: g.startPanX + dx, y: g.startPanY + dy },
        zoomRef.current
      );
      panRef.current = nextPan;
      setPan(nextPan);
    }
  };

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const pointers = pointersRef.current;
    pointers.delete(e.pointerId);

    const g = gestureRef.current;

    if (pointers.size === 1 && g.mode === "pinch") {
      const [remaining] = Array.from(pointers.values());
      g.mode = zoomRef.current > 1 ? "pan" : "idle";
      g.startX = remaining.x;
      g.startY = remaining.y;
      g.startPanX = panRef.current.x;
      g.startPanY = panRef.current.y;
      g.moved = true;
      setIsGesturing(zoomRef.current > 1);
      return;
    }

    if (pointers.size === 0) {
      const wasTap = !g.moved && g.mode !== "pinch";
      g.mode = "idle";
      setIsGesturing(false);

      if (wasTap) {
        const now = performance.now();
        if (now - g.lastTapTime < 280) {
          clearPendingTap();
          g.lastTapTime = 0;
          if (zoomRef.current > 1) {
            resetZoom();
          } else {
            applyZoomLevel(DOUBLE_TAP_ZOOM);
          }
        } else {
          g.lastTapTime = now;
          if (zoomRef.current <= 1) {
            clearPendingTap();
            g.singleTapTimer = window.setTimeout(() => {
              g.singleTapTimer = null;
              flipNext();
            }, 240);
          }
        }
      }
    }
  };

  useEffect(() => {
    if (!lightboxOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeViewer();
      if (e.key === "ArrowLeft") flipPrev();
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        flipNext();
      }
      if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        applyZoomLevel(zoomRef.current + ZOOM_STEP);
      }
      if (e.key === "-") {
        e.preventDefault();
        applyZoomLevel(zoomRef.current - ZOOM_STEP);
      }
      if (e.key === "0") {
        e.preventDefault();
        resetZoom();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxOpen, closeViewer, flipPrev, flipNext, applyZoomLevel, resetZoom]);

  useEffect(() => {
    return () => clearPendingTap();
  }, [clearPendingTap]);

  const zoomPercent = Math.round(zoom * 100);

  return (
    <section
      id="certificate"
      className={embedded ? "section" : styles.pageSection}
    >
      <div className={`container ${styles.inner}`}>
        {embedded && (
          <ScrollReveal direction="up">
            <h2 className="section-title">
              My <span>Certificate</span>
            </h2>
            <div className="title-divider" />
          </ScrollReveal>
        )}

        <ScrollReveal direction="up" delay={embedded ? 0.1 : 0}>
          <div className={`${styles.row} ${embedded ? styles.rowEmbedded : ""}`}>
            {embedded ? (
              <span className={styles.title}>
                Certificate of Foundation Year Course 2023-2024
              </span>
            ) : (
              <h1 className={styles.title}>
                Certificate of Foundation Year Course 2023-2024
              </h1>
            )}
            <button
              type="button"
              onClick={openViewer}
              className={styles.eyeBtn}
              aria-label="View certificate images"
              title="View certificate images"
            >
              <Eye size={18} />
            </button>
          </div>
        </ScrollReveal>
      </div>

      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            className={styles.lightboxBackdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={closeViewer}
            role="dialog"
            aria-modal="true"
            aria-label={activeSide.alt}
          >
            <div
              className={styles.lightboxBar}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.lightboxStatus}>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeSide.id}
                    className={styles.lightboxTitle}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                  >
                    {activeSide.label} ({activeIndex + 1} /{" "}
                    {certificateSides.length})
                  </motion.span>
                </AnimatePresence>
              </div>

              <span className={styles.separator} aria-hidden="true" />

              <div className={styles.lightboxControls}>
                <button
                  type="button"
                  onClick={flipPrev}
                  className={styles.lightboxBtn}
                  aria-label="Flip to previous side"
                  title="Previous side"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={flipNext}
                  className={`${styles.lightboxBtn} ${styles.flipActionBtn}`}
                  aria-label="Flip certificate"
                  title="Flip certificate"
                >
                  <motion.span
                    className={styles.flipIconSpin}
                    animate={{ rotate: prefersReducedMotion ? 0 : flipCount * 180 }}
                    transition={{ type: "spring", stiffness: 220, damping: 22 }}
                  >
                    <RotateCw size={15} />
                  </motion.span>
                  <span className={styles.flipBtnLabel}>Flip</span>
                </button>
                <button
                  type="button"
                  onClick={flipNext}
                  className={styles.lightboxBtn}
                  aria-label="Flip to next side"
                  title="Next side"
                >
                  <ChevronRight size={18} />
                </button>

                <span className={styles.separator} aria-hidden="true" />

                <a
                  href={activeSide.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.lightboxBtn}
                  aria-label="Open original image in new tab"
                  title="Open original"
                >
                  <ExternalLink size={16} />
                </a>
                <button
                  type="button"
                  onClick={closeViewer}
                  className={styles.lightboxBtn}
                  aria-label="Close image viewer"
                  title="Close"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <motion.div
              ref={stageRef}
              className={`${styles.flipStage} ${
                zoom > 1 ? styles.flipStageZoomed : ""
              }`}
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              onPointerDown={handleStagePointerDown}
              onPointerMove={handleStagePointerMove}
              onPointerUp={handleStagePointerUp}
              onPointerCancel={handleStagePointerUp}
              role="application"
              tabIndex={0}
              aria-label={`Certificate viewer (currently showing ${activeSide.label} at ${zoomPercent}% zoom). Tap to flip, pinch or double-tap to zoom.`}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  flipNext();
                }
              }}
            >
              <div
                className={`${styles.zoomLayer} ${
                  isGesturing ? styles.zoomLayerInstant : ""
                }`}
                style={{
                  transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                }}
              >
                <div className={styles.perspectiveBox}>
                  {prefersReducedMotion ? (
                    <div className={styles.reducedMotionCard}>
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeSide.id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className={styles.faceInner}
                        >
                          <LoadingImage
                            key={activeSide.id}
                            src={activeSide.src}
                            alt={activeSide.alt}
                            width={activeSide.width}
                            height={activeSide.height}
                            sizes="(max-width: 768px) 1920px, 95vw"
                            className={styles.lightboxImage}
                            loaderLabel="Loading certificate..."
                            draggable={false}
                            priority
                          />
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  ) : (
                    <motion.div
                      className={styles.flipCard}
                      animate={{ rotateY: flipDeg }}
                      transition={{
                        type: "spring",
                        stiffness: 150,
                        damping: 22,
                        mass: 0.9,
                      }}
                    >
                      {/* Front face */}
                      <div className={`${styles.flipFace} ${styles.flipFront}`}>
                        <LoadingImage
                          src={certificateSides[0].src}
                          alt={certificateSides[0].alt}
                          width={certificateSides[0].width}
                          height={certificateSides[0].height}
                          sizes="(max-width: 768px) 1920px, 95vw"
                          className={styles.lightboxImage}
                          loaderLabel="Loading front..."
                          draggable={false}
                          priority
                        />
                        {flipCount > 0 && activeIndex === 0 && (
                          <motion.div
                            key={`sheen-front-${flipCount}`}
                            className={styles.sheenOverlay}
                            initial={{ x: "-120%", opacity: 0 }}
                            animate={{ x: "140%", opacity: [0, 0.28, 0] }}
                            transition={{
                              duration: 0.75,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                          />
                        )}
                      </div>

                      {/* Back face */}
                      <div className={`${styles.flipFace} ${styles.flipBack}`}>
                        <LoadingImage
                          src={certificateSides[1].src}
                          alt={certificateSides[1].alt}
                          width={certificateSides[1].width}
                          height={certificateSides[1].height}
                          sizes="(max-width: 768px) 1920px, 95vw"
                          className={styles.lightboxImage}
                          loaderLabel="Loading back..."
                          draggable={false}
                          priority
                        />
                        {flipCount > 0 && activeIndex === 1 && (
                          <motion.div
                            key={`sheen-back-${flipCount}`}
                            className={styles.sheenOverlay}
                            initial={{ x: "-120%", opacity: 0 }}
                            animate={{ x: "140%", opacity: [0, 0.28, 0] }}
                            transition={{
                              duration: 0.75,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                          />
                        )}
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>

            <div
              className={styles.bottomControls}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.zoomBar}>
                <button
                  type="button"
                  onClick={() => applyZoomLevel(zoom - ZOOM_STEP)}
                  disabled={zoom <= MIN_ZOOM}
                  className={styles.zoomBtn}
                  aria-label="Zoom out"
                  title="Zoom out"
                >
                  <ZoomOut size={16} />
                </button>
                <button
                  type="button"
                  onClick={resetZoom}
                  className={styles.zoomPercentBtn}
                  aria-label="Reset zoom to 100%"
                  title="Reset zoom"
                >
                  {zoomPercent}%
                </button>
                <button
                  type="button"
                  onClick={() => applyZoomLevel(zoom + ZOOM_STEP)}
                  disabled={zoom >= MAX_ZOOM}
                  className={styles.zoomBtn}
                  aria-label="Zoom in"
                  title="Zoom in"
                >
                  <ZoomIn size={16} />
                </button>
              </div>

              <div className={styles.flipHint}>
                <span className={styles.hintDesktop}>
                  Click to flip · Double-click or +/- to zoom · Arrows / Space
                </span>
                <span className={styles.hintMobile}>
                  Pinch or double-tap to zoom · Tap to flip
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

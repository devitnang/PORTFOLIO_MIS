"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { MessageCircle, X, Phone, Mail, Send } from "lucide-react";
import styles from "./QuickContactWidget.module.css";

interface ContactAction {
  id: string;
  name: string;
  label: string;
  href: string;
  external?: boolean;
  icon: React.ReactNode;
}

const LinkedInIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="17"
    height="17"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const CONTACT_ITEMS: ContactAction[] = [
  {
    id: "linkedin",
    name: "LinkedIn",
    label: "LinkedIn: devitnang",
    href: "https://linkedin.com/in/devitnang",
    external: true,
    icon: <LinkedInIcon />,
  },
  {
    id: "telegram",
    name: "Telegram",
    label: "Telegram: @nangdevit",
    href: "https://t.me/nangdevit",
    external: true,
    icon: <Send size={18} />,
  },
  {
    id: "email",
    name: "Email",
    label: "Email: devit.nang@gmail.com",
    href: "mailto:devit.nang@gmail.com",
    icon: <Mail size={18} />,
  },
  {
    id: "phone",
    name: "Phone",
    label: "Phone: 088 885 8249",
    href: "tel:+855888858249",
    icon: <Phone size={18} />,
  },
];

export default function QuickContactWidget() {
  const [open, setOpen] = useState(false);
  const [activeTooltipId, setActiveTooltipId] = useState<string | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const holdTimerRef = useRef<number | null>(null);
  const hideTimerRef = useRef<number | null>(null);
  const longPressTriggeredRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  const clearTimers = () => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  };

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
        setActiveTooltipId(null);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setActiveTooltipId(null);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const handleToggle = () => {
    clearTimers();
    setActiveTooltipId(null);
    setOpen((prev) => !prev);
  };

  const handleIconPointerDown = (
    e: React.PointerEvent<HTMLAnchorElement>,
    id: string
  ) => {
    if (e.pointerType === "mouse") return;
    clearTimers();
    longPressTriggeredRef.current = false;
    holdTimerRef.current = window.setTimeout(() => {
      longPressTriggeredRef.current = true;
      setActiveTooltipId(id);
    }, 220);
  };

  const handleIconPointerUpOrCancel = (
    e: React.PointerEvent<HTMLAnchorElement>
  ) => {
    if (e.pointerType === "mouse") return;
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    if (longPressTriggeredRef.current) {
      hideTimerRef.current = window.setTimeout(() => {
        setActiveTooltipId(null);
        hideTimerRef.current = null;
      }, 900);
    }
  };

  const handleIconClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (longPressTriggeredRef.current) {
      e.preventDefault();
      longPressTriggeredRef.current = false;
      return;
    }
    clearTimers();
    setActiveTooltipId(null);
    setOpen(false);
  };

  return (
    <div ref={wrapRef} className={styles.wrapper}>
      <AnimatePresence>
        {open && (
          <div
            id="quick-contact-menu"
            role="menu"
            aria-label="Quick contact links"
            className={styles.iconStack}
          >
            {CONTACT_ITEMS.map((item, idx) => {
              const fromBottomIdx = CONTACT_ITEMS.length - 1 - idx;
              const showTooltip = activeTooltipId === item.id;
              return (
                <div key={item.id} className={styles.itemRow}>
                  <AnimatePresence>
                    {showTooltip && (
                      <motion.span
                        className={styles.tooltip}
                        role="tooltip"
                        initial={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, x: 8, scale: 0.94 }
                        }
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, x: 6, scale: 0.95 }
                        }
                        transition={{
                          duration: 0.16,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        {item.name}
                      </motion.span>
                    )}
                  </AnimatePresence>

                  <motion.a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    role="menuitem"
                    aria-label={item.label}
                    className={styles.iconBtn}
                    onMouseEnter={() => setActiveTooltipId(item.id)}
                    onMouseLeave={() => setActiveTooltipId(null)}
                    onFocus={() => setActiveTooltipId(item.id)}
                    onBlur={() => setActiveTooltipId(null)}
                    onPointerDown={(e) => handleIconPointerDown(e, item.id)}
                    onPointerUp={handleIconPointerUpOrCancel}
                    onPointerCancel={handleIconPointerUpOrCancel}
                    onContextMenu={(e) => {
                      if (longPressTriggeredRef.current) e.preventDefault();
                    }}
                    onClick={handleIconClick}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.6, y: (fromBottomIdx + 1) * 18 }
                    }
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : {
                            opacity: 0,
                            scale: 0.6,
                            y: (fromBottomIdx + 1) * 14,
                            transition: {
                              duration: 0.16,
                              delay: idx * 0.03,
                              ease: [0.4, 0, 1, 1],
                            },
                          }
                    }
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.08 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 24,
                      delay: prefersReducedMotion ? 0 : fromBottomIdx * 0.045,
                    }}
                  >
                    {item.icon}
                  </motion.a>
                </div>
              );
            })}
          </div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={handleToggle}
        className={`${styles.fab} ${open ? styles.fabOpen : ""}`}
        aria-label={open ? "Close contact menu" : "Open quick contact menu"}
        aria-expanded={open}
        aria-controls="quick-contact-menu"
        title={open ? "Close" : "Contact"}
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.8, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        whileHover={prefersReducedMotion ? undefined : { scale: 1.06 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.93 }}
        transition={{ type: "spring", stiffness: 320, damping: 24 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? "close" : "chat"}
            className={styles.fabIcon}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, rotate: -70, scale: 0.7 }
            }
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, rotate: 70, scale: 0.7 }
            }
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            {open ? <X size={21} /> : <MessageCircle size={21} />}
          </motion.span>
        </AnimatePresence>
      </motion.button>
    </div>
  );
}

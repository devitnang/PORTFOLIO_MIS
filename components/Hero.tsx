"use client";

import { useState, useEffect, useId } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LoadingImage from "./LoadingImage";
import styles from "./Hero.module.css";

const socialLinks = [
  {
    href: "https://github.com/devitnang",
    label: "GitHub",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    href: "https://linkedin.com/in/devitnang",
    label: "LinkedIn",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    href: "mailto:devit.nang@gmail.com",
    label: "Email",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
      </svg>
    ),
  },
  {
    href: "https://t.me/nangdevit",
    label: "Telegram",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M11.944 0A12 12 0 1 0 24 12 12 12 0 0 0 11.944 0zm5.78 8.275-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.46c.537-.194 1.006.131.833.94z" />
      </svg>
    ),
  },
];

const profileImages = ["/profile.jpg", "/nangdevit.jpg"];

import { TargetAndTransition } from "framer-motion";

// Preset transition variants for rich dynamic animation variety
const animationVariants: {
  initial: TargetAndTransition;
  animate: TargetAndTransition;
  exit: TargetAndTransition;
  transition: TargetAndTransition["transition"];
}[] = [
    // Style 1: 3D Flip with Spring Bounce
    {
      initial: { rotateY: -180, scale: 0.7, opacity: 0 },
      animate: { rotateY: 0, scale: 1, opacity: 1 },
      exit: { rotateY: 180, scale: 0.7, opacity: 0 },
      transition: { type: "spring", stiffness: 260, damping: 20 },
    },
    // Style 2: Morph Scale, Soft Blur & Rotation Fade
    {
      initial: { scale: 0.4, rotate: -30, opacity: 0, filter: "blur(12px)" },
      animate: { scale: 1, rotate: 0, opacity: 1, filter: "blur(0px)" },
      exit: { scale: 1.3, rotate: 30, opacity: 0, filter: "blur(12px)" },
      transition: { duration: 0.75, ease: "backOut" },
    },
    // Style 3: Orbit Slide & Elastic Spring Pop
    {
      initial: { y: 60, scale: 0.6, rotateX: 60, opacity: 0 },
      animate: { y: 0, scale: 1, rotateX: 0, opacity: 1 },
      exit: { y: -60, scale: 0.6, rotateX: -60, opacity: 0 },
      transition: { type: "spring", stiffness: 300, damping: 22 },
    },
  ];

export default function Hero() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [animStyleIdx, setAnimStyleIdx] = useState(0);
  const badgeClipId = useId();

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => {
        const next = (prev + 1) % profileImages.length;
        setAnimStyleIdx((s) => (s + 1) % animationVariants.length);
        return next;
      });
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleAvatarClick = () => {
    setActiveIdx((prev) => {
      const next = (prev + 1) % profileImages.length;
      setAnimStyleIdx((s) => (s + 1) % animationVariants.length);
      return next;
    });
  };

  const currentVariant = animationVariants[animStyleIdx];

  return (
    <section id="home" className={styles.hero}>
      <div className={styles.container}>
        {/* Main Header Block with Smooth Page Entrance Animation */}
        <motion.div
          className={styles.headerBlock}
          initial={{ opacity: 0, y: 35, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        >
          {/* Animated 3D Perspective Profile Container */}
          <motion.div
            className={styles.profileFrame}
            onClick={handleAvatarClick}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            title="Click to trigger profile animation"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          >
            <div className={styles.perspectiveWrap}>
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={profileImages[activeIdx] + animStyleIdx}
                  initial={currentVariant.initial}
                  animate={currentVariant.animate}
                  exit={currentVariant.exit}
                  transition={currentVariant.transition}
                  className={styles.motionImgWrap}
                >
                  <LoadingImage
                    key={profileImages[activeIdx]}
                    variant="avatar"
                    src={profileImages[activeIdx]}
                    alt="Devit NANG"
                    width={96}
                    height={96}
                    className={styles.avatarImg}
                    priority
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Name & Social Links */}
          <div className={styles.infoRight}>
            <motion.div
              className={styles.nameRow}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.25 }}
            >
              <h1 className={styles.nameText}>Devit NANG</h1>
              {/* Verified Blue Badge Icon with looping light sweep */}
              <span className={styles.verifiedIcon} title="Verified Profile">
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                  <defs>
                    <clipPath id={badgeClipId}>
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
                    </clipPath>
                    <linearGradient id={`${badgeClipId}-shine`} x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                      <stop offset="45%" stopColor="rgba(255,255,255,0.75)" />
                      <stop offset="55%" stopColor="rgba(255,255,255,0.9)" />
                      <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
                    fill="#1d9bf0"
                  />
                  <g clipPath={`url(#${badgeClipId})`}>
                    <rect
                      x="0"
                      y="-4"
                      width="10"
                      height="32"
                      fill={`url(#${badgeClipId}-shine)`}
                      className={styles.verifiedShine}
                    />
                  </g>
                </svg>
              </span>
            </motion.div>

            {/* Icon Links (GitHub, LinkedIn, Email, Telegram) */}
            <motion.div
              className={styles.iconLinks}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
            >
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className={styles.iconBtn}
                  aria-label={s.label}
                  title={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Subtitle Tagline Entrance Animation */}
        <motion.div
          className={styles.subtitleRow}
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.55 }}
        >
          <span className={styles.subTitleBold}>Management Information Systems</span>
          <span className={styles.subDash}> — </span>
          <span className={styles.subTitleMuted}>SETEC Institute (Year 4)</span>
        </motion.div>
      </div>
    </section>
  );
}

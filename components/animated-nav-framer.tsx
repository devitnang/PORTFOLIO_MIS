"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, useScroll, useMotionValueEvent, Variants } from "framer-motion";
import { Menu, Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";
import { LiquidGlassTabBar, LiquidGlassTabItem } from "./LiquidGlassTabBar";
import styles from "./animated-nav-framer.module.css";

const navItems = [
  { name: "Home", href: "/", hash: "#home" },
  { name: "About", href: "/#about", hash: "#about" },
  { name: "Skills", href: "/#skills", hash: "#skills" },
  { name: "Projects", href: "/#projects", hash: "#projects" },
  { name: "Contact", href: "/#contact", hash: "#contact" },
];

const mobileTabItems: LiquidGlassTabItem[] = [
  {
    id: "home",
    label: "Home",
    icon: (
      <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true">
        <path d="M11.18 3.22a1.3 1.3 0 0 1 1.64 0l7.4 6.18c.49.41.78 1.02.78 1.66v7.44A2.5 2.5 0 0 1 18.5 21h-3.75a1 1 0 0 1-1-1v-4.25a1.75 1.75 0 0 0-3.5 0V20a1 1 0 0 1-1 1H5.5A2.5 2.5 0 0 1 3 18.5v-7.44c0-.64.29-1.25.78-1.66l7.4-6.18Z" />
      </svg>
    ),
  },
  {
    id: "about",
    label: "About",
    icon: (
      <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true">
        <circle cx="12" cy="7.75" r="4" />
        <path d="M4.25 19.25c0-3.38 3.47-5.75 7.75-5.75s7.75 2.37 7.75 5.75c0 .83-.67 1.5-1.5 1.5H5.75c-.83 0-1.5-.67-1.5-1.5Z" />
      </svg>
    ),
  },
  {
    id: "skills",
    label: "Skills",
    icon: (
      <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true">
        <path d="M11.4 2.9a1.25 1.25 0 0 1 1.2 0l8.2 4.45a.85.85 0 0 1 0 1.5l-8.2 4.45a1.25 1.25 0 0 1-1.2 0L3.2 8.85a.85.85 0 0 1 0-1.5l8.2-4.45Z" />
        <path d="M3.15 11.78a.85.85 0 0 1 1.15-.33l7.32 3.97a.8.8 0 0 0 .76 0l7.32-3.97a.85.85 0 0 1 .8 1.5l-7.7 4.18a1.75 1.75 0 0 1-1.6 0l-7.7-4.18a.85.85 0 0 1-.35-1.17Z" />
        <path d="M3.15 15.63a.85.85 0 0 1 1.15-.33l7.32 3.97a.8.8 0 0 0 .76 0l7.32-3.97a.85.85 0 0 1 .8 1.5l-7.7 4.18a1.75 1.75 0 0 1-1.6 0l-7.7-4.18a.85.85 0 0 1-.35-1.17Z" />
      </svg>
    ),
  },
  {
    id: "projects",
    label: "Projects",
    icon: (
      <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true">
        <path d="M3.5 6.5A2.5 2.5 0 0 1 6 4h3.59a2 2 0 0 1 1.41.59l1.2 1.2a1 1 0 0 0 .71.29H18a2.5 2.5 0 0 1 2.5 2.5v8.92A2.5 2.5 0 0 1 18 20H6a2.5 2.5 0 0 1-2.5-2.5v-11Z" />
      </svg>
    ),
    subItems: [
      {
        id: "projects",
        label: "Projects",
        icon: (
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          </svg>
        ),
      },
      {
        id: "certificate",
        label: "Certificate",
        icon: (
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="8.5" r="5" />
            <path d="m8.8 13.1-1.3 7.4 4.5-2.4 4.5 2.4-1.3-7.4" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "contact",
    label: "Contact",
    icon: (
      <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true">
        <path d="M4.25 5.5A2.25 2.25 0 0 0 2 7.75v.5l10 5.65 10-5.65v-.5a2.25 2.25 0 0 0-2.25-2.25H4.25Z" />
        <path d="m22 10.15-9.36 5.29a1.3 1.3 0 0 1-1.28 0L2 10.15v6.1A2.25 2.25 0 0 0 4.25 18.5h15.5A2.25 2.25 0 0 0 22 16.25v-6.1Z" />
      </svg>
    ),
  },
];

const HOME_SECTION_IDS = ["home", "about", "skills", "projects", "contact"];
const HOME_SUB_IDS = ["home", "about", "skills", "projects", "certificate", "contact"];

const EXPAND_SCROLL_THRESHOLD = 80;

const containerVariants: Variants = {
  expanded: {
    y: 0,
    opacity: 1,
    width: "auto",
    transition: {
      y: { type: "spring", damping: 18, stiffness: 250 },
      opacity: { duration: 0.3 },
      type: "spring",
      damping: 20,
      stiffness: 300,
      staggerChildren: 0.07,
      delayChildren: 0.2,
    },
  },
  collapsed: {
    y: 0,
    opacity: 1,
    width: "3rem",
    transition: {
      type: "spring",
      damping: 28,
      stiffness: 300,
      when: "afterChildren",
      staggerChildren: 0.04,
      staggerDirection: -1,
    },
  },
};

const logoVariants: Variants = {
  expanded: { opacity: 1, x: 0, rotate: 0, transition: { type: "spring", damping: 15 } },
  collapsed: { opacity: 0, x: -25, rotate: -180, transition: { duration: 0.3 } },
};

const itemVariants: Variants = {
  expanded: { opacity: 1, scale: 1, transition: { type: "spring", damping: 18, stiffness: 280 } },
  collapsed: { opacity: 0, scale: 0.92, transition: { duration: 0.18 } },
};

const collapsedIconVariants: Variants = {
  expanded: { opacity: 0, scale: 0.8, transition: { duration: 0.2 } },
  collapsed: {
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      damping: 15,
      stiffness: 300,
      delay: 0.15,
    },
  },
};

export function AnimatedNavFramer() {
  const pathname = usePathname();
  const router = useRouter();
  const [isExpanded, setExpanded] = React.useState(true);
  const [theme, setTheme] = React.useState<"light" | "dark">("light");
  const [homeSection, setHomeSection] = React.useState("home");
  const [homeSubSection, setHomeSubSection] = React.useState("home");
  const activeMobileId = pathname === "/certificate" ? "projects" : homeSection;
  const activeMobileSubId = pathname === "/certificate" ? "certificate" : homeSubSection;
  const scrollLockUntilRef = React.useRef(0);

  React.useEffect(() => {
    const saved = localStorage.getItem("theme") as "light" | "dark" | null;
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial = saved || (systemDark ? "dark" : "light");
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);
  }, []);

  const toggleTheme = (e: React.MouseEvent) => {
    e.stopPropagation();
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  };

  React.useEffect(() => {
    if (pathname !== "/") return;

    const elements = HOME_SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    const subElements = HOME_SUB_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    let ticking = false;
    const updateActive = () => {
      ticking = false;
      if (Date.now() < scrollLockUntilRef.current) return;

      const probeY = window.innerHeight * 0.3;
      let activeId = elements[0].id;
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= probeY) {
          activeId = el.id;
        }
      }
      setHomeSection(activeId);

      let subId = subElements[0]?.id ?? activeId;
      for (const el of subElements) {
        if (el.getBoundingClientRect().top <= probeY) {
          subId = el.id;
        }
      }
      setHomeSubSection(subId);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const handleMobileTabChange = (id: string) => {
    if (pathname === "/") {
      scrollLockUntilRef.current = Date.now() + 800;
      setHomeSubSection(id);
      setHomeSection(id === "certificate" ? "projects" : id);
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }

    router.push(id === "home" ? "/" : `/#${id}`);
  };

  const { scrollY } = useScroll();
  const lastScrollY = React.useRef(0);
  const scrollPositionOnCollapse = React.useRef(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = lastScrollY.current;

    if (isExpanded && latest > previous && latest > 150) {
      setExpanded(false);
      scrollPositionOnCollapse.current = latest;
    } else if (
      !isExpanded &&
      latest < previous &&
      scrollPositionOnCollapse.current - latest > EXPAND_SCROLL_THRESHOLD
    ) {
      setExpanded(true);
    }

    lastScrollY.current = latest;
  });

  const handleNavClick = (e: React.MouseEvent) => {
    if (!isExpanded) {
      e.preventDefault();
      setExpanded(true);
    }
  };

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    hash: string | null
  ) => {
    e.stopPropagation();
    if (pathname === "/" && hash) {
      const target = document.querySelector(hash);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }

    if (pathname === href) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <div className={styles.navWrapper}>
        <motion.nav
          initial={{ y: -80, opacity: 0 }}
          animate={isExpanded ? "expanded" : "collapsed"}
          variants={containerVariants}
          whileHover={!isExpanded ? { scale: 1.1 } : {}}
          whileTap={!isExpanded ? { scale: 0.95 } : {}}
          onClick={handleNavClick}
          className={cn(
            styles.navContainer,
            !isExpanded && styles.collapsed
          )}
        >
          <motion.div
            variants={logoVariants}
            className={cn(styles.logo, !isExpanded && styles.pointerNone)}
            title="Devit NANG"
          >
            <Link
              href="/"
              className={styles.logoLink}
              aria-label="Go to Home"
              onClick={(e) => handleLinkClick(e, "/", "#home")}
            >
              <Image
                src="/D.png"
                alt="Devit NANG Logo"
                width={24}
                height={24}
                style={{ width: "24px", height: "24px", objectFit: "contain" }}
                priority
              />
            </Link>
          </motion.div>

          <motion.div
            className={cn(
              styles.linksWrapper,
              !isExpanded && styles.pointerNone
            )}
          >
            {navItems.map((item) => {
              const isActive =
                pathname === "/certificate" && item.hash === "#projects";
              return (
                <motion.div key={item.name} variants={itemVariants}>
                  <Link
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href, item.hash)}
                    className={cn(
                      styles.navLink,
                      isActive && styles.activeLink
                    )}
                    aria-label={item.name}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              );
            })}

            {/* Separator | */}
            <motion.span variants={itemVariants} className={styles.separator} />

            {/* Dark / Light mode toggle button */}
            <motion.button
              variants={itemVariants}
              onClick={toggleTheme}
              className={styles.themeBtn}
              aria-label="Toggle theme"
              title={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
            >
              <motion.div
                key={theme}
                initial={{ rotate: -90, scale: 0.5, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={{ rotate: 90, scale: 0.5, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {theme === "light" ? (
                  <Moon className="h-4 w-4" />
                ) : (
                  <Sun className="h-4 w-4 text-amber-400" />
                )}
              </motion.div>
            </motion.button>
          </motion.div>

          <div className={styles.collapsedIconWrapper}>
            <motion.div
              variants={collapsedIconVariants}
              animate={isExpanded ? "expanded" : "collapsed"}
            >
              <Menu className="h-5 w-5" />
            </motion.div>
          </div>
        </motion.nav>
      </div>

      {/* Mobile: minimal top-right theme toggle + bottom Liquid Glass tab bar */}
      <button
        type="button"
        onClick={toggleTheme}
        className={styles.mobileThemeBtn}
        aria-label="Toggle theme"
        title={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
      >
        {theme === "light" ? (
          <Moon size={18} />
        ) : (
          <Sun size={18} className="text-amber-400" />
        )}
      </button>

      <nav className={styles.mobileTabBarWrap} aria-label="Mobile Navigation">
        <LiquidGlassTabBar
          items={mobileTabItems}
          value={activeMobileId}
          activeSubId={activeMobileSubId}
          onChange={handleMobileTabChange}
        />
      </nav>
    </>
  );
}

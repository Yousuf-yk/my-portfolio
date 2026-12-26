import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { House, FolderGit2, BadgeCheck, Send, ArrowUp } from "lucide-react";
import gsap from "gsap";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";

const navItems = [
  { label: "Home", to: "/", icon: House },
  { label: "Projects", to: "/projects", icon: FolderGit2 },
  { label: "Certificates", to: "/about", icon: BadgeCheck },
  { label: "Contact", to: "/contact", icon: Send },
];

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const buttonStyle =
  "group relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[var(--text-secondary)] outline-none transition-colors duration-300 hover:text-[var(--text-main)] focus-visible:ring-2 focus-visible:ring-[#B86F53] sm:h-[50px] sm:w-[50px]";

function Tooltip({ text }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute bottom-full left-1/2 mb-3 hidden -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md bg-[var(--text-main)] px-2.5 py-1 text-[11px] font-medium tracking-wide text-[var(--bg-main)] opacity-0 shadow-lg transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:block"
    >
      {text}
    </span>
  );
}

function Header() {
  const location = useLocation();
  const [scrollProgress, setScrollProgress] = useState(0);
  const rootRef = useRef(null);
  const navRef = useRef(null);
  const indicatorRef = useRef(null);
  const topRef = useRef(null);
  const arrowRef = useRef(null);
  const placedRef = useRef(false);

  const scrolled = scrollProgress > 0.5;

  useEffect(() => {
    const updateProgress = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const progress =
        scrollableHeight > 0
          ? (window.scrollY / scrollableHeight) * 100
          : 0;

      setScrollProgress(Math.min(100, Math.max(0, progress)));
    };

    updateProgress();

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [location.pathname]);

  // Entrance: the dock rises, then its items follow
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap
        .timeline({ delay: 0.3 })
        .from(navRef.current, {
          y: 90,
          scale: 0.85,
          autoAlpha: 0,
          duration: 0.8,
          ease: "back.out(1.5)",
        })
        .from(
          "[data-dock]",
          { y: 18, autoAlpha: 0, duration: 0.4, stagger: 0.06, ease: "power3.out" },
          "-=0.45"
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  // Highlight that glides to the active page
  useLayoutEffect(() => {
    const place = (animate) => {
      const indicator = indicatorRef.current;
      const active = navRef.current.querySelector('[aria-current="page"]');

      if (!active) {
        gsap.to(indicator, { opacity: 0, duration: 0.2, overwrite: true });
        placedRef.current = false;
        return;
      }

      const target = {
        x: active.parentElement.offsetLeft,
        width: active.offsetWidth,
        opacity: 1,
      };

      if (animate && placedRef.current && !prefersReducedMotion()) {
        gsap.to(indicator, { ...target, duration: 0.7, ease: "expo.out", overwrite: true });
      } else {
        gsap.set(indicator, target);
      }
      placedRef.current = true;
    };

    place(true);

    const onResize = () => place(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [location.pathname]);

  // Back-to-top button pops in once the page is scrolled
  useEffect(() => {
    gsap.to(topRef.current, {
      autoAlpha: scrolled ? 1 : 0,
      y: scrolled ? 0 : 16,
      scale: scrolled ? 1 : 0.6,
      duration: prefersReducedMotion() ? 0 : 0.45,
      ease: scrolled ? "back.out(2)" : "power2.in",
      overwrite: true,
    });
  }, [scrolled]);

  // Dock effect: icons near the cursor grow
  const dockMove = (e) => {
    if (e.pointerType !== "mouse" || prefersReducedMotion()) return;

    navRef.current.querySelectorAll("[data-icon]").forEach((icon) => {
      const r = icon.parentElement.getBoundingClientRect();
      const distance = Math.abs(e.clientX - (r.left + r.width / 2));
      const strength = Math.max(0, 1 - distance / 100);

      gsap.to(icon, {
        scale: 1 + strength * 0.3,
        y: -3 * strength,
        duration: 0.25,
        ease: "power2.out",
        overwrite: true,
      });
    });
  };

  const dockLeave = () => {
    gsap.to(navRef.current.querySelectorAll("[data-icon]"), {
      scale: 1,
      y: 0,
      duration: 0.6,
      ease: "elastic.out(1, 0.5)",
      overwrite: true,
    });
  };

  const scrollToTop = () => {
    const reduced = prefersReducedMotion();

    if (!reduced) {
      // Arrow launches upward and returns from below
      gsap
        .timeline()
        .to(arrowRef.current, { y: -26, duration: 0.25, ease: "power2.in" })
        .set(arrowRef.current, { y: 26 })
        .to(arrowRef.current, { y: 0, duration: 0.4, ease: "back.out(2)" });
    }

    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <header
      ref={rootRef}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[9999] flex justify-center px-3 pb-[calc(12px+env(safe-area-inset-bottom))]"
    >
      <div className="flex flex-col items-end gap-1">

        {/* Scroll progress / Back to top */}
        <button
          ref={topRef}
          type="button"
          onClick={scrollToTop}
          aria-label={`Back to top. Page ${Math.round(scrollProgress)}% scrolled`}
          title="Back to top"
          style={{ opacity: 0, visibility: "hidden" }}
          className="pointer-events-auto relative mr-[7px] flex h-11 w-11 items-center sm:mr-[9px] justify-center rounded-full bg-[var(--bg-main)]/90 text-[var(--text-main)] shadow-[0_8px_24px_rgba(0,0,0,0.14)] outline-none backdrop-blur-2xl transition-colors hover:text-[#B86F53] focus-visible:ring-2 focus-visible:ring-[#B86F53] sm:h-[50px] sm:w-[50px]"
        >
          <svg viewBox="0 0 44 44" aria-hidden="true" className="absolute inset-0 h-full w-full -rotate-90">
            <circle cx="22" cy="22" r="20.5" fill="none" stroke="var(--border-color)" strokeWidth="1.5" />
            <circle
              cx="22"
              cy="22"
              r="20.5"
              fill="none"
              stroke="#B86F53"
              strokeWidth="2"
              strokeLinecap="round"
              pathLength="100"
              strokeDasharray="100"
              strokeDashoffset={100 - scrollProgress}
            />
          </svg>

          <span className="flex h-6 w-6 items-center justify-center overflow-hidden">
            <span ref={arrowRef} className="flex">
              <ArrowUp size={19} strokeWidth={1.8} />
            </span>
          </span>
        </button>

        {/* Navigation bar */}
        <nav
          ref={navRef}
          aria-label="Main navigation"
          onPointerMove={dockMove}
          onPointerLeave={dockLeave}
          className="pointer-events-auto relative flex max-w-full items-center gap-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-main)]/80 p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.14),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl sm:gap-2 sm:border-[#221b16]/80 sm:p-2 sm:dark:border-[#6b5a4b]"
        >
          {/* Gliding highlight */}
          <span
            ref={indicatorRef}
            aria-hidden="true"
            className="absolute left-0 top-1.5 h-11 rounded-full border border-[#B86F53]/35 bg-[#B86F53]/10 opacity-0 sm:top-2 sm:h-[50px]"
          >
            <span className="absolute bottom-1 left-1/2 h-[3px] w-3 -translate-x-1/2 rounded-full bg-[#B86F53]" />
          </span>

          {navItems.map(({ label, to, icon: Icon }) => {
            const active = location.pathname === to;

            return (
              <div key={label} data-dock>
                <Link
                  to={to}
                  aria-label={label}
                  aria-current={active ? "page" : undefined}
                  className={`${buttonStyle} ${active ? "!text-[#B86F53]" : ""}`}
                >
                  <span data-icon className="flex">
                    <Icon size={21} strokeWidth={active ? 2 : 1.6} />
                  </span>
                  <Tooltip text={label} />
                </Link>
              </div>
            );
          })}

          <span
            aria-hidden="true"
            className="mx-0.5 h-7 w-px shrink-0 bg-gradient-to-b from-transparent via-[var(--text-secondary)]/50 to-transparent sm:mx-1.5 sm:h-9"
          />

          <div data-dock>
            <AnimatedThemeToggler
              variant="circle"
              fromCenter
              duration={400}
              aria-label="Toggle light and dark theme"
              className={buttonStyle}
            />
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;
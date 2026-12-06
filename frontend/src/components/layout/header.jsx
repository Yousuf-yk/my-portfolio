
import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, LayoutGrid, Award, Mail, ArrowUp } from "lucide-react";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";

function Header() {
  const location = useLocation();
  const [scrollProgress, setScrollProgress] = useState(0);

  const navItems = [
    { label: "Home", to: "/", icon: Home },
    { label: "Projects", to: "/projects", icon: LayoutGrid },
    { label: "Certificates", to: "/about", icon: Award },
    { label: "Contact", to: "/contact", icon: Mail },
  ];

  const isActive = (item) => location.pathname === item.to;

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

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const buttonStyle =
    "group relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border-color)]/70 bg-[var(--bg-card)]/70 text-[var(--text-main)] shadow-[0_2px_5px_rgba(0,0,0,0.04),inset_0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:text-[var(--text-secondary)] hover:shadow-md active:scale-95 sm:h-[52px] sm:w-[52px]";

  const activeStyle =
    "border-[#B86F53]/50 bg-[#B86F53]/10 text-[#B86F53] shadow-[0_0_14px_rgba(184,111,83,0.45),inset_0_0_8px_rgba(184,111,83,0.18)] hover:text-[#B86F53]";

  return (
    <header className="pointer-events-none fixed inset-x-0 bottom-0 z-[9999] flex justify-center px-3 pb-[calc(12px+env(safe-area-inset-bottom))]">
      <div className="flex flex-col items-end gap-2.5">

        {/* Scroll progress / Back to top */}
        <button
          type="button"
          onClick={scrollToTop}
          aria-label={`Back to top. Page ${Math.round(scrollProgress)}% scrolled`}
          title="Back to top"
          tabIndex={scrollProgress > 0 ? 0 : -1}
          className={`pointer-events-auto relative flex h-11 w-11 items-center justify-center rounded-full p-[2px] shadow-[0_4px_14px_rgba(0,0,0,0.10)] transition-all duration-300 hover:-translate-y-0.5 active:scale-95 sm:h-[52px] sm:w-[52px] ${
            scrollProgress > 0
              ? "translate-y-0 opacity-100"
              : "pointer-events-none translate-y-3 opacity-0"
          }`}
          style={{
            background: `conic-gradient(#B86F53 ${scrollProgress}%, var(--border-color) ${scrollProgress}%)`,
          }}
        >
          <span className="flex h-full w-full items-center justify-center rounded-full border border-[var(--border-color)]/70 bg-[var(--bg-main)]/90 text-[var(--text-main)] backdrop-blur-2xl transition-colors duration-200 hover:text-[#B86F53]">
            <ArrowUp size={20} strokeWidth={2} />
          </span>
        </button>

        {/* Navigation bar */}
        <nav
          aria-label="Main navigation"
          className="pointer-events-auto flex max-w-full items-center gap-1.5 rounded-full border border-[var(--border-color)]/80 bg-[var(--bg-main)]/85 p-2 shadow-[0_4px_18px_rgba(0,0,0,0.07)] backdrop-blur-2xl sm:gap-2 sm:p-2.5"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item);

            return (
              <Link
                key={item.label}
                to={item.to}
                aria-label={item.label}
                aria-current={active ? "page" : undefined}
                title={item.label}
                className={`${buttonStyle} ${active ? activeStyle : ""}`}
              >
                <Icon
                  size={22}
                  strokeWidth={active ? 2 : 1.7}
                  className={`transition-all duration-200 group-hover:scale-105 sm:h-6 sm:w-6 ${
                    active
                      ? "[filter:drop-shadow(0_0_5px_rgba(184,111,83,0.9))]"
                      : ""
                  }`}
                />
              </Link>
            );
          })}

          <span
            aria-hidden="true"
            className="mx-1 h-8 w-px shrink-0 bg-[var(--border-color)] sm:mx-2 sm:h-10"
          />

          <AnimatedThemeToggler
            variant="circle"
            fromCenter
            duration={400}
            aria-label="Toggle light and dark theme"
            className={`${buttonStyle} hover:rotate-[-8deg]`}
          />
        </nav>
      </div>
    </header>
  );
}

export default Header;

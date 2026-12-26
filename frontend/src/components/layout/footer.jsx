import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { HiArrowUpRight } from "react-icons/hi2";
import gsap from "gsap";

const pages = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Certificates", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const socials = [
  { label: "GitHub", icon: FaGithub, url: "https://github.com/Yousuf-yk" },
  { label: "LinkedIn", icon: FaLinkedin, url: "https://www.linkedin.com/in/yousuf-khan06" },
  { label: "Instagram", icon: FaInstagram, url: "https://www.instagram.com/_yousuf.yk_" },
  { label: "X", icon: FaXTwitter, url: "https://x.com/yousufKhan_20" },
];

const stack = ["React", "Node.js", "Express", "PostgreSQL", "Tailwind CSS"];

const heading =
  "mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B86F53]";

const linkStyle =
  "group inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-main)]";

const bengaluruTime = () =>
  new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date());

function Footer() {
  const year = new Date().getFullYear();
  const rootRef = useRef(null);
  const [time, setTime] = useState(bengaluruTime);

  // Live local time
  useEffect(() => {
    const id = setInterval(() => setTime(bengaluruTime()), 10000);
    return () => clearInterval(id);
  }, []);

  // Animate once when the footer comes into view (works across route changes)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timeline;
    const ctx = gsap.context(() => {
      timeline = gsap
        .timeline({ paused: true, defaults: { ease: "power3.out" } })
        .from("[data-foot]", { y: 24, autoAlpha: 0, duration: 0.6, stagger: 0.08 })
        .from("[data-letter]", { yPercent: 100, duration: 0.7, stagger: 0.04 }, "-=0.3");
    }, rootRef);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        timeline.play();
        observer.disconnect();
      },
      { threshold: 0.1 }
    );
    observer.observe(rootRef.current);

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    // Bottom padding keeps the floating nav bar from covering the footer
    <footer
      ref={rootRef}
      className="overflow-hidden border-t border-[var(--border-color)] pb-28"
    >
      <div className="mx-auto max-w-4xl px-4 pt-10 sm:px-8">
        {/* Call to action */}
        <div
          data-foot
          className="flex flex-col gap-4 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p className="font-serif text-xl font-semibold text-[var(--text-main)] sm:text-2xl">
              Have an idea? Let's build it.
            </p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              I'm happy to talk about projects, code and new technology.
            </p>
          </div>

          <Link
            to="/contact"
            className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--text-main)] px-5 py-3 text-sm font-semibold text-[var(--bg-main)] transition-colors hover:bg-[#9d5642] hover:text-white"
          >
            Get in touch
            <HiArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Columns */}
        <div className="mt-10 grid grid-cols-2 gap-8 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div data-foot className="col-span-2 md:col-span-1">
            <p className="font-serif text-lg font-semibold text-[var(--text-main)]">
              Yousuf Khan
            </p>
            <p className="mt-1 max-w-xs text-sm leading-6 text-[var(--text-secondary)]">
              Full-Stack Developer and BCA student, building useful applications and exploring AI and ML.
            </p>
            <p className="mt-3 text-xs text-[var(--text-secondary)]">
              ⌖ Bengaluru, India · <span className="tabular-nums">{time}</span>
            </p>
          </div>

          <nav data-foot aria-label="Footer">
            <p className={heading}>Explore</p>
            <ul className="space-y-2">
              {pages.map((page) => (
                <li key={page.to}>
                  <Link to={page.to} className={linkStyle}>
                    <span className="h-px w-0 bg-[#B86F53] transition-all duration-300 group-hover:w-3" />
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div data-foot>
            <p className={heading}>Connect</p>
            <ul className="space-y-2">
              {socials.map(({ label, icon: Icon, url }) => (
                <li key={label}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className={linkStyle}>
                    <Icon className="transition-colors group-hover:text-[#B86F53]" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div data-foot className="col-span-2 md:col-span-1">
            <p className={heading}>Built with</p>
            <ul className="flex flex-wrap gap-1.5 md:block md:space-y-2">
              {stack.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-[var(--border-color)] px-2.5 py-1 text-xs text-[var(--text-secondary)] md:rounded-none md:border-0 md:p-0 md:text-sm"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Large signature */}
        <p
          aria-hidden="true"
          className="mt-10 flex select-none justify-center overflow-hidden font-serif text-[17vw] font-bold leading-none text-[var(--text-main)] opacity-10 md:text-[9.5rem]"
        >
          {"YOUSUF".split("").map((letter, i) => (
            <span key={i} data-letter className="inline-block">
              {letter}
            </span>
          ))}
        </p>

        {/* Bottom line */}
        <div className="flex flex-col items-center gap-1 border-t border-[var(--border-color)] pt-4 text-xs text-[var(--text-secondary)] sm:flex-row sm:justify-between">
          <p>© {year} Yousuf Khan. All rights reserved.</p>
          <p>Designed & built in Bengaluru.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaQrcode,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Link } from "react-router-dom";

import yousufImg from "../../assets/photos/hero.jpeg";
import qrImg from "../../assets/photos/qr.png";
import GithubActivity from "./GithubActivity.jsx";
import { MorphingText } from "@/components/ui/morphing-text";

gsap.registerPlugin(ScrollTrigger);

const NAME = "YOUSUF KHAN";

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Pointer effects ---------- */

// Buttons drift toward the cursor, then spring back.
const magnetMove = (e) => {
  if (e.pointerType !== "mouse" || prefersReducedMotion()) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  gsap.to(el, {
    x: (e.clientX - r.left - r.width / 2) * 0.3,
    y: (e.clientY - r.top - r.height / 2) * 0.3,
    duration: 0.3,
    ease: "power3.out",
    overwrite: "auto",
  });
};

const magnetLeave = (e) => {
  gsap.to(e.currentTarget, {
    x: 0,
    y: 0,
    duration: 0.7,
    ease: "elastic.out(1, 0.4)",
    overwrite: "auto",
  });
};

// Soft light that follows the cursor across a card.
const spotlightMove = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

const Spotlight = () => (
  <span
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
    style={{
      background:
        "radial-gradient(220px circle at var(--mx) var(--my), color-mix(in srgb, var(--text-main) 12%, transparent), transparent 70%)",
    }}
  />
);

// The light streak that sweeps across the photo and QR.
const Shine = ({ tint }) => (
  <span
    aria-hidden="true"
    data-shine
    className="pointer-events-none absolute inset-0 opacity-0"
    style={{
      background: `linear-gradient(115deg, transparent 30%, ${tint} 50%, transparent 70%)`,
    }}
  />
);

function Home() {
  const rootRef = useRef(null);
  const topTrackRef = useRef(null);
  const bottomTrackRef = useRef(null);
  const tiltRef = useRef(null);
  const flipperRef = useRef(null);
  const glowRef = useRef(null);
  const ctxRef = useRef(null);
  const marqueesRef = useRef([]);
  const flippedRef = useRef(false);
  const [flipped, setFlipped] = useState(false);

  const playShine = (delay = 0) => {
    gsap.fromTo(
      rootRef.current.querySelectorAll("[data-shine]"),
      { xPercent: -110, opacity: 1 },
      {
        xPercent: 110,
        opacity: 1,
        duration: 1,
        delay,
        ease: "power2.inOut",
        overwrite: true,
      }
    );
  };

  const toggleFlip = () => {
    const next = !flippedRef.current;
    flippedRef.current = next;
    setFlipped(next);

    const reduced = prefersReducedMotion();

    ctxRef.current.add(() => {
      gsap.to(flipperRef.current, {
        rotationY: next ? 180 : 0,
        duration: reduced ? 0 : 1,
        ease: "back.out(1.4)",
        overwrite: "auto",
      });

      if (reduced) return;

      // Lift off the page, then settle back.
      gsap.fromTo(
        flipperRef.current,
        { scale: 1 },
        { scale: 1.12, duration: 0.4, yoyo: true, repeat: 1, ease: "power2.out" }
      );

      // Glow flares behind the card.
      gsap.fromTo(
        glowRef.current,
        { opacity: 0, scale: 0.8, rotation: 0 },
        {
          keyframes: [
            { opacity: 0.9, scale: 1.15, duration: 0.5 },
            { opacity: 0, scale: 1.3, duration: 0.9 },
          ],
          rotation: 180,
          overwrite: true,
        }
      );

      playShine(0.45);
    });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // First row: Left to Right. Second row: Right to Left.
      marqueesRef.current = [
        gsap.fromTo(
          topTrackRef.current,
          { xPercent: -50 },
          { xPercent: 0, duration: 25, ease: "none", repeat: -1 }
        ),
        gsap.to(bottomTrackRef.current, {
          xPercent: -50,
          duration: 25,
          ease: "none",
          repeat: -1,
        }),
      ];

      if (prefersReducedMotion()) {
        marqueesRef.current.forEach((tween) => tween.pause());
        return;
      }

      // Entrance sequence
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from("[data-avatar]", {
          scale: 0.6,
          rotation: -8,
          autoAlpha: 0,
          duration: 1,
          ease: "back.out(1.6)",
        })
        .from(
          "[data-letter]",
          { yPercent: 110, duration: 0.7, stagger: 0.04 },
          "-=0.7"
        )
        .from(
          "[data-meta]",
          { x: -16, autoAlpha: 0, duration: 0.5, stagger: 0.1 },
          "-=0.5"
        )
        .from(
          "[data-intro]",
          { y: 20, autoAlpha: 0, duration: 0.6, stagger: 0.12 },
          "-=0.3"
        )
        .from(
          "[data-card]",
          { y: 30, autoAlpha: 0, duration: 0.6, stagger: 0.12 },
          "-=0.4"
        )
        .from(
          "[data-social]",
          {
            y: 16,
            scale: 0.8,
            autoAlpha: 0,
            duration: 0.5,
            stagger: 0.06,
            ease: "back.out(2)",
          },
          "-=0.3"
        )
        .add(() => playShine(), 0.9);

      // Reveal the lower sections as they scroll into view
      gsap.utils.toArray("[data-scroll]").forEach((el) => {
        gsap.from(el, {
          y: 40,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top bottom-=20", once: true },
        });
      });
    }, rootRef);

    ctxRef.current = ctx;
    return () => ctx.revert();
  }, []);

  /* 3D tilt on the photo (mouse only) */
  const tiltMove = (e) => {
    if (e.pointerType !== "mouse" || prefersReducedMotion()) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(tiltRef.current, {
      rotationY: px * 22,
      rotationX: -py * 22,
      transformPerspective: 800,
      duration: 0.4,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const tiltLeave = () => {
    gsap.to(tiltRef.current, {
      rotationX: 0,
      rotationY: 0,
      duration: 0.8,
      ease: "elastic.out(1, 0.5)",
      overwrite: "auto",
    });
  };

  const setMarqueeSpeed = (timeScale) => {
    if (prefersReducedMotion()) return;
    gsap.to(marqueesRef.current, { timeScale, duration: 0.6 });
  };

  const socials = [
    {
      name: "GitHub",
      icon: <FaGithub />,
      url: "https://github.com/Yousuf-yk",
    },
    {
      name: "LinkedIn",
      icon: <FaLinkedin />,
      url: "https://www.linkedin.com/in/yousuf-khan06",
    },
    {
      name: "Instagram",
      icon: <FaInstagram />,
      url: "https://www.instagram.com/_yousuf.yk_",
    },
    {
      name: "X",
      icon: <FaXTwitter />,
      url: "https://x.com/yousufKhan_20",
    },
  ];

  const profileCards = [
    {
      title: "GitHub",
      text: "Explore my projects",
      action: "Visit",
      Icon: FaGithub,
      url: "https://github.com/Yousuf-yk",
    },
    {
      title: "LinkedIn",
      text: "Let's connect",
      action: "Connect",
      Icon: FaLinkedin,
      url: "https://www.linkedin.com/in/yousuf-khan06",
    },
  ];

  const techStack = [
    { name: "React", src: "/svg/React.svg" },
    { name: "Node.js", src: "/svg/Node.js.svg" },
    { name: "Express", src: "/svg/Express.svg" },
    { name: "PostgreSQL", src: "/svg/PostgresSQL.svg" },
    { name: "Tailwind CSS", src: "/svg/tailwind.svg" },
  ];

  const additionalSkills = [
    "JavaScript",
    "Python",
    "Git",
    "GitHub",
    "Docker",
    "AWS",
  ];

  const faceStyle = {
    backfaceVisibility: "hidden",
    WebkitBackfaceVisibility: "hidden",
  };

  const edgeFade = {
    maskImage:
      "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
    WebkitMaskImage:
      "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
  };

  return (
    <>
      <main
        ref={rootRef}
        className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)]"
      >
        <section className="mx-auto max-w-4xl px-3 py-8 sm:px-8 sm:py-10">

          {/* Profile Header */}
          <div className="flex items-center gap-4 sm:gap-8">

            {/* Profile Image (flips to show QR) */}
            <div
              data-avatar
              onPointerMove={tiltMove}
              onPointerLeave={tiltLeave}
              className="relative h-24 w-24 shrink-0 sm:h-36 sm:w-36"
            >
              {/* Glow */}
              <div
                ref={glowRef}
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 rounded-3xl opacity-0 blur-xl"
                style={{
                  background:
                    "conic-gradient(from 0deg, #f5d38a, #a78bfa, #67e8f9, #f5d38a)",
                }}
              />

              <div ref={tiltRef} className="relative h-full w-full">
                {/* Flip container */}
                <div
                  role="button"
                  tabIndex={0}
                  aria-label={flipped ? "Show profile photo" : "Show QR code"}
                  onClick={toggleFlip}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleFlip();
                    }
                  }}
                  className="h-full w-full cursor-pointer"
                  style={{ perspective: "1000px" }}
                >
                  <div
                    ref={flipperRef}
                    className="relative h-full w-full"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    {/* Front: profile photo */}
                    <div
                      style={faceStyle}
                      className="absolute inset-0 overflow-hidden rounded-xl border border-[var(--text-main)]/20 shadow-lg sm:rounded-2xl"
                    >
                      <img
                        src={yousufImg}
                        alt="Yousuf Khan"
                        className="h-full w-full object-cover"
                      />
                      <Shine tint="rgba(255,255,255,0.7)" />
                    </div>

                    {/* Back: QR code */}
                    <div
                      style={{ ...faceStyle, transform: "rotateY(180deg)" }}
                      className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-xl border border-[var(--text-main)]/20 bg-white p-2 shadow-lg sm:rounded-2xl"
                    >
                      <img
                        src={qrImg}
                        alt="QR code"
                        className="h-full w-full object-contain"
                      />
                      <Shine tint="rgba(167,139,250,0.55)" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Small QR icon - top right of the image */}
              <button
                type="button"
                onClick={toggleFlip}
                aria-label={flipped ? "Show profile photo" : "Show QR code"}
                aria-pressed={flipped}
                title={flipped ? "Show photo" : "Show QR"}
                className="absolute -right-2 -top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full border border-[var(--text-main)]/30 bg-[var(--bg-main)] text-sm text-[var(--text-main)] shadow-sm transition-colors hover:bg-[var(--text-main)] hover:text-[var(--bg-main)] sm:h-8 sm:w-8 sm:text-base"
              >
                <FaQrcode />
              </button>
            </div>

            {/* Profile Information */}
            <div className="min-w-0">
              <h1
                aria-label={NAME}
                className="flex flex-wrap gap-x-[0.3em] text-xl font-bold tracking-tight sm:text-3xl lg:text-4xl"
              >
                {NAME.split(" ").map((word) => (
                  <span
                    key={word}
                    aria-hidden="true"
                    className="inline-flex overflow-hidden"
                  >
                    {word.split("").map((letter, i) => (
                      <span key={i} data-letter className="inline-block">
                        {letter}
                      </span>
                    ))}
                  </span>
                ))}
              </h1>

              {/* X Profile Link */}
              <a
                data-meta
                href="https://x.com/yousufKhan_20"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-main)] sm:text-sm"
              >
                @yousufKhan_20
                <FaXTwitter className="text-xs" />
              </a>

              <div data-meta className="mt-0 sm:mt-1">
                <MorphingText
                  texts={["Full-Stack Developer", "AI Engineer"]}
                />
              </div>

              <div
                data-meta
                className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--text-main)] sm:mt-3 sm:gap-3 sm:text-sm"
              >
                <span>⌖ Bengaluru, India</span>
                <span className="hidden sm:inline">·</span>
                <span>BCA Student</span>
              </div>
            </div>
          </div>

          {/* Introduction */}
          <div className="mt-8 space-y-4 text-[var(--text-secondary)]">
            <p data-intro className="flex items-start gap-3">
              <span>●</span>
              <span>
                Hi, I'm a{" "}
                <strong className="text-[var(--text-main)]">
                  Full-Stack Developer
                </strong>{" "}
                who enjoys building useful applications.
              </span>
            </p>

            <p data-intro className="flex items-start gap-3">
              <span>●</span>
              <span>
                I work with{" "}
                <strong className="text-[var(--text-main)]">
                  React, Node.js, Express and PostgreSQL
                </strong>{" "}
                to build and deploy full-stack applications.
              </span>
            </p>

            <p data-intro className="flex items-start gap-3">
              <span>●</span>
              <span>
                Exploring{" "}
                <strong className="text-[var(--text-main)]">
                  AI ML
                </strong>
                , learning new technologies and turning ideas into real products.
              </span>
            </p>
          </div>

          {/* Profile Cards */}
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {profileCards.map(({ title, text, action, Icon, url }) => (
              <a
                key={title}
                data-card
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                onPointerMove={spotlightMove}
                className="group relative flex items-center justify-between gap-3 overflow-hidden border border-dashed border-[var(--text-secondary)]/40 p-4 transition-colors hover:border-[var(--text-main)]"
              >
                <Spotlight />

                <div className="flex items-center gap-3">
                  <Icon className="text-3xl transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110" />

                  <div>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="text-sm text-[var(--text-secondary)]">
                      {text}
                    </p>
                  </div>
                </div>

                <span className="border border-[var(--text-secondary)]/40 px-4 py-2 text-sm font-semibold">
                  {action}{" "}
                  <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </a>
            ))}
          </div>

          {/* Social Links */}
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <div data-social>
              <Link
                to="/contact"
                onPointerMove={magnetMove}
                onPointerLeave={magnetLeave}
                className="flex items-center gap-2 border border-[var(--text-secondary)]/40 px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-[var(--text-main)] hover:text-[var(--bg-main)]"
              >
                ✉ Email Me
              </Link>
            </div>

            {socials.map((social) => (
              <div key={social.name} data-social>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  onPointerMove={magnetMove}
                  onPointerLeave={magnetLeave}
                  className="flex h-10 w-10 items-center justify-center border border-[var(--text-secondary)]/40 text-lg transition-colors hover:border-[var(--text-main)]"
                >
                  {social.icon}
                </a>
              </div>
            ))}
          </div>

          {/* Skills Section */}
          <section data-scroll className="mt-5 overflow-hidden">
            <h2 className="inline-block border border-dashed border-[var(--text-secondary)]/50 px-4 py-2 text-xl font-bold">
              My Skills
            </h2>

            <div
              onPointerEnter={() => setMarqueeSpeed(0.25)}
              onPointerLeave={() => setMarqueeSpeed(1)}
              style={edgeFade}
            >
              {/* First Row - Left to Right */}
              <div className="mt-8 overflow-hidden">
                <div ref={topTrackRef} className="flex w-max">
                  {[0, 1].map((copy) => (
                    <div
                      key={copy}
                      className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14"
                    >
                      {techStack.map((tech) => (
                        <div
                          key={`${copy}-${tech.name}`}
                          className="flex shrink-0 items-center gap-3"
                        >
                          <img
                            src={tech.src}
                            alt={tech.name}
                            className="h-6 w-6 object-contain"
                          />

                          <span className="whitespace-nowrap text-base font-medium">
                            {tech.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              {/* Second Row - Right to Left */}
              <div className="mt-8 overflow-hidden">
                <div ref={bottomTrackRef} className="flex w-max">
                  {[0, 1].map((copy) => (
                    <div
                      key={copy}
                      className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14"
                    >
                      {additionalSkills.map((skill) => (
                        <span
                          key={`${copy}-${skill}`}
                          className="shrink-0 whitespace-nowrap text-base font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-main)]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Footer */}
          <div
            data-scroll
            className="mt-16 border-t border-[var(--text-main)]/10 pt-6 text-sm text-[var(--text-secondary)]"
          >
            <p>Designed & built by Yousuf Khan.</p>
          </div>

          <div data-scroll>
            <GithubActivity />
          </div>
        </section>
      </main>
    </>
  );
}

export default Home;
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HiArrowUpRight, HiArrowRight, HiArrowLeft } from "react-icons/hi2";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import cert1 from "../../assets/certificates/certi1.jpeg";
import cert2 from "../../assets/certificates/certi2.jpeg";
import cert3 from "../../assets/certificates/certi3.jpeg";
import cert4 from "../../assets/certificates/certi4.jpeg";
import cert5 from "../../assets/certificates/certi5.jpeg";
import cert6 from "../../assets/certificates/certi6.jpeg";
import cert7 from "../../assets/certificates/certi7.jpeg";
import cert8 from "../../assets/certificates/certi8.jpeg";

gsap.registerPlugin(ScrollTrigger);

const blogs = [
  {
    id: 1,
    title: "How to Push Your Code to GitHub",
    description:
      "A practical step-by-step guide to initializing a repository, connecting a remote, and pushing local code to GitHub using Git.",
    date: "Recently uploaded",
    readTime: "4 min read",
    tag: "Git",
    link: "https://medium.com/@yk0574292/how-to-push-your-code-to-github-33dd2d49132e",
    // Shown in the terminal panel on desktop (optional)
    commands: [
      "git init",
      "git add .",
      'git commit -m "first commit"',
      "git branch -M main",
      "git remote add origin <repo-url>",
      "git push -u origin main",
    ],
  },
];

const certificates = [cert1, cert2, cert3, cert4, cert5, cert6, cert7, cert8];

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Soft light that follows the cursor across the article card
const spotlightMove = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

const eyebrow =
  "text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B86F53]";

const arrowButton =
  "flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-secondary)] transition-colors hover:border-[#B86F53] hover:text-[#B86F53]";

function BlogAndCertificates() {
  const rootRef = useRef(null);
  const swiperRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Each block rises as it scrolls into view
      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 36,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      // Terminal commands type themselves out, one after another
      gsap.utils.toArray("[data-terminal]").forEach((terminal) => {
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: terminal, start: "top 85%", once: true },
        });

        terminal.querySelectorAll("[data-command]").forEach((line) => {
          const length = line.textContent.length;
          timeline.fromTo(
            line,
            { clipPath: "inset(0 100% 0 0)" },
            {
              clipPath: "inset(0 0% 0 0)",
              duration: length * 0.03,
              ease: `steps(${length})`,
            },
            "+=0.12"
          );
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="writing"
      className="overflow-hidden bg-[var(--bg-main)] px-4 py-10 text-[var(--text-main)] sm:px-8 sm:py-12"
    >
      <div className="mx-auto max-w-4xl">
        {/* Main header */}
        <div
          data-reveal
          className="mb-7 flex items-end justify-between gap-4 border-b border-[var(--border-color)] pb-5"
        >
          <div>
            <p className={`mb-1 ${eyebrow}`}>Knowledge & Achievements</p>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              What I’ve been learning
            </h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)] sm:text-sm">
              Technical writing, courses, and certifications from my journey of building software.
            </p>
          </div>

          <span className="hidden shrink-0 pb-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--text-secondary)] sm:block">
            Learn • Build • Share
          </span>
        </div>

        {/* ================= Writing ================= */}
        <div data-reveal className="mb-3 flex items-end justify-between">
          <div>
            <p className={eyebrow}>Writing</p>
            <h3 className="mt-1 text-lg font-bold tracking-tight sm:text-xl">Latest article</h3>
          </div>

          <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
            {blogs.length} article{blogs.length !== 1 ? "s" : ""}
          </span>
        </div>

        <div className="flex flex-col gap-4">
          {blogs.map((blog) => (
            <div key={blog.id} data-reveal>
              <a
                href={blog.link}
                target="_blank"
                rel="noopener noreferrer"
                onPointerMove={spotlightMove}
                className={`group relative grid overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] shadow-sm transition-all duration-500 hover:border-[#B86F53]/60 hover:shadow-xl ${
                  blog.commands ? "md:grid-cols-2" : ""
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(300px circle at var(--mx) var(--my), rgba(184,111,83,0.12), transparent 70%)",
                  }}
                />

                {/* Text */}
                <div className="relative flex min-w-0 flex-col p-5 sm:p-7">
                  <div className="mb-4 flex flex-wrap items-center gap-2 text-[11px] text-[var(--text-secondary)]">
                    <span className="rounded-full border border-[#B86F53]/40 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.13em] text-[#B86F53]">
                      Featured
                    </span>
                    <span>{blog.date}</span>
                    <span className="opacity-40">•</span>
                    <span>{blog.readTime}</span>
                    <span className="opacity-40">•</span>
                    <span>{blog.tag}</span>
                  </div>

                  <h4 className="text-xl font-bold leading-tight tracking-tight transition-colors group-hover:text-[#B86F53] sm:text-2xl">
                    {blog.title}
                  </h4>

                  <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
                    {blog.description}
                  </p>

                  <div className="mt-auto flex items-center gap-2 pt-5 text-xs font-semibold text-[#B86F53] sm:text-sm">
                    <span>Read article on Medium</span>
                    <HiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>

                {/* Terminal fills the right half on desktop */}
                {blog.commands && (
                  <div
                    data-terminal
                    aria-hidden="true"
                    className="relative hidden min-w-0 flex-col border-l border-[var(--border-color)] bg-[#1c1917] md:flex"
                  >
                    <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#9d5642]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#c08a63]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#d9bfa0]" />
                      <span className="ml-2 font-mono text-[10px] text-white/40">terminal</span>
                      <HiArrowUpRight className="ml-auto text-white/50 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </div>

                    <div className="flex flex-1 flex-col justify-center gap-2 p-5 font-mono text-xs text-[#f3e9df]">
                      {blog.commands.map((command) => (
                        <p key={command} className="flex gap-2">
                          <span className="text-[#c08a63]">$</span>
                          <span data-command className="whitespace-nowrap">
                            {command}
                          </span>
                        </p>
                      ))}
                    </div>
                  </div>
                )}
              </a>
            </div>
          ))}
        </div>

        {/* ================= Certificates ================= */}
        <div data-reveal className="mb-3 mt-8 flex items-end justify-between">
          <div>
            <p className={eyebrow}>Credentials</p>
            <h3 className="mt-1 text-lg font-bold tracking-tight sm:text-xl">
              Certificates{" "}
              <span className="text-sm font-medium text-[var(--text-secondary)]">
                ({certificates.length})
              </span>
            </h3>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Previous certificate"
              onClick={() => swiperRef.current?.slidePrev()}
              className={arrowButton}
            >
              <HiArrowLeft />
            </button>
            <button
              type="button"
              aria-label="Next certificate"
              onClick={() => swiperRef.current?.slideNext()}
              className={arrowButton}
            >
              <HiArrowRight />
            </button>
          </div>
        </div>

        {/* Several certificates across the full width, next one peeking in */}
        <div data-reveal>
          <Swiper
            modules={[Autoplay]}
            loop
            speed={800}
            spaceBetween={12}
            slidesPerView={1.2}
            breakpoints={{
              640: { slidesPerView: 2.2, spaceBetween: 14 },
              900: { slidesPerView: 2.5, spaceBetween: 16 },
            }}
            autoplay={
              prefersReducedMotion()
                ? false
                : { delay: 3500, disableOnInteraction: false, pauseOnMouseEnter: true }
            }
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onAutoplayTimeLeft={(_, __, remaining) => {
              if (progressRef.current) {
                const done = Math.min(1, Math.max(0, 1 - remaining));
                progressRef.current.style.transform = `scaleX(${done})`;
              }
            }}
            className="!py-2"
          >
            {certificates.map((img, index) => (
              <SwiperSlide key={img}>
                <div className="group rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-2 transition-all duration-500 hover:-translate-y-1 hover:border-[#B86F53]/60 hover:shadow-lg">
                  <div className="aspect-[4/3] overflow-hidden rounded-xl">
                    <img
                      src={img}
                      alt={`Certificate ${index + 1}`}
                      className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="mt-2 flex items-center justify-between gap-2 px-1 pb-0.5">
                    <p className="text-xs font-semibold">Certificate {index + 1}</p>
                    <span className="rounded-full border border-[#B86F53]/40 px-2 py-0.5 text-[9px] font-semibold text-[#B86F53]">
                      Verified
                    </span>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Autoplay progress */}
        <div className="mt-2 h-px bg-[var(--border-color)]">
          <div ref={progressRef} className="h-full origin-left bg-[#B86F53]" style={{ transform: "scaleX(0)" }} />
        </div>

        {/* Bottom note */}
        <div className="mt-4 flex items-center justify-between gap-3 text-[10px] text-[var(--text-secondary)] sm:text-xs">
          <span>More technical writing and certifications coming soon.</span>
          <span className="hidden font-medium sm:block">Build → Learn → Document</span>
        </div>
      </div>
    </section>
  );
}

export default BlogAndCertificates;
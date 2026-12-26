import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// `span` controls how wide each card is (2 columns on mobile, 6 on desktop)
const categories = [
  {
    title: "Frontend",
    span: "col-span-2 md:col-span-3",
    skills: [
      { name: "React", src: "/svg/React.svg" },
      { name: "Bootstrap", src: "/svg/bootstrap.svg" },
      { name: "Tailwind", src: "/svg/tailwind.svg" },
      { name: "TypeScript", src: "/svg/typescript.svg" },
    ],
  },
  {
    title: "Backend",
    span: "col-span-2 md:col-span-3",
    skills: [
      { name: "Node.js", src: "/svg/Node.js.svg" },
      { name: "Express", src: "/svg/Express.svg", darkIcon: true },
      { name: "PostgreSQL", src: "/svg/PostgresSQL.svg" },
      { name: "MongoDB", src: "/svg/mongodb.svg" },
      { name: "JWT", src: "/svg/jwt.svg" },
    ],
  },
  {
    title: "Tools",
    span: "col-span-2 md:col-span-3",
    skills: [
      { name: "Git", src: "/svg/Git.svg" },
      { name: "GitHub", src: "/svg/GitHub.svg", darkIcon: true },
      { name: "Docker", src: "/svg/docker.svg" },
      { name: "Postman", src: "/svg/Postman.svg" },
      { name: "VS Code", src: "/svg/vscode.svg" },
    ],
  },
  {
    title: "Languages",
    span: "col-span-1 md:col-span-2",
    skills: [
      { name: "JavaScript", src: "/svg/JavaScript.svg" },
      { name: "Python", src: "/svg/Python.svg" },
    ],
  },
  {
    title: "Learning",
    span: "col-span-1 md:col-span-1",
    learning: true,
    skills: [{ name: "AWS", src: "/svg/aws.svg", darkIcon: true }],
  },
];

// Soft light that follows the cursor across a card
const spotlightMove = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

function SkillItem({ skill }) {
  return (
    <span data-chip className="inline-block">
      <span className="group/chip inline-flex items-center gap-1.5 rounded-full border border-[var(--border-color)] px-2.5 py-1.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B86F53]/70 hover:shadow-[0_6px_16px_rgba(184,111,83,0.18)]">
        <img
          src={skill.src}
          alt=""
          loading="lazy"
          className={`h-4 w-4 shrink-0 object-contain transition-transform duration-300 group-hover/chip:rotate-6 group-hover/chip:scale-125 ${
            skill.darkIcon ? "dark:brightness-200 dark:invert" : ""
          }`}
        />
        <span className="whitespace-nowrap text-[11px] font-medium text-[var(--text-main)] sm:text-xs">
          {skill.name}
        </span>
      </span>
    </span>
  );
}

function Skills() {
  const rootRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap
        .timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: { trigger: rootRef.current, start: "top 85%", once: true },
        })
        .from("[data-head]", { y: 20, autoAlpha: 0, duration: 0.5, stagger: 0.08 })
        .from("[data-card]", { y: 36, autoAlpha: 0, duration: 0.7, stagger: 0.1 }, "-=0.3")
        .from("[data-line]", { scaleX: 0, duration: 0.8, stagger: 0.1 }, "<0.2")
        .from(
          "[data-chip]",
          { scale: 0.5, autoAlpha: 0, duration: 0.4, stagger: 0.03, ease: "back.out(2)" },
          "<"
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} id="skills" className="px-4 py-8 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-4xl">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p data-head className="mb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B86F53]">
              Expertise
            </p>

            <h2 data-head className="text-2xl font-bold tracking-tight text-[var(--text-main)] sm:text-3xl">
              Skills & technologies
            </h2>

            <p data-head className="mt-1 text-xs text-[var(--text-secondary)] sm:text-sm">
              The tools and technologies I use to build full-stack applications.
            </p>
          </div>

          <p data-head className="hidden shrink-0 text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)] sm:block">
            Build · Ship · Learn
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-6">
          {categories.map((category, index) => (
            <div key={category.title} data-card className={category.span}>
              <div
                onPointerMove={spotlightMove}
                className={`group relative h-full overflow-hidden rounded-2xl border bg-[var(--bg-card)] p-3.5 transition-colors duration-500 hover:border-[#B86F53]/60 ${
                  category.learning
                    ? "border-dashed border-[#B86F53]/50"
                    : "border-[var(--border-color)]"
                }`}
              >
                {/* Cursor spotlight */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(200px circle at var(--mx) var(--my), rgba(184,111,83,0.16), transparent 70%)",
                  }}
                />

                {/* Accent line */}
                <span
                  data-line
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px origin-left bg-gradient-to-r from-[#B86F53] via-[#d9bfa0] to-transparent"
                />

                <div className="relative">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <h3
                      className={`text-xs font-semibold sm:text-sm ${
                        category.learning ? "text-[#B86F53]" : "text-[var(--text-main)]"
                      }`}
                    >
                      {category.title}
                    </h3>

                    {category.learning ? (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#B86F53]"
                      />
                    ) : (
                      <span className="text-[10px] tabular-nums text-[var(--text-secondary)] opacity-60">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {category.skills.map((skill) => (
                      <SkillItem key={skill.name} skill={skill} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
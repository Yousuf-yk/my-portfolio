import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaQrcode,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Link } from "react-router-dom";

import yousufImg from "../../assets/photos/hero.jpeg";
// TODO: ADD YOUR QR IMAGE PATH HERE, then uncomment the import and the line below it.
// import qrImg from "../../assets/photos/qr.png";
import qrImg from "../../assets/photos/qr.png"; // <-- replace with: const qrImg = qrImgImported; (or just use the imported qrImg directly)
import GithubActivity from "./GithubActivity.jsx";
import { MorphingText } from "@/components/ui/morphing-text";

function Home() {
  const topTrackRef = useRef(null);
  const bottomTrackRef = useRef(null);
  const [flipped, setFlipped] = useState(false);

  const toggleFlip = () => setFlipped((prev) => !prev);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // First row: Left to Right
      gsap.fromTo(
        topTrackRef.current,
        { xPercent: -50 },
        {
          xPercent: 0,
          duration: 25,
          ease: "none",
          repeat: -1,
        }
      );

      // Second row: Right to Left
      gsap.to(bottomTrackRef.current, {
        xPercent: -50,
        duration: 25,
        ease: "none",
        repeat: -1,
      });
    });

    return () => ctx.revert();
  }, []);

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

  return (
    <>
      <main className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)]">
        <section className="mx-auto max-w-4xl px-3 py-8 sm:px-8 sm:py-10">

          {/* Profile Header */}
          <div className="flex items-center gap-4 sm:gap-8">

            {/* Profile Image (flips to show QR) */}
            <div className="relative h-24 w-24 shrink-0 sm:h-36 sm:w-36">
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
                  className="relative h-full w-full transition-transform duration-700 ease-in-out"
                  style={{
                    transformStyle: "preserve-3d",
                    transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
                  }}
                >
                  {/* Front: profile photo */}
                  <img
                    src={yousufImg}
                    alt="Yousuf Khan"
                    style={faceStyle}
                    className="absolute inset-0 h-full w-full rounded-xl border border-[var(--text-main)]/20 object-cover sm:rounded-2xl"
                  />

                  {/* Back: QR code */}
                  <div
                    style={{ ...faceStyle, transform: "rotateY(180deg)" }}
                    className="absolute inset-0 flex items-center justify-center rounded-xl border border-[var(--text-main)]/20 bg-white p-2 sm:rounded-2xl"
                  >
                    {qrImg ? (
                      <img
                        src={qrImg}
                        alt="QR code"
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <span className="px-1 text-center text-[10px] font-medium leading-tight text-black/60 sm:text-xs">
                        Add QR image path
                      </span>
                    )}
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
                className="absolute -right-2 -top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full border border-[var(--text-main)]/30 bg-[var(--bg-main)] text-sm text-[var(--text-main)] shadow-sm transition-all hover:scale-110 hover:bg-[var(--text-main)] hover:text-[var(--bg-main)] sm:h-8 sm:w-8 sm:text-base"
              >
                <FaQrcode />
              </button>
            </div>

            {/* Profile Information */}
            <div className="min-w-0">
              <h1 className="text-xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                YOUSUF KHAN
              </h1>

              {/* X Profile Link */}
              <a
                href="https://x.com/yousufKhan_20"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-main)] transition-colors hover:text-[var(--text-main)] sm:text-sm"
              >
                @yousufKhan_20
                <FaXTwitter className="text-xs" />
              </a>

              <div className="mt-0 sm:mt-1">
                <MorphingText
                  texts={["Full-Stack Developer", "AI Engineer"]}
                />
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--text-main)] sm:mt-3 sm:gap-3 sm:text-sm">
                <span>⌖ Bengaluru, India</span>
                <span className="hidden sm:inline">·</span>
                <span>BCA Student</span>
              </div>
            </div>
          </div>

          {/* Introduction */}
          <div className="mt-8 space-y-4 text-[var(--text-secondary)]">
            <p className="flex items-start gap-3">
              <span>●</span>
              <span>
                Hi, I'm a{" "}
                <strong className="text-[var(--text-main)]">
                  Full-Stack Developer
                </strong>{" "}
                who enjoys building useful applications.
              </span>
            </p>

            <p className="flex items-start gap-3">
              <span>●</span>
              <span>
                I work with{" "}
                <strong className="text-[var(--text-main)]">
                  React, Node.js, Express and PostgreSQL
                </strong>{" "}
                to build and deploy full-stack applications.
              </span>
            </p>

            <p className="flex items-start gap-3">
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
            <a
              href="https://github.com/Yousuf-yk"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 border border-dashed border-[var(--text-secondary)]/40 p-4 transition-colors hover:border-[var(--text-main)]"
            >
              <div className="flex items-center gap-3">
                <FaGithub className="text-3xl" />

                <div>
                  <h3 className="font-semibold">GitHub</h3>
                  <p className="text-sm text-[var(--text-secondary)]">
                    Explore my projects
                  </p>
                </div>
              </div>

              <span className="border border-[var(--text-secondary)]/40 px-4 py-2 text-sm font-semibold">
                Visit →
              </span>
            </a>

            <a
              href="https://www.linkedin.com/in/yousuf-khan06"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 border border-dashed border-[var(--text-secondary)]/40 p-4 transition-colors hover:border-[var(--text-main)]"
            >
              <div className="flex items-center gap-3">
                <FaLinkedin className="text-3xl" />

                <div>
                  <h3 className="font-semibold">LinkedIn</h3>
                  <p className="text-sm text-[var(--text-secondary)]">
                    Let's connect
                  </p>
                </div>
              </div>

              <span className="border border-[var(--text-secondary)]/40 px-4 py-2 text-sm font-semibold">
                Connect →
              </span>
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <Link
              to="/contact"
              className="flex items-center gap-2 border border-[var(--text-secondary)]/40 px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-[var(--text-main)] hover:text-[var(--bg-main)]"
            >
              ✉ Email Me
            </Link>

            {socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                title={social.name}
                className="flex h-10 w-10 items-center justify-center border border-[var(--text-secondary)]/40 text-lg transition-all hover:-translate-y-1 hover:border-[var(--text-main)]"
              >
                {social.icon}
              </a>
            ))}
          </div>

          {/* Skills Section */}
          <section className="mt-5 overflow-hidden">
            <h2 className="inline-block border border-dashed border-[var(--text-secondary)]/50 px-4 py-2 text-xl font-bold">
              My Skills
            </h2>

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
          </section>

          {/* Footer */}
          <div className="mt-16 border-t border-[var(--text-main)]/10 pt-6 text-sm text-[var(--text-secondary)]">
            <p>Designed & built by Yousuf Khan.</p>
          </div>

          <GithubActivity />
        </section>
      </main>
    </>
  );
}

export default Home;
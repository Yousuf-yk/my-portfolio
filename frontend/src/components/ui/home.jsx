
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import {
  FaLinkedin,
  FaGithub,
  FaInstagram,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Link } from "react-router-dom";

import yousufImg from "../../assets/photos/hero.jpeg";
import { FallingLeaves } from "falling-leaves/react";
import GithubActivity from "./GithubActivity.jsx";


function Home() {
  const topTrackRef = useRef(null);
  const bottomTrackRef = useRef(null);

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

  return (
    <>
      <FallingLeaves fullscreen shape="maple" />

      <main className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)]">
        <section className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">

          {/* Profile Header */}

          {/* Profile Header */}
          <div className="flex items-center gap-4 sm:gap-8">

            {/* Profile Image */}
            <img
              src={yousufImg}
              alt="Yousuf Khan"
              className="h-24 w-24 shrink-0 rounded-xl border border-[var(--text-main)]/20 object-cover sm:h-36 sm:w-36 sm:rounded-2xl"
            />

            {/* Profile Information */}
            <div className="min-w-0">

              <h1 className="text-xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                Yousuf Khan
              </h1>

              <p className="mt-1 text-xs text-[var(--text-secondary)] sm:mt-2 sm:text-base">
                @yousufkhan
              </p>

              <p className="mt-2 text-sm font-semibold sm:mt-4 sm:text-base">
                Full-Stack Developer
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--text-secondary)] sm:mt-3 sm:gap-3 sm:text-sm">
                <span>⌖ Bengaluru, India</span>
                <span className="hidden sm:inline">·</span>
                <span>BCA Student</span>
              </div>

            </div>
          </div>


          {/* Introduction */}
          <div className="mt-12 space-y-4 text-[var(--text-secondary)]">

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
                  AI Engineering
                </strong>
                , learning new technologies and turning ideas into real products.
              </span>
            </p>
          </div>

          {/* Profile Cards */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2">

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
          <div className="mt-7 flex flex-wrap items-center gap-3">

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
          <section className="mt-12 overflow-hidden">

            <h2 className="inline-block border border-dashed border-[var(--text-secondary)]/50 px-4 py-2 text-xl font-bold">
              My Skills
            </h2>

            {/* First Row - Left to Right */}
            <div className="mt-8 overflow-hidden">

              <div
                ref={topTrackRef}
                className="flex w-max"
              >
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
                          alt=""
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

              <div
                ref={bottomTrackRef}
                className="flex w-max"
              >
                {[0, 1].map((copy) => (
                  <div
                    key={copy}
                    className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14"
                  >
                    {[
                      "JavaScript",
                      "Python",
                      "Git",
                      "GitHub",
                      "Docker",
                      "AWS",
                    ].map((skill) => (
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

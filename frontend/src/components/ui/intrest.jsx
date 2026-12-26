import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import image1 from "../../assets/photos/books.jpg";
import image2 from "../../assets/photos/gym.jpg";
import image3 from "../../assets/photos/tech.jpg";
import image4 from "../../assets/photos/space.jpg";
import image5 from "../../assets/photos/batmation.png";

gsap.registerPlugin(ScrollTrigger);

const images = [
  { src: image1, title: "Audiobooks", alt: "Books" },
  { src: image2, title: "Fitness", alt: "Gym" },
  { src: image3, title: "Technology", alt: "Technology" },
  { src: image4, title: "Space & Astronomy", alt: "Space" },
  { src: image5, title: "Batmation", alt: "Batmation" },
];

function Intrest() {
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
        .from("[data-tile]", { y: 32, autoAlpha: 0, duration: 0.7, stagger: 0.1 }, "-=0.3")
        .from("[data-photo]", { scale: 1.3, duration: 1.2, stagger: 0.1 }, "<");
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-8 sm:py-10">
      <div className="mb-5">
        <p data-head className="mb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B86F53]">
          Beyond the code
        </p>

        <h2 data-head className="text-2xl font-bold tracking-tight text-[var(--text-main)] sm:text-3xl">
          My Interests
        </h2>
      </div>

      {/* Mobile: one wide tile + 2x2. Desktop: one large tile + 2x2. No gaps. */}
      <div className="grid auto-rows-[120px] grid-cols-2 gap-2.5 md:auto-rows-[150px] md:grid-cols-4 md:gap-3">
        {images.map((item, index) => (
          <div
            key={item.title}
            data-tile
            className={index === 0 ? "col-span-2 row-span-1 md:row-span-2" : ""}
          >
            <div className="group relative h-full w-full overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]">
              <div data-photo className="absolute inset-0">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover saturate-[0.75] transition duration-700 group-hover:scale-110 group-hover:saturate-100"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

              {/* Thin frame that appears on hover */}
              <div className="pointer-events-none absolute inset-2 rounded-xl border border-white/0 transition-colors duration-500 group-hover:border-white/40" />

              <div className="absolute inset-x-3.5 bottom-3">
                <span className="mb-1.5 block h-px w-5 bg-[#d9bfa0] transition-all duration-500 group-hover:w-10" />
                <span
                  className={`block font-serif font-semibold leading-tight text-white ${
                    index === 0 ? "text-lg md:text-2xl" : "text-sm"
                  }`}
                >
                  {item.title}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Intrest;
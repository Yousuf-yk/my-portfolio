import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Rotating text template (crisp, no blur).
 *
 * Usage:
 *   <MorphingText texts={["Frontend Developer", "React Engineer", "UI Builder"]} />
 *
 *   <MorphingText
 *     texts={["Hello", "Namaste", "Hola"]}
 *     holdTime={3}              // seconds each text stays visible
 *     transitionTime={0.7}      // seconds the change takes
 *     variant="slide"           // "fade" | "slide"
 *     className="text-2xl font-bold text-[var(--text-main)]"
 *   />
 *
 * Style it with `className` (font, size, colour, alignment).
 * Width/height automatically fit the longest text, so no layout jump.
 */
export const MorphingText = ({
  texts = [],
  holdTime = 2.5,
  transitionTime = 0.7,
  variant = "fade",
  className,
}) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (texts.length < 2) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const id = setInterval(
      () => setIndex((i) => (i + 1) % texts.length),
      (holdTime + (reduceMotion ? 0 : transitionTime)) * 1000
    );

    return () => clearInterval(id);
  }, [texts.length, holdTime, transitionTime]);

  if (!texts.length) return null;

  return (
    <div
      className={cn(
        "grid w-full text-left font-sans text-sm font-semibold leading-6 tracking-tight sm:text-base sm:leading-7",
        className
      )}
      style={{ "--morph-duration": `${transitionTime}s` }}
    >
      {texts.map((text, i) => {
        const active = i === index;

        return (
          <span
            key={`${text}-${i}`}
            aria-hidden={!active}
            className={cn(
              "col-start-1 row-start-1 transition-[opacity,transform] ease-in-out motion-reduce:transition-none",
              "duration-[var(--morph-duration)]",
              active
                ? "translate-y-0 opacity-100"
                : variant === "slide"
                ? "-translate-y-2 opacity-0"
                : "opacity-0"
            )}
          >
            {text}
          </span>
        );
      })}
    </div>
  );
};

export default MorphingText;
import React from "react";

const GlowButton = ({
  children,
  className = "",
  type = "button",
  disabled = false,
  onClick,
}) => {
  return (
    <>
      <style>{`
        .glow-button-wrap {
          position: relative;
          isolation: isolate;
          display: inline-flex;
          padding: 1px;
          border-radius: 9999px;
          background: linear-gradient(
            120deg,
            var(--border-color),
            var(--brand),
            var(--brand-deep),
            var(--border-color)
          );
          background-size: 200% 200%;
          transition:
            background-position 0.5s ease,
            transform 0.3s var(--expo-out),
            box-shadow 0.3s ease;
        }

        .glow-button-wrap::before {
          content: "";
          position: absolute;
          inset: 2px;
          z-index: -1;
          border-radius: inherit;
          background: var(--brand);
          filter: blur(12px);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .glow-button-wrap:hover {
          background-position: 100% 50%;
          transform: translateY(-2px);
          box-shadow: 0 5px 18px
            color-mix(in srgb, var(--brand) 13%, transparent);
        }

        .glow-button-wrap:hover::before {
          opacity: 0.35;
        }

        .glow-button-inner {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 44px;
          padding: 11px 26px;
          border-radius: inherit;
          background: var(--bg-card);
          color: var(--text-main);
          font-family: var(--font-sans);
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.01em;
          white-space: nowrap;
          transition:
            background 0.3s ease,
            color 0.3s ease;
        }

        .glow-button-wrap:hover .glow-button-inner {
          background: var(--bg-main);
        }

        .glow-button-wrap:active {
          transform: translateY(0) scale(0.97);
        }

        .glow-button-wrap:has(button:disabled) {
          opacity: 0.5;
          pointer-events: none;
        }

        @media (prefers-reduced-motion: reduce) {
          .glow-button-wrap,
          .glow-button-wrap::before,
          .glow-button-inner {
            transition: none;
          }
        }
      `}</style>

      <span className="glow-button-wrap">
        <button
          type={type}
          disabled={disabled}
          onClick={onClick}
          className={`glow-button-inner ${className}`}
        >
          {children}
        </button>
      </span>
    </>
  );
};

export default GlowButton;
import { useEffect, useMemo, useRef, useState } from "react";

const USERNAME = "Yousuf-yk";
const API = `https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`;

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const GAP = 3; // gap between circles (px)
const MONTH_GAP = 14; // gap between months (px)
const LABEL_W = 30; // weekday label column width (px)

// Parse "YYYY-MM-DD" without timezone shifts
const parseDate = (s) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};

// Group days by month; each day gets a (col,row) inside its month block
function buildMonths(days) {
  const groups = [];
  days.forEach((day) => {
    const dt = parseDate(day.date);
    const key = `${dt.getFullYear()}-${dt.getMonth()}`;
    let g = groups[groups.length - 1];
    if (!g || g.key !== key) {
      g = { key, month: dt.getMonth(), year: dt.getFullYear(), offset: dt.getDay(), days: [] };
      groups.push(g);
    }
    const idx = g.days.length + g.offset;
    g.days.push({ ...day, col: Math.floor(idx / 7), row: idx % 7 });
  });
  return groups.map((g) => ({
    ...g,
    cols: Math.floor((g.days.length - 1 + g.offset) / 7) + 1,
  }));
}

function Circle({ size, level, title }) {
  const active = level > 0;
  return (
    <div
      title={title}
      className={`flex items-center justify-center rounded-full font-semibold leading-none select-none ${
        active
          ? "bg-[#238636] text-white"
          : "bg-[#161b22] text-transparent"
      }`}
      style={{
        width: size,
        height: size,
        fontSize: Math.max(9, Math.round(size * 0.5)),
      }}
    >
      {active ? level : ""}
    </div>
  );
}

function GithubActivity() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);
  const [boxWidth, setBoxWidth] = useState(0);
  const boxRef = useRef(null);
  const scrollRef = useRef(null);

  // Fetch contributions
  useEffect(() => {
    let cancelled = false;
    fetch(API)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((json) => !cancelled && setData(json))
      .catch(() => !cancelled && setError(true));
    return () => {
      cancelled = true;
    };
  }, []);

  // Track available width for responsive circle size
  useEffect(() => {
    if (!boxRef.current) return;
    const ro = new ResizeObserver(([entry]) => setBoxWidth(entry.contentRect.width));
    ro.observe(boxRef.current);
    return () => ro.disconnect();
  }, []);

  const months = useMemo(() => (data ? buildMonths(data.contributions) : []), [data]);
  const total = useMemo(
    () => (data ? data.contributions.reduce((s, d) => s + d.count, 0) : 0),
    [data]
  );

  // Circle size: fit on desktop, never smaller than 20px (mobile scrolls horizontally)
  const size = useMemo(() => {
    if (!months.length || !boxWidth) return 20;
    const totalCols = months.reduce((s, m) => s + m.cols, 0);
    const fixed = LABEL_W + (months.length - 1) * MONTH_GAP + totalCols * GAP + 8;
    const fit = Math.floor((boxWidth - fixed) / totalCols);
    return Math.max(20, Math.min(26, fit));
  }, [months, boxWidth]);

  // Start scrolled to the most recent month
  useEffect(() => {
    if (scrollRef.current && months.length) {
      scrollRef.current.scrollLeft = scrollRef.current.scrollWidth;
    }
  }, [months, size]);

  return (
    <section className="py-4 px-[2px] sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="px-2 sm:px-0">
          <p className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-[#B86F53]">
            Open Source
          </p>
          <h2 className="text-2xl font-bold text-[var(--text-main)] sm:text-3xl">
            GitHub Contributions
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            A visual overview of my coding activity. Numbers 1–4 show how active each day was.
          </p>
        </div>

        <div
          ref={boxRef}
          className="mt-4 rounded-2xl border border-[var(--border-color)] bg-[#0d1117] py-3 pl-[2px] pr-[2px] text-white shadow-sm sm:p-5"
        >
          {error && (
            <p className="px-3 py-6 text-center text-sm text-gray-400">
              Couldn't load contributions right now.
            </p>
          )}

          {!error && !data && (
            <p className="px-3 py-6 text-center text-sm text-gray-400">Loading contributions…</p>
          )}

          {data && (
            <>
              <p className="mb-3 px-2 text-sm text-gray-300 sm:px-0">
                <span className="font-semibold text-white">{total.toLocaleString()}</span>{" "}
                contributions in the last year
              </p>

              <div ref={scrollRef} className="gh-scroll overflow-x-auto pb-2">
                <div className="flex w-max">
                  {/* Weekday labels - all 7 days, sticky on the left */}
                  <div
                    className="sticky left-0 z-10 bg-[#0d1117] pr-1"
                    style={{ width: LABEL_W }}
                  >
                    <div style={{ height: 22 }} />
                    <div className="flex flex-col" style={{ gap: GAP }}>
                      {WEEKDAYS.map((d) => (
                        <div
                          key={d}
                          className="flex items-center text-[10px] text-gray-400"
                          style={{ height: size }}
                        >
                          {d}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Months */}
                  <div className="flex" style={{ gap: MONTH_GAP }}>
                    {months.map((m) => (
                      <div key={m.key}>
                        <div
                          className="mb-1 whitespace-nowrap text-[11px] font-medium text-gray-300"
                          style={{ height: 18 }}
                        >
                          {MONTHS[m.month]}
                          {m.month === 0 ? ` ${m.year}` : ""}
                        </div>
                        <div
                          className="grid"
                          style={{
                            gridTemplateColumns: `repeat(${m.cols}, ${size}px)`,
                            gridTemplateRows: `repeat(7, ${size}px)`,
                            gap: GAP,
                          }}
                        >
                          {m.days.map((d) => (
                            <div key={d.date} style={{ gridColumn: d.col + 1, gridRow: d.row + 1 }}>
                              <Circle
                                size={size}
                                level={d.level}
                                title={`${d.count} contribution${d.count === 1 ? "" : "s"} on ${d.date}`}
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Legend */}
              <div className="mt-2 flex items-center justify-end gap-1.5 px-2 text-[11px] text-gray-400 sm:px-0">
                <span>Less</span>
                {[0, 1, 2, 3, 4].map((l) => (
                  <Circle key={l} size={18} level={l} title={`Level ${l}`} />
                ))}
                <span>More</span>
              </div>
            </>
          )}
        </div>

        <a
          href={`https://github.com/${USERNAME}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1 px-2 text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-main)] sm:px-0"
        >
          View GitHub Profile ↗
        </a>
      </div>
    </section>
  );
}

export default GithubActivity;
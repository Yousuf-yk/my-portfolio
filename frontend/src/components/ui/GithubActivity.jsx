import { useEffect, useMemo, useRef, useState } from "react";

const USERNAME = "Yousuf-yk";
const API = `https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`;
const REPOS_API = `https://api.github.com/users/${USERNAME}/repos?per_page=100&type=owner`;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const GAP = 3; // gap between circles (px)
const FUTURE_DAYS = 21; // empty outlined circles shown after today
const LABEL_H = 20; // month label row height (px)
const MAX_SIZE = 20; // max circle size on desktop (px)
const MOBILE_SIZE = 18; // circle size on mobile, where the grid scrolls (px)

// Level 0..4 background colours (empty -> bright green).
// Level 0 is a translucent neutral so it works on any page background.
const LEVEL_BG = ["rgba(128,128,128,0.18)", "#0e6b35", "#1a8f43", "#2ea64a", "#3fd35c"];

// Markers for days a new repo was created
const ICONS = [
  { g: "✹", c: "#f0883e" },
  { g: "✿", c: "#f778ba" },
  { g: "★", c: "#56d364" },
  { g: "❀", c: "#e3b341" },
  { g: "✺", c: "#ff7b72" },
  { g: "❋", c: "#d2a8ff" },
];

const pad2 = (n) => String(n).padStart(2, "0");
const fmt = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const parseDate = (s) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};

// Flat list of cells -> weeks (columns of 7), plus month labels
function buildWeeks(days) {
  if (!days.length) return { weeks: [], labels: [], todayWeek: 0 };

  const cells = Array(parseDate(days[0].date).getDay()).fill(null);
  days.forEach((d) => cells.push(d));
  const todayWeek = Math.floor((cells.length - 1) / 7);

  // Future (empty, outlined) days
  const last = parseDate(days[days.length - 1].date);
  let n = 0;
  while (n < FUTURE_DAYS || cells.length % 7 !== 0) {
    last.setDate(last.getDate() + 1);
    cells.push({ date: fmt(last), count: 0, level: 0, future: true });
    n++;
  }

  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));

  const labels = [];
  let prev = -1;
  weeks.forEach((w, i) => {
    const first = w.find(Boolean);
    const m = parseDate(first.date).getMonth();
    if (m !== prev) {
      labels.push({ idx: i, text: MONTHS[m] });
      prev = m;
    }
  });
  // Drop a cramped first label (partial month with < 2 columns)
  if (labels.length > 1 && labels[1].idx - labels[0].idx < 2) labels.shift();

  return { weeks, labels, todayWeek };
}

function Circle({ size, level, count, future, icon, title, showNumber = true }) {
  const base = {
    width: size,
    height: size,
    fontSize: Math.max(9, Math.round(size * (count > 99 ? 0.36 : count > 9 ? 0.42 : 0.5))),
  };

  if (future) {
    return (
      <div
        title={title}
        className="rounded-full border border-[var(--border-color)]"
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <div
      title={title}
      className="flex select-none items-center justify-center rounded-full font-semibold leading-none text-white"
      style={{ ...base, background: LEVEL_BG[level] ?? LEVEL_BG[0] }}
    >
      {icon ? (
        <span style={{ color: icon.c, fontSize: Math.round(size * 0.7) }}>{icon.g}</span>
      ) : showNumber && count > 0 ? (
        count
      ) : (
        ""
      )}
    </div>
  );
}

function GithubActivity() {
  const [data, setData] = useState(null);
  const [repos, setRepos] = useState([]);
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

  // Fetch repos (for "New repo" markers) - optional, fails silently
  useEffect(() => {
    let cancelled = false;
    fetch(REPOS_API)
      .then((r) => (r.ok ? r.json() : []))
      .then((list) => !cancelled && Array.isArray(list) && setRepos(list))
      .catch(() => {});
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

  // date -> { icon, names[] }
  const repoByDate = useMemo(() => {
    const map = {};
    [...repos]
      .sort((a, b) => new Date(a.created_at) - new Date(b.created_at))
      .forEach((r, i) => {
        const key = fmt(new Date(r.created_at));
        if (!map[key]) map[key] = { icon: ICONS[i % ICONS.length], names: [] };
        map[key].names.push(r.name);
      });
    return map;
  }, [repos]);

  const { weeks, labels, todayWeek } = useMemo(
    () => (data ? buildWeeks(data.contributions) : { weeks: [], labels: [], todayWeek: 0 }),
    [data]
  );

  const total = useMemo(
    () => (data ? data.contributions.reduce((s, d) => s + d.count, 0) : 0),
    [data]
  );

  // Layout: on desktop the grid stretches to fill the full width (circles spread evenly);
  // on mobile circles stay a fixed size and the grid scrolls horizontally.
  const { size, step, fit } = useMemo(() => {
    const cols = weeks.length;
    if (!cols || !boxWidth) return { size: MOBILE_SIZE, step: MOBILE_SIZE + GAP, fit: false };
    const avail = boxWidth - 8; // matches the px-1 padding on the inner wrapper
    if (boxWidth < 640) return { size: MOBILE_SIZE, step: MOBILE_SIZE + GAP, fit: false };
    const s = Math.max(14, Math.min(MAX_SIZE, Math.floor((avail - (cols - 1) * GAP) / cols)));
    return { size: s, step: (avail - s) / (cols - 1), fit: true };
  }, [weeks, boxWidth]);

  // Start scrolled so today is visible near the right edge (mobile)
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || !weeks.length || fit) return;
    const x = (todayWeek + 1) * step - el.clientWidth + 40;
    el.scrollLeft = Math.max(0, x);
  }, [weeks, step, fit, todayWeek]);

  const colW = step;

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
            A visual overview of my coding activity. Each number is that day's contribution count.
          </p>
        </div>

        <div
          ref={boxRef}
          className="mt-4 rounded-2xl border border-[var(--border-color)] bg-transparent py-3 pl-[2px] pr-[2px] sm:p-5"
        >
          {error && (
            <p className="px-3 py-6 text-center text-sm text-[var(--text-secondary)]">
              Couldn't load contributions right now.
            </p>
          )}

          {!error && !data && (
            <p className="px-3 py-6 text-center text-sm text-[var(--text-secondary)]">Loading contributions…</p>
          )}

          {data && (
            <>
              <p className="mb-3 px-2 text-sm text-[var(--text-secondary)] sm:px-0">
                <span className="font-semibold text-[var(--text-main)]">{total.toLocaleString()}</span>{" "}
                contributions in the last year
              </p>

              <div ref={scrollRef} className="gh-scroll overflow-x-auto pb-2">
                <div className="px-1" style={{ width: fit ? "100%" : "max-content" }}>
                  {/* Month labels */}
                  <div className="relative" style={{ height: LABEL_H }}>
                    {labels.map((l) => (
                      <span
                        key={l.idx}
                        className="absolute top-0 whitespace-nowrap text-[11px] font-medium text-[var(--text-secondary)]"
                        style={{ left: l.idx * colW }}
                      >
                        {l.text}
                      </span>
                    ))}
                  </div>

                  {/* Continuous week grid */}
                  <div
                    className="grid"
                    style={{
                      gridAutoFlow: "column",
                      gridTemplateRows: `repeat(7, ${size}px)`,
                      gridAutoColumns: `${size}px`,
                      gap: step - size,
                    }}
                  >
                    {weeks.flatMap((w, wi) =>
                      w.map((d, di) =>
                        d ? (
                          <Circle
                            key={d.date}
                            size={size}
                            level={d.level}
                            count={d.count}
                            future={d.future}
                            icon={repoByDate[d.date]?.icon}
                            title={
                              d.future
                                ? d.date
                                : `${d.count} contribution${d.count === 1 ? "" : "s"} on ${d.date}${
                                    repoByDate[d.date]
                                      ? ` · New repo: ${repoByDate[d.date].names.join(", ")}`
                                      : ""
                                  }`
                            }
                          />
                        ) : (
                          <div key={`pad-${wi}-${di}`} style={{ width: size, height: size }} />
                        )
                      )
                    )}
                  </div>
                </div>
              </div>

              {/* Legend */}
              <div className="mt-3 flex items-center justify-center gap-1.5 px-2 text-[11px] text-[var(--text-secondary)] sm:px-0">
                <span>Less</span>
                {[0, 1, 2, 3, 4].map((l) => (
                  <span
                    key={l}
                    title={`Level ${l}`}
                    className="inline-block rounded-full"
                    style={{ width: 10, height: 10, background: LEVEL_BG[l] }}
                  />
                ))}
                <span>More</span>
                <span className="ml-3 flex items-center gap-1">
                  <span style={{ color: ICONS[0].c, fontSize: 14 }}>{ICONS[0].g}</span>
                  New repo
                </span>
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
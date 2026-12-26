import { useEffect, useMemo, useRef, useState } from "react";

const USERNAME = "Yousuf-yk";
const API = `https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`;
const REPOS_API = `https://api.github.com/users/${USERNAME}/repos?per_page=100&type=owner`;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const GAP = 3; // gap between circles (px)
const FUTURE_DAYS = 21; // empty outlined circles shown after today
const LABEL_H = 20; // month label row height (px)
const DESKTOP_SIZE = 20; // circle size on desktop (px)
const MOBILE_SIZE = 18; // circle size on mobile (px)

// Level 0..4: empty, almond, apricot, clay, fig
const LEVEL_BG = ["rgba(128,128,128,0.16)", "#d9bfa0", "#c08a63", "#9d5642", "#6f2f45"];
// Dark numbers on the light shades, cream numbers on the deep ones
const LEVEL_TEXT = ["#fff7ee", "#3b271c", "#2b1a10", "#fff7ee", "#fff7ee"];

// Fruit markers for days a new repo was created
const FRUITS = ["🍎", "🍊", "🍇", "🍓", "🥝", "🍑", "🍒", "🥭", "🍍"];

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

function Circle({ size, level, count, future, fruit, isToday, title }) {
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
      className="relative flex select-none items-center justify-center rounded-full font-semibold leading-none"
      style={{
        width: size,
        height: size,
        fontSize: Math.max(9, Math.round(size * (count > 99 ? 0.36 : count > 9 ? 0.42 : 0.5))),
        background: LEVEL_BG[level] ?? LEVEL_BG[0],
        color: LEVEL_TEXT[level] ?? LEVEL_TEXT[0],
      }}
    >
      {fruit ? (
        <span style={{ fontSize: Math.round(size * 0.68) }}>
          {fruit}
        </span>
      ) : count > 0 ? (
        count
      ) : null}

      {isToday && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#B86F53]"
        />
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

  // Track available width to pick the mobile or desktop circle size
  useEffect(() => {
    if (!boxRef.current) return;
    const ro = new ResizeObserver(([entry]) => setBoxWidth(entry.contentRect.width));
    ro.observe(boxRef.current);
    return () => ro.disconnect();
  }, []);

  // date -> { fruit, names[] }
  const repoByDate = useMemo(() => {
    const map = {};
    [...repos]
      .sort((a, b) => new Date(a.created_at) - new Date(b.created_at))
      .forEach((r) => {
        const key = fmt(new Date(r.created_at));
        if (!map[key]) {
          map[key] = { fruit: FRUITS[Object.keys(map).length % FRUITS.length], names: [] };
        }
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

  const todayDate = data?.contributions.at(-1)?.date;

  // Fixed circle size. The grid scrolls inside its box instead of stretching.
  const size = boxWidth >= 560 ? DESKTOP_SIZE : MOBILE_SIZE;
  const step = size + GAP;

  // Start scrolled so today is visible near the right edge
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || !weeks.length) return;
    el.scrollLeft = Math.max(0, (todayWeek + 3) * step - el.clientWidth);
  }, [weeks, step, todayWeek]);

  const scrollByPage = (direction) => {
    const el = scrollRef.current;
    el?.scrollBy({ left: direction * el.clientWidth * 0.7, behavior: "smooth" });
  };

  return (
    <section className="py-4 px-[2px] sm:px-0">
      <div>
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
              <div className="mb-3 flex items-center justify-between gap-3 px-2 sm:px-0">
                <p className="text-sm text-[var(--text-secondary)]">
                  <span className="font-semibold tabular-nums text-[var(--text-main)]">
                    {total.toLocaleString()}
                  </span>{" "}
                  contributions in the last year
                </p>

                <div className="hidden gap-2 sm:flex">
                  {[
                    { dir: -1, icon: "←", label: "Earlier months" },
                    { dir: 1, icon: "→", label: "Later months" },
                  ].map((b) => (
                    <button
                      key={b.dir}
                      type="button"
                      aria-label={b.label}
                      onClick={() => scrollByPage(b.dir)}
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-color)] text-sm text-[var(--text-secondary)] transition-colors hover:border-[#B86F53] hover:text-[#B86F53]"
                    >
                      {b.icon}
                    </button>
                  ))}
                </div>
              </div>

              <div ref={scrollRef} className="gh-scroll overflow-x-auto pb-2">
                <div className="px-1 pb-1" style={{ width: "max-content" }}>
                  {/* Month labels */}
                  <div className="relative" style={{ height: LABEL_H }}>
                    {labels.map((l) => (
                      <span
                        key={l.idx}
                        className="absolute top-0 whitespace-nowrap text-[11px] font-medium text-[var(--text-secondary)]"
                        style={{ left: l.idx * step }}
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
                      gap: GAP,
                    }}
                  >
                    {weeks.flatMap((w, wi) =>
                      w.map((d, di) => {
                        if (!d) {
                          return <div key={`pad-${wi}-${di}`} style={{ width: size, height: size }} />;
                        }

                        const repo = repoByDate[d.date];

                        return (
                          <Circle
                            key={d.date}
                            size={size}
                            level={d.level}
                            count={d.count}
                            future={d.future}
                            fruit={repo?.fruit}
                            isToday={d.date === todayDate}
                            title={
                              d.future
                                ? d.date
                                : `${d.count} contribution${d.count === 1 ? "" : "s"} on ${d.date}${
                                    repo ? ` · New repo: ${repo.names.join(", ")}` : ""
                                  }`
                            }
                          />
                        );
                      })
                    )}
                  </div>
                </div>
              </div>

              {/* Legend */}
              <div className="mt-3 flex items-center justify-center gap-1.5 px-2 text-[11px] text-[var(--text-secondary)] sm:px-0">
                <span>Less</span>
                {LEVEL_BG.map((color, l) => (
                  <span
                    key={l}
                    title={`Level ${l}`}
                    className="inline-block rounded-full"
                    style={{ width: 10, height: 10, background: color }}
                  />
                ))}
                <span>More</span>
                <span className="ml-3 flex items-center gap-1">
                  <span style={{ fontSize: 13 }}>{FRUITS[0]} {FRUITS[2]}</span>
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
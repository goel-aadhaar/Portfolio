"use client";

import { useEffect, useState } from "react";
import { Section, TextLink } from "@/components/ui";
import { CF_RATING_HISTORY } from "@/lib/data";

const GITHUB_USER = "goel-aadhaar";
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

interface Contribution {
  date: string;
  count: number;
  level: number;
}
interface CFData {
  user: { maxRating: number; maxRank: string } | null;
  rating: { ratingUpdateTimeSeconds: number; newRating: number }[] | null;
  solvedCount: number | null;
}
interface LCData {
  totalSolved: number | null;
  hardSolved: number | null;
  ranking: number | null;
}

// --- Heatmap ---------------------------------------------------------------

const WEEKS = 53;
const LEVEL_CLASS = ["bg-night-3", "bg-signal/25", "bg-signal/50", "bg-signal", "bg-signal-soft"];

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** 53 week-columns of 7 days, ending on the current week (Sunday-first). */
function buildGrid(contributions: Contribution[] | null) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const start = new Date(today);
  start.setDate(today.getDate() - today.getDay() - (WEEKS - 1) * 7);
  const byDate = new Map(contributions?.map((c) => [c.date, c]));
  return Array.from({ length: WEEKS }, (_, w) =>
    Array.from({ length: 7 }, (_, d) => {
      const date = new Date(start);
      date.setDate(start.getDate() + w * 7 + d);
      return { date, count: byDate.get(iso(date))?.count ?? 0, level: byDate.get(iso(date))?.level ?? 0, future: date > today };
    }),
  );
}

function longestStreak(contributions: Contribution[]) {
  let best = 0;
  let run = 0;
  for (const { count } of [...contributions].sort((a, b) => a.date.localeCompare(b.date))) {
    run = count > 0 ? run + 1 : 0;
    best = Math.max(best, run);
  }
  return best;
}

// --- Codeforces rating chart ----------------------------------------------

function RatingChart({ data }: { data: { label: string; rating: number }[] }) {
  const W = 800;
  const H = 220;
  const pad = { top: 28, right: 16, bottom: 36, left: 44 };
  const min = 700;
  const max = 1500;
  const x = (i: number) => pad.left + (i / (data.length - 1)) * (W - pad.left - pad.right);
  const y = (r: number) => pad.top + ((max - r) / (max - min)) * (H - pad.top - pad.bottom);
  const line = data.map((d, i) => `${i ? "L" : "M"}${x(i)} ${y(d.rating)}`).join(" ");
  const peak = Math.max(...data.map((d) => d.rating));
  const peakI = data.findIndex((d) => d.rating === peak);
  const step = data.length > 30 ? 5 : data.length > 15 ? 3 : 2;

  return (
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Codeforces rating chart, scrollable">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Codeforces rating rose from ${data[0].rating} to a peak of ${peak}`}
        className="block h-auto min-w-[640px] w-full"
      >
        {[800, 1000, 1200, 1400].map((r) => (
          <g key={r}>
            <line x1={pad.left} x2={W - pad.right} y1={y(r)} y2={y(r)} stroke="#2a2c31" strokeDasharray="4 4" />
            <text x={pad.left - 8} y={y(r)} textAnchor="end" dominantBaseline="middle" fill="#9c9d99" fontSize="11" fontFamily="var(--font-mono)">
              {r}
            </text>
          </g>
        ))}
        {/* Rank thresholds: steel is the second data colour. */}
        <line x1={pad.left} x2={W - pad.right} y1={y(1400)} y2={y(1400)} stroke="#4c8fd0" strokeOpacity="0.6" />
        <text x={pad.left + 6} y={y(1400) - 6} textAnchor="start" fill="#4c8fd0" fontSize="10" fontFamily="var(--font-mono)" letterSpacing="1">
          SPECIALIST 1400
        </text>
        <path d={line} fill="none" stroke="#f08a5d" strokeWidth="2" strokeLinejoin="round" />
        {data.map((p, i) => (
          <circle key={i} cx={x(i)} cy={y(p.rating)} r="3" fill="#0e0f11" stroke="#f08a5d" strokeWidth="1.5">
            <title>{`${p.label}: ${p.rating}`}</title>
          </circle>
        ))}
        <text x={x(peakI)} y={y(peak) - 12} textAnchor="middle" fill="#f08a5d" fontSize="12" fontWeight="600" fontFamily="var(--font-mono)">
          {peak}
        </text>
        {data.map((p, i) =>
          i % step === 0 ? (
            <text key={i} x={x(i)} y={H - pad.bottom + 18} textAnchor="middle" fill="#9c9d99" fontSize="10" fontFamily="var(--font-mono)">
              {p.label}
            </text>
          ) : null,
        )}
        <line x1={pad.left} x2={W - pad.right} y1={H - pad.bottom} y2={H - pad.bottom} stroke="#3a3d43" />
      </svg>
    </div>
  );
}

// --- Small building blocks -------------------------------------------------

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="p-5">
      <dd className="font-display text-h3 text-snow">{value}</dd>
      <dt className="mt-1 font-mono text-label uppercase text-snow-2">{label}</dt>
    </div>
  );
}

function Panel({ title, aside, children }: { title: string; aside?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="min-w-0 border border-night-line bg-night-2 p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-x-4">
        <h3 className="font-display text-lg">{title}</h3>
        {aside}
      </div>
      {children}
    </div>
  );
}

// --- Dashboard -------------------------------------------------------------

export function CodingDashboard() {
  const [github, setGithub] = useState<{ public_repos: number; followers: number } | null>(null);
  const [contributions, setContributions] = useState<Contribution[] | null>(null);
  const [total, setTotal] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);
  const [cf, setCf] = useState<CFData | null>(null);
  const [lc, setLc] = useState<LCData | null>(null);

  useEffect(() => {
    const json = (url: string) => fetch(url).then((r) => r.json());
    json(`https://api.github.com/users/${GITHUB_USER}`).then(setGithub).catch(() => {});
    json(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USER}?y=last`)
      .then((d: { contributions: Contribution[]; total?: Record<string, number> }) => {
        setContributions(d.contributions);
        setTotal(d.total?.lastYear ?? null);
      })
      .catch(() => setFailed(true));
    json("/api/cf").then(setCf).catch(() => {});
    json("/api/lc").then(setLc).catch(() => {});
  }, []);

  // Built only once data arrives (client-side) so server and client HTML can't disagree on "today".
  const grid = buildGrid(contributions);
  const startsMonth = (w: number) => w === 0 || grid[w][0].date.getMonth() !== grid[w - 1][0].date.getMonth();
  const activeDays = contributions?.filter((c) => c.count > 0).length ?? 0;

  const ratings = cf?.rating?.length
    ? cf.rating.map((r) => {
        const d = new Date(r.ratingUpdateTimeSeconds * 1000);
        return { label: `${MONTHS[d.getMonth()]} '${String(d.getFullYear()).slice(2)}`, rating: r.newRating };
      })
    : CF_RATING_HISTORY; // fallback keeps the chart populated if the API is down
  const cfMax = cf?.user?.maxRating ?? Math.max(...ratings.map((r) => r.rating));
  const cfRank = cf?.user?.maxRank ? cf.user.maxRank[0].toUpperCase() + cf.user.maxRank.slice(1) : "Specialist";
  const dash = (v: number | null | undefined) => (v == null ? "—" : v.toLocaleString());

  const platforms = [
    {
      name: "LeetCode",
      href: `https://leetcode.com/${GITHUB_USER}`,
      stats: [
        ["Max rating", "1837"],
        ["Problems solved", dash(lc?.totalSolved)],
        ["Hard solved", dash(lc?.hardSolved)],
        ["Global rank", lc?.ranking == null ? "—" : `#${lc.ranking.toLocaleString()}`],
      ],
    },
    {
      name: "Codeforces",
      href: `https://codeforces.com/profile/${GITHUB_USER}`,
      stats: [
        ["Max rating", String(cfMax)],
        ["Max rank", cfRank],
        ["Problems solved", dash(cf?.solvedCount)],
        ["Contests", String(cf?.rating?.length ?? "—")],
      ],
    },
  ];

  return (
    <Section
      id="code"
      tone="night"
      index="03"
      eyebrow="Code"
      title="Open source and problem solving."
      intro="Live numbers from GitHub, Codeforces and LeetCode."
    >
      <div className="grid gap-4">
        <Panel
          title="GitHub activity"
          aside={<TextLink href={`https://github.com/${GITHUB_USER}`} night>@{GITHUB_USER}</TextLink>}
        >
          <dl className="hairline-grid-night mb-6 grid-cols-2 lg:grid-cols-4">
            <Stat value={dash(github?.public_repos)} label="Public repos" />
            <Stat value={dash(github?.followers)} label="Followers" />
            <Stat value={dash(total)} label="Contributions, past year" />
            <Stat value={contributions ? String(longestStreak(contributions)) : "—"} label={`Longest streak · ${activeDays} active days`} />
          </dl>
          {contributions ? (
          <div className="overflow-x-auto pb-1" tabIndex={0} role="region" aria-label="GitHub contribution heatmap, scrollable">
            <div className="inline-flex flex-col">
              <div className="flex">
                {grid.map((col, w) => (
                  <div key={w} className={`mr-[3px] flex flex-col gap-[3px] ${w > 0 && startsMonth(w) ? "ml-2" : ""}`}>
                    {col.map((c, d) => (
                      <div
                        key={d}
                        title={c.future ? undefined : `${c.count} contribution${c.count === 1 ? "" : "s"} on ${c.date.toDateString().slice(4)}`}
                        className={`size-[11px] rounded-[2px] ${LEVEL_CLASS[c.level]} ${c.future ? "invisible" : ""}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
              <div className="mt-2 flex" aria-hidden>
                {grid.map((col, w) => (
                  <div key={w} className={`mr-[3px] w-[11px] font-mono text-[10px] whitespace-nowrap text-snow-2 ${w > 0 && startsMonth(w) ? "ml-2" : ""}`}>
                    {startsMonth(w) ? MONTHS[col[0].date.getMonth()] : ""}
                  </div>
                ))}
              </div>
            </div>
          </div>
          ) : (
            <p className="font-mono text-[0.7rem] text-snow-2">
              {failed ? "Couldn't load GitHub activity right now." : "Loading GitHub activity…"}
            </p>
          )}
        </Panel>

        <Panel
          title="Codeforces rating growth"
          aside={
            <p className="font-mono text-label text-snow-2">
              {ratings[0].rating} → <span className="text-signal-soft">{cfMax}</span> · {cfRank}
            </p>
          }
        >
          <RatingChart data={ratings} />
        </Panel>

        <div className="grid gap-4 md:grid-cols-2">
          {platforms.map((p) => (
            <Panel key={p.name} title={p.name} aside={<TextLink href={p.href} night>View profile</TextLink>}>
              <dl className="divide-y divide-night-line">
                {p.stats.map(([label, value]) => (
                  <div key={label} className="flex items-baseline justify-between py-3">
                    <dt className="text-sm text-snow-2">{label}</dt>
                    <dd className="font-mono text-sm font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </Panel>
          ))}
        </div>
      </div>
    </Section>
  );
}

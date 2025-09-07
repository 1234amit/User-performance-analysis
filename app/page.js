"use client";
import React, { useMemo, useState } from "react";
import Link from "next/link";

function Stat({ label, value, delta, accent = "indigo" }) {
  const up = String(delta).trim().startsWith("+");
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
      <p className="text-sm text-gray-500">{label}</p>
      <div className="mt-2 flex items-end justify-between">
        <p className="text-2xl font-semibold text-gray-900">{value}</p>
        <span className={`rounded-full px-2 py-1 text-xs ${up ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"}`}>{delta}</span>
      </div>
      <div className={`mt-4 h-1.5 w-full rounded-full bg-${accent}-100`}>
        <div className={`h-1.5 rounded-full bg-${accent}-500`} style={{ width: up ? "76%" : "48%" }} />
      </div>
    </div>
  );
}

function Sparkline({ data, stroke = "#6366f1", fill = "rgba(99,102,241,0.12)", width = 640, height = 160 }) {
  const d = useMemo(() => {
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = Math.max(1, max - min);
    const step = width / Math.max(1, data.length - 1);
    const points = data.map((v, i) => {
      const x = i * step;
      const y = height - ((v - min) / range) * height;
      return [x, y];
    });
    const line = points.map(([x, y], i) => `${i ? "L" : "M"}${x},${y}`).join(" ");
    const area = `M0,${height} ${line} L${width},${height} Z`;
    return { line, area };
  }, [data, width, height]);
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-56 w-full">
      <path d={d.area} fill={fill} />
      <path d={d.line} fill="none" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function ProgressBars({ data, color = "#10b981" }) {
  const max = Math.max(...data.map(x => x.value));
  return (
    <div className="flex h-56 items-end gap-2">
      {data.map((d, i) => (
        <div key={i} className="flex-1">
          <div className="relative flex h-full items-end">
            <div className="w-full rounded-t-md" style={{ background: color, height: `${(d.value / max) * 100}%` }} />
          </div>
          <p className="mt-2 text-center text-xs text-gray-500">{d.label}</p>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const [range, setRange] = useState("7d");
  const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const engagement = [64, 72, 69, 81, 95, 88, 102];
  const completion = [44, 59, 51, 73, 78, 69, 85];
  const satisfaction = 4.6;
  const leader = [
    { user: "Arif Hasan", score: 97, tasks: 58 },
    { user: "Nabila Rahman", score: 93, tasks: 51 },
    { user: "Sajid Khan", score: 90, tasks: 49 },
    { user: "Rifa Sultana", score: 88, tasks: 47 }
  ];
  const activities = [
    { title: "Goal reached: Onboarding CSAT", time: "2h ago" },
    { title: "Nabila completed 7 tasks", time: "5h ago" },
    { title: "New cohort invited: Designers", time: "Yesterday" },
    { title: "Weekly report generated", time: "Yesterday" }
  ];
  const ordersBars = labels.map((l, i) => ({ label: l, value: completion[i] }));
  const totalActive = engagement.reduce((a, b) => a + b, 0).toLocaleString();
  const totalTasks = completion.reduce((a, b) => a + b, 0).toLocaleString();

  return (
    <main className="min-h-screen bg-gray-50">
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 to-blue-500 text-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="text-sm uppercase tracking-wider text-white/80">Performance Intelligence</p>
              <h1 className="mt-2 text-4xl font-bold leading-tight md:text-5xl">Understand how your users perform</h1>
              <p className="mt-3 text-white/90">Track engagement, completion, satisfaction, and growth in one beautiful dashboard.</p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link href="/dashboard/analytics" className="group inline-flex items-center rounded-xl bg-white px-5 py-3 text-sm font-medium text-indigo-700 transition hover:bg-white/90">
                  Go to Analytics
                  <svg viewBox="0 0 24 24" className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none">
                    <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
                <select value={range} onChange={e => setRange(e.target.value)} className="rounded-xl bg-white/10 px-4 py-3 text-sm text-white ring-1 ring-white/30 outline-none backdrop-blur placeholder-white/70 focus:bg-white/20">
                  <option value="7d">Last 7 days</option>
                  <option value="30d">Last 30 days</option>
                  <option value="90d">Last 90 days</option>
                  <option value="ytd">Year to date</option>
                </select>
              </div>
            </div>
            <div className="w-full max-w-md rounded-2xl bg-white/10 p-5 ring-1 ring-white/20 backdrop-blur">
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-white/10 p-4">
                  <p className="text-xs text-white/80">Active sessions</p>
                  <p className="mt-1 text-2xl font-semibold">{totalActive}</p>
                </div>
                <div className="rounded-xl bg-white/10 p-4">
                  <p className="text-xs text-white/80">Tasks completed</p>
                  <p className="mt-1 text-2xl font-semibold">{totalTasks}</p>
                </div>
                <div className="rounded-xl bg-white/10 p-4">
                  <p className="text-xs text-white/80">Avg satisfaction</p>
                  <p className="mt-1 text-2xl font-semibold">{satisfaction}/5</p>
                </div>
                <div className="rounded-xl bg-white/10 p-4">
                  <p className="text-xs text-white/80">New users</p>
                  <p className="mt-1 text-2xl font-semibold">1,204</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <span aria-hidden className="pointer-events-none absolute -top-20 right-10 h-72 w-72 rounded-full bg-white/20 blur-3xl" />
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Stat label="Active Users" value="8,921" delta="+5.8%" />
          <Stat label="Tasks Completed" value="1,284" delta="+6.1%" accent="emerald" />
          <Stat label="Avg Session (min)" value="7.4" delta="-1.2%" accent="amber" />
          <Stat label="Satisfaction" value="4.6/5" delta="+0.2%" accent="fuchsia" />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Engagement Trend</h2>
              <p className="text-sm text-gray-500">Total {totalActive}</p>
            </div>
            <div className="mt-4">
              <Sparkline data={engagement} />
            </div>
            <div className="mt-2 grid grid-cols-7 text-center text-xs text-gray-500">
              {labels.map(l => <span key={l}>{l}</span>)}
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
            <h2 className="text-lg font-semibold text-gray-900">Daily Completion</h2>
            <div className="mt-4">
              <ProgressBars data={ordersBars} />
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Leaderboard</h2>
              <Link href="/dashboard/analytics" className="text-sm text-indigo-600 hover:underline">View full report</Link>
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">User</th>
                    <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">Score</th>
                    <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">Tasks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  {leader.map((p, i) => (
                    <tr key={i} className="hover:bg-gray-50">
                      <td className="whitespace-nowrap px-4 py-3 text-sm font-medium text-gray-900">{p.user}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-right text-sm text-gray-700">{p.score}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-right text-sm text-gray-700">{p.tasks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
            <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
            <ul className="mt-4 space-y-4">
              {activities.map((a, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-indigo-500" />
                  <div>
                    <p className="text-sm text-gray-900">{a.title}</p>
                    <p className="text-xs text-gray-500">{a.time}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-xl border border-gray-200 p-4">
              <p className="text-sm text-gray-700">Weekly summary is ready</p>
              <Link href="/dashboard/analytics" className="mt-2 inline-flex items-center text-sm text-indigo-600 hover:underline">
                Open report
                <svg viewBox="0 0 24 24" className="ml-1 h-4 w-4" fill="none">
                  <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 p-6 text-white shadow-sm">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h3 className="text-xl font-semibold">Level up your insights</h3>
              <p className="text-white/90">Enable advanced tracking and get anomaly alerts, funnels, and cohorts.</p>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/dashboard/analytics" className="group inline-flex items-center rounded-xl bg-white px-5 py-3 text-sm font-medium text-indigo-700 transition hover:bg-white/90">
                Explore Analytics
                <svg viewBox="0 0 24 24" className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none">
                  <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <button className="rounded-xl bg-white/10 px-5 py-3 text-sm font-medium text-white ring-1 ring-white/30 hover:bg-white/20">Enable Alerts</button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

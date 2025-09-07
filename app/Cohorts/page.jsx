"use client";
import React, { useMemo, useState } from "react";

export default function CohortsPage() {
  const [range, setRange] = useState("last_8w");
  const [groupBy, setGroupBy] = useState("week");
  const [query, setQuery] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [newCohort, setNewCohort] = useState({ name: "", property: "", from: "", to: "" });

  const [rows, setRows] = useState([
    { cohort: "Aug 2025 W1", users: 420, retention: [100, 62, 51, 44, 36, 29, 23] },
    { cohort: "Aug 2025 W2", users: 398, retention: [100, 59, 48, 39, 31, 27, 20] },
    { cohort: "Aug 2025 W3", users: 455, retention: [100, 64, 54, 43, 35, 30, 22] },
    { cohort: "Aug 2025 W4", users: 372, retention: [100, 58, 47, 38, 30, 25, 19] },
    { cohort: "Sep 2025 W1", users: 510, retention: [100, 66, 55, 46, 37, 31, 24] },
    { cohort: "Sep 2025 W2", users: 487, retention: [100, 63, 52, 42, 33, 28, 21] }
  ]);

  const filtered = useMemo(() => {
    if (!query.trim()) return rows;
    const q = query.toLowerCase();
    return rows.filter(r => r.cohort.toLowerCase().includes(q));
  }, [rows, query]);

  const metrics = useMemo(() => {
    const totalUsers = rows.reduce((a, b) => a + b.users, 0);
    const avgD1 = Math.round(rows.reduce((a, b) => a + b.retention[1], 0) / rows.length);
    const avgD7 = Math.round(rows.reduce((a, b) => a + b.retention[3], 0) / rows.length);
    const avgD30 = Math.round(rows.reduce((a, b) => a + b.retention[6], 0) / rows.length);
    return { totalUsers: totalUsers.toLocaleString(), avgD1, avgD7, avgD30 };
  }, [rows]);

  const columns = ["W0", "W1", "W2", "W3", "W4", "W5", "W6"];

  const bgFor = v => `rgba(99,102,241,${0.12 + (v / 100) * 0.78})`;
  const textFor = v => (v >= 55 ? "#ffffff" : "#111827");
  const exportCsv = () => {
    const head = ["Cohort", "Users", ...columns];
    const data = filtered.map(r => [r.cohort, r.users, ...r.retention]);
    const csv = [head, ...data].map(r => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cohorts_retention.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const addCohort = () => {
    if (!newCohort.name) return;
    const seed = Math.max(320, Math.floor(200 + Math.random() * 500));
    const base = 50 + Math.floor(Math.random() * 20);
    const ret = [100, base, Math.max(42, base - 8), Math.max(33, base - 16), Math.max(26, base - 22), Math.max(20, base - 28), Math.max(15, base - 33)];
    setRows([{ cohort: newCohort.name, users: seed, retention: ret }, ...rows]);
    setShowModal(false);
    setNewCohort({ name: "", property: "", from: "", to: "" });
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Cohorts</h1>
            <p className="text-sm text-gray-500">Retention by signup {groupBy}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <select value={range} onChange={e => setRange(e.target.value)} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none ring-indigo-500 focus:ring-2">
              <option value="last_8w">Last 8 weeks</option>
              <option value="last_6m">Last 6 months</option>
              <option value="ytd">Year to date</option>
            </select>
            <select value={groupBy} onChange={e => setGroupBy(e.target.value)} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none ring-indigo-500 focus:ring-2">
              <option value="week">Group by week</option>
              <option value="month">Group by month</option>
            </select>
            <div className="relative">
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search cohort" className="rounded-lg border border-gray-300 bg-white px-3 py-2 pl-9 text-sm outline-none ring-indigo-500 focus:ring-2" />
              <span className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-gray-400">⌕</span>
            </div>
            <button onClick={() => setShowModal(true)} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">Create cohort</button>
            <button onClick={exportCsv} className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Export CSV</button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
            <p className="text-sm text-gray-500">Total users</p>
            <p className="mt-2 text-2xl font-semibold text-gray-900">{metrics.totalUsers}</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
            <p className="text-sm text-gray-500">Avg D1 retention</p>
            <p className="mt-2 text-2xl font-semibold text-gray-900">{metrics.avgD1}%</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
            <p className="text-sm text-gray-500">Avg W3 retention</p>
            <p className="mt-2 text-2xl font-semibold text-gray-900">{metrics.avgD7}%</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
            <p className="text-sm text-gray-500">Avg W6 retention</p>
            <p className="mt-2 text-2xl font-semibold text-gray-900">{metrics.avgD30}%</p>
          </div>
        </div>

        <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Retention heatmap</h2>
            <div className="flex items-center gap-3 text-xs text-gray-500">
              <span className="inline-flex h-3 w-10 rounded" style={{ background: "rgba(99,102,241,0.15)" }} />
              <span>Low</span>
              <span className="inline-flex h-3 w-10 rounded" style={{ background: "rgba(99,102,241,0.9)" }} />
              <span>High</span>
            </div>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Cohort</th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Users</th>
                  {columns.map(c => (
                    <th key={c} className="px-2 py-3 text-center text-xs font-medium uppercase tracking-wider text-gray-500">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {filtered.map((r, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="whitespace-nowrap px-4 py-3 text-sm font-medium text-gray-900">{r.cohort}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-700">{r.users.toLocaleString()}</td>
                    {r.retention.map((v, j) => (
                      <td key={j} className="px-2 py-2 text-center">
                        <span className="inline-flex w-12 items-center justify-center rounded text-xs font-semibold" style={{ background: bgFor(v), color: textFor(v) }}>
                          {v}%
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-gray-500">Showing {filtered.length} cohorts</p>
            <div className="flex items-center gap-2">
              <button className="rounded-lg border border-gray-300 px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Previous</button>
              <button className="rounded-lg border border-gray-300 px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Next</button>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
            <h3 className="text-lg font-semibold text-gray-900">Create a segment</h3>
            <div className="mt-4 space-y-3">
              <input placeholder="Name" className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none ring-indigo-500 focus:ring-2" />
              <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none ring-indigo-500 focus:ring-2">
                <option>Property equals</option>
                <option>Property contains</option>
                <option>Country is</option>
                <option>Device is</option>
              </select>
              <input placeholder="Value" className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none ring-indigo-500 focus:ring-2" />
              <button className="w-full rounded-lg bg-gray-100 px-4 py-2 text-sm text-gray-800 hover:bg-gray-200">Preview users</button>
              <button className="w-full rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">Save segment</button>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 lg:col-span-2">
            <h3 className="text-lg font-semibold text-gray-900">Cohort list</h3>
            <div className="mt-4 overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Name</th>
                    <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">Users</th>
                    <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">W1</th>
                    <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">W3</th>
                    <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">W6</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  {filtered.map((r, i) => (
                    <tr key={i} className="hover:bg-gray-50">
                      <td className="whitespace-nowrap px-4 py-3 text-sm font-medium text-gray-900">{r.cohort}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-right text-sm text-gray-700">{r.users.toLocaleString()}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-right text-sm text-gray-700">{r.retention[1]}%</td>
                      <td className="whitespace-nowrap px-4 py-3 text-right text-sm text-gray-700">{r.retention[3]}%</td>
                      <td className="whitespace-nowrap px-4 py-3 text-right text-sm text-gray-700">{r.retention[6]}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 flex justify-end">
              <button onClick={exportCsv} className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Export table</button>
            </div>
          </div>
        </div>
      </section>

      {showModal && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <h3 className="text-lg font-semibold text-gray-900">Create cohort</h3>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input value={newCohort.name} onChange={e => setNewCohort({ ...newCohort, name: e.target.value })} placeholder="Name" className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none ring-indigo-500 focus:ring-2" />
              <input value={newCohort.property} onChange={e => setNewCohort({ ...newCohort, property: e.target.value })} placeholder="Property filter" className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none ring-indigo-500 focus:ring-2" />
              <input type="date" value={newCohort.from} onChange={e => setNewCohort({ ...newCohort, from: e.target.value })} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none ring-indigo-500 focus:ring-2" />
              <input type="date" value={newCohort.to} onChange={e => setNewCohort({ ...newCohort, to: e.target.value })} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none ring-indigo-500 focus:ring-2" />
            </div>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button onClick={() => setShowModal(false)} className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Cancel</button>
              <button onClick={addCohort} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">Add cohort</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

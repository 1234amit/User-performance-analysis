"use client";
import React, { useMemo, useState } from "react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar } from "recharts";

const analytics = () => {
  const [range, setRange] = useState("7d");
  const kpis = [
    { label: "Total Revenue", value: "$24,320", delta: "+12.4%" },
    { label: "Orders", value: "1,284", delta: "+6.1%" },
    { label: "Conversion Rate", value: "3.4%", delta: "+0.3%" },
    { label: "Active Users", value: "8,921", delta: "-1.8%" }
  ];
  const revenueData = [1200, 1800, 1600, 2200, 2600, 2400, 3000];
  const ordersData = [86, 120, 98, 140, 152, 133, 171];
  const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const sources = [
    { label: "Organic", value: 42, color: "#4f46e5" },
    { label: "Paid", value: 23, color: "#22c55e" },
    { label: "Social", value: 19, color: "#f59e0b" },
    { label: "Referral", value: 16, color: "#ef4444" }
  ];
  const donutGradient = useMemo(() => {
    let start = 0;
    const total = sources.reduce((s, x) => s + x.value, 0);
    const parts = sources.map(s => {
      const end = start + (s.value / total) * 100;
      const seg = `${s.color} ${start}% ${end}%`;
      start = end;
      return seg;
    });
    return `conic-gradient(${parts.join(",")})`;
  }, [sources]);
  const products = [
    { name: "Urban Hoodie", views: 9412, sales: 432, revenue: 8640 },
    { name: "Minimal Backpack", views: 7110, sales: 318, revenue: 9550 },
    { name: "Classic Sneakers", views: 10034, sales: 504, revenue: 15120 },
    { name: "Leather Wallet", views: 3890, sales: 156, revenue: 4680 }
  ];
  const formatMoney = n => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  const data = labels.map((d, i) => ({ name: d, revenue: revenueData[i], orders: ordersData[i] }));
  const handleExport = () => {
    const rows = [
      ["Metric", "Value"],
      ...kpis.map(k => [k.label, k.value]),
      [],
      ["Day", "Revenue", "Orders"],
      ...labels.map((d, i) => [d, revenueData[i], ordersData[i]]),
      [],
      ["Product", "Views", "Sales", "Revenue"],
      ...products.map(p => [p.name, p.views, p.sales, p.revenue])
    ];
    const csv = rows.map(r => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `analytics_${range}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Analytics</h1>
            <p className="text-sm text-gray-500">Overview of performance and trends</p>
          </div>
          <div className="flex items-center gap-3">
            <select value={range} onChange={e => setRange(e.target.value)} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none ring-indigo-500 focus:ring-2">
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="ytd">Year to date</option>
            </select>
            <button onClick={handleExport} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700">Export CSV</button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((k, i) => (
            <div key={i} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
              <p className="text-sm text-gray-500">{k.label}</p>
              <div className="mt-2 flex items-end justify-between">
                <p className="text-2xl font-semibold text-gray-900">{k.value}</p>
                <span className={`rounded-full px-2 py-1 text-xs ${k.delta.startsWith("+") ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"}`}>{k.delta}</span>
              </div>
              <div className="mt-4 h-8 w-full overflow-hidden rounded-md bg-gradient-to-r from-indigo-50 to-indigo-100"></div>
            </div>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Revenue</h2>
              <p className="text-sm text-gray-500">{formatMoney(revenueData.reduce((a, b) => a + b, 0))}</p>
            </div>
            <div className="mt-4 h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ left: 0, right: 0, top: 10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#6366f1" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="#6366f1" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="#e5e7eb" strokeDasharray="4 4" />
                  <XAxis dataKey="name" tick={{ fill: "#6b7280", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#6b7280", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Area type="monotone" dataKey="revenue" stroke="#6366f1" fill="url(#revFill)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
            <h2 className="text-lg font-semibold text-gray-900">Traffic Sources</h2>
            <div className="mt-4 flex items-center gap-6">
              <div className="relative h-40 w-40">
                <div className="h-40 w-40 rounded-full" style={{ background: donutGradient }}></div>
                <div className="absolute inset-3 rounded-full bg-white"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-xs text-gray-500">Sessions</p>
                    <p className="text-xl font-semibold text-gray-900">{(sources.reduce((a, b) => a + b.value, 0) * 100).toLocaleString()}</p>
                  </div>
                </div>
              </div>
              <div className="flex-1 space-y-3">
                {sources.map((s, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: s.color }}></span>
                      <span className="text-sm text-gray-700">{s.label}</span>
                    </div>
                    <span className="text-sm font-medium text-gray-900">{s.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Daily Orders</h2>
              <p className="text-sm text-gray-500">{ordersData.reduce((a, b) => a + b, 0).toLocaleString()}</p>
            </div>
            <div className="mt-4 h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ left: 0, right: 0, top: 10, bottom: 0 }}>
                  <CartesianGrid stroke="#e5e7eb" strokeDasharray="4 4" />
                  <XAxis dataKey="name" tick={{ fill: "#6b7280", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#6b7280", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Bar dataKey="orders" fill="#10b981" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Top Products</h2>
              <div className="flex items-center gap-2">
                <input placeholder="Search" className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none ring-indigo-500 focus:ring-2" />
              </div>
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Product</th>
                    <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">Views</th>
                    <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">Sales</th>
                    <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">Revenue</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  {products.map((p, i) => (
                    <tr key={i} className="hover:bg-gray-50">
                      <td className="whitespace-nowrap px-4 py-3 text-sm font-medium text-gray-900">{p.name}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-right text-sm text-gray-700">{p.views.toLocaleString()}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-right text-sm text-gray-700">{p.sales.toLocaleString()}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-right text-sm font-medium text-gray-900">{formatMoney(p.revenue)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 flex justify-end">
              <button className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">View all</button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default analytics;

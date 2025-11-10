import React, { useEffect, useMemo, useState } from "react";
import {
  ResponsiveContainer,
  LineChart, Line,
  BarChart, Bar,
  PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from "recharts";

// --- Static demo data ---
const likesData = [
  { month: "Jan", likes: 4200 },
  { month: "Feb", likes: 5100 },
  { month: "Mar", likes: 4700 },
  { month: "Apr", likes: 6100 },
  { month: "May", likes: 7400 },
  { month: "Jun", likes: 8200 },
  { month: "Jul", likes: 9100 },
  { month: "Aug", likes: 8700 },
  { month: "Sep", likes: 9600 },
  { month: "Oct", likes: 11200 },
  { month: "Nov", likes: 12050 },
  { month: "Dec", likes: 13100 },
];

const audience = [
  { name: "18–24", value: 24 },
  { name: "25–34", value: 38 },
  { name: "35–44", value: 20 },
  { name: "45–54", value: 10 },
  { name: "55+",   value: 8 },
];

const PIE_COLORS = ["#3B82F6", "#22C55E", "#F59E0B", "#EF4444", "#8B5CF6"];

// --- Utility: create initial live points ---
function makeLiveSeries(n = 20, start = 50) {
  const arr = [];
  let v = start;
  for (let i = 0; i < n; i++) {
    v = Math.max(0, v + (Math.random() * 10 - 5)); // random walk
    arr.push({ t: i, value: Number(v.toFixed(1)) });
  }
  return arr;
}

export default function Analytics() {
  // Live chart state
  const [live, setLive] = useState(() => makeLiveSeries());

  // Tick every 1.5s to simulate activity
  useEffect(() => {
    const id = setInterval(() => {
      setLive(prev => {
        const nextT = prev.length ? prev[prev.length - 1].t + 1 : 0;
        const lastV = prev.length ? prev[prev.length - 1].value : 50;
        const nextV = Math.max(0, lastV + (Math.random() * 12 - 6));
        const next = [...prev.slice(-19), { t: nextT, value: Number(nextV.toFixed(1)) }];
        return next;
      });
    }, 1500);
    return () => clearInterval(id);
  }, []);

  const totalAudience = useMemo(
    () => audience.reduce((s, a) => s + a.value, 0),
    []
  );

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-3xl font-bold">📊 Analytics</h1>
      <p className="text-gray-600 dark:text-gray-300">
        Key trends, audience insights, and live activity for your social presence.
      </p>

      {/* Row 1: Likes Growth (Bar) + Audience (Pie) */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Likes Growth - Bar Chart */}
        <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Likes Growth (Monthly)</h2>
            <span className="text-sm text-green-600 dark:text-green-400">+14% YoY</span>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={likesData} margin={{ top: 10, right: 20, bottom: 0, left: -10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="likes" name="Likes" fill="#3B82F6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Audience Demographics - Pie Chart */}
        <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Audience Demographics</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={audience}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={55}
                    outerRadius={95}
                    paddingAngle={4}
                  >
                    {audience.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2">
              {audience.map((a, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span
                      className="inline-block w-3 h-3 rounded"
                      style={{ background: PIE_COLORS[i % PIE_COLORS.length] }}
                    />
                    <span className="font-medium">{a.name}</span>
                  </div>
                  <span className="text-gray-600 dark:text-gray-300">
                    {a.value}% ({Math.round((a.value / totalAudience) * 100)}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Live Activity (auto-updating line) */}
      <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-semibold">Live Activity (Realtime)</h2>
          <span className="text-sm text-gray-500">
            Updates every 1.5s • last value:{" "}
            <span className="font-semibold">
              {live.length ? live[live.length - 1].value : 0}
            </span>
          </span>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={live} margin={{ top: 10, right: 20, bottom: 0, left: -10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="t" tickFormatter={(t) => `${t}s`} />
              <YAxis />
              <Tooltip labelFormatter={(t) => `t=${t}s`} />
              <Legend />
              <Line
                type="monotone"
                dataKey="value"
                name="Active users"
                stroke="#22C55E"
                strokeWidth={3}
                dot={false}
                isAnimationActive={true}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

import React, { useEffect, useState } from "react";
import useLiveNumber from "../hooks/useLiveNumber";

import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  PieChart, Pie, Cell,
  LineChart, Line, ResponsiveContainer
} from "recharts";

export default function Analytics() {

  // ✅ Live Animated Stats using Custom Hook
  const followers = useLiveNumber(12400);
  const likes = useLiveNumber(48000, 10);
  const comments = useLiveNumber(3100, 4);
  const shares = useLiveNumber(1200, 2);

  // ✅ Likes Growth (Bar Chart Data)
  const likesGrowth = [
    { month: "Jan", likes: 3000 },
    { month: "Feb", likes: 5000 },
    { month: "Mar", likes: 8000 },
    { month: "Apr", likes: 12000 },
    { month: "May", likes: 16000 },
    { month: "Jun", likes: 20000 }
  ];

  // ✅ Audience Pie Chart
  const audience = [
    { group: "18–24", value: 24 },
    { group: "25–34", value: 38 },
    { group: "35–44", value: 20 },
    { group: "45–54", value: 10 },
    { group: "55+", value: 8 }
  ];

  const COLORS = ["#3B82F6", "#60A5FA", "#93C5FD", "#BFDBFE", "#E0F2FE"];

  // ✅ Realtime Line Chart
  const [liveData, setLiveData] = useState([{ time: 0, users: 50 }]);

  useEffect(() => {
    let t = 1;
    const interval = setInterval(() => {
      setLiveData(prev => [...prev.slice(-15), { time: t++, users: 40 + Math.random() * 25 }]);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-10">

      <div>
        <h1 className="text-3xl font-semibold">📊 Analytics</h1>
        <p className="text-gray-600 dark:text-gray-300">
          Key trends, audience insights, & live activity.
        </p>
      </div>

      {/* ✅ Live Stats Section */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
        <Stat label="Followers" value={followers.toLocaleString()} />
        <Stat label="Likes" value={likes.toLocaleString()} />
        <Stat label="Comments" value={comments.toLocaleString()} />
        <Stat label="Shares" value={shares.toLocaleString()} />
      </div>

      {/* ✅ Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

        <Card title="Likes Growth (Monthly)">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={likesGrowth}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="likes" fill="#3B82F6" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Audience Demographics">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={audience} dataKey="value" nameKey="group" outerRadius={110} label>
                {audience.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </Card>

      </div>

      {/* ✅ Realtime Live Chart */}
      <Card title="Live Activity (Realtime)">
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={liveData}>
            <XAxis dataKey="time" tickFormatter={t => `${t}s`} />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="users" stroke="#3B82F6" strokeWidth={3} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </Card>

    </div>
  );
}

// ✅ Small Reusable Components
function Stat({ label, value }) {
  return (
    <div className="p-5 bg-white dark:bg-gray-800 shadow rounded-xl text-center">
      <p className="text-gray-500 dark:text-gray-300">{label}</p>
      <h3 className="text-3xl font-bold">{value}</h3>
    </div>
  );
}

function Card({ title, children }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
      <h2 className="text-lg font-semibold mb-3">{title}</h2>
      {children}
    </div>
  );
}

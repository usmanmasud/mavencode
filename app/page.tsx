// app/page.tsx
"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

// ================= DATA =================
const stats = [
  { label: "New Tickets", value: 43, change: "+6%", positive: true },
  { label: "Closed Today", value: 17, change: "-3%", positive: false },
  { label: "New Replies", value: 7, change: "+9%", positive: true },
  { label: "Followers", value: "27.3k", change: "+3%", positive: true },
  { label: "Daily earnings", value: "$95", change: "-2%", positive: false },
  { label: "Products", value: 621, change: "-1%", positive: false },
];

const activityData = [
  { value: 10 },
  { value: 15 },
  { value: 12 },
  { value: 20 },
  { value: 18 },
  { value: 25 },
  { value: 22 },
  { value: 30 },
];

const pieData = [
  { name: "A", value: 40 },
  { name: "B", value: 30 },
  { name: "C", value: 20 },
  { name: "D", value: 10 },
];

// ================= COMPONENTS =================
function StatCard({ label, value, change, positive }: any) {
  return (
    <Card className="rounded-2xl shadow-sm bg-white">
      <CardContent className="p-4">
        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-500">{label}</p>
          <span
            className={`text-xs font-medium ${
              positive ? "text-green-500" : "text-red-500"
            }`}
          >
            {change}
          </span>
        </div>
        <h2 className="text-2xl font-semibold mt-2">{value}</h2>
      </CardContent>
    </Card>
  );
}

function ActivityChart() {
  return (
    <Card className="col-span-2 rounded-2xl shadow-sm bg-white">
      <CardContent className="p-4">
        <h2 className="text-sm text-gray-600 mb-4">Development Activity</h2>
        <div className="h-40">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={activityData}>
              <Line
                type="monotone"
                dataKey="value"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

function DonutChartCard() {
  const COLORS = ["#84cc16", "#65a30d", "#4d7c0f"];

  return (
    <Card className="rounded-2xl shadow-sm bg-white">
      <CardContent className="p-4">
        <h2 className="text-sm text-gray-600 mb-4">Chart title</h2>
        <div className="h-40">
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={pieData}
                innerRadius={50}
                outerRadius={70}
                dataKey="value"
              >
                {pieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

function PieChartCard() {
  const COLORS = ["#1e3a8a", "#3b82f6", "#93c5fd", "#bfdbfe"];

  return (
    <Card className="rounded-2xl shadow-sm bg-white">
      <CardContent className="p-4">
        <h2 className="text-sm text-gray-600 mb-4">Chart title</h2>
        <div className="h-40">
          <ResponsiveContainer>
            <PieChart>
              <Pie data={pieData} dataKey="value">
                {pieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

function ActivityTable() {
  const rows = [
    { name: "Ronald Bradley", commit: "Initial commit", date: "May 6, 2018" },
    {
      name: "Russell Gibson",
      commit: "Main structure",
      date: "April 22, 2018",
    },
    {
      name: "Beverly Armstrong",
      commit: "Left sidebar adjustments",
      date: "April 15, 2018",
    },
  ];

  return (
    <Card className="rounded-2xl shadow-sm bg-white">
      <CardContent className="p-4">
        <h2 className="text-sm text-gray-600 mb-4">Development Activity</h2>
        <table className="w-full text-sm">
          <thead className="text-gray-500">
            <tr className="text-left">
              <th className="pb-2">User</th>
              <th>Commit</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className="border-t">
                <td className="py-2 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gray-300" />
                  {row.name}
                </td>
                <td>{row.commit}</td>
                <td>{row.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}

// ================= PAGE =================
export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-6 space-y-6">
      <h1 className="text-xl font-semibold">Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
        {stats.map((s, i) => (
          <StatCard key={i} {...s} />
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <ActivityChart />
        <DonutChartCard />
        <PieChartCard />
      </div>

      {/* Table */}
      <ActivityTable />
    </div>
  );
}

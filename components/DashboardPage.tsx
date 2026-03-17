"use client";

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { RootState } from '../store';
import { fetchDashboardDataRequest } from '../store/slices/dashboardSlice';
import { logout } from '../store/slices/authSlice';

// ================= NAVBAR =================
function Navbar() {
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div className="bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 font-semibold">
          <div className="w-6 h-6 bg-blue-500 rounded" />
          tabler
        </div>

        <div className="flex items-center gap-4 text-sm text-gray-500">
          <span className="hidden sm:inline">Welcome, {user?.name}</span>
          <button className="px-3 py-1 border rounded hover:bg-gray-50">Source code</button>
          <button 
            onClick={handleLogout}
            className="px-3 py-1 border rounded hover:bg-red-50 hover:text-red-600"
          >
            Logout
          </button>
          <div className="w-8 h-8 rounded-full bg-gray-300" />
        </div>
      </div>
    </div>
  );
}

// ================= TABS =================
function Tabs() {
  const tabs = [
    "Home",
    "Interface",
    "Components",
    "Pages",
    "Forms",
    "Gallery",
    "Documentation",
  ];

  return (
    <div className="bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex gap-4 sm:gap-6 text-sm overflow-x-auto">
        {tabs.map((tab, i) => (
          <div
            key={i}
            className={`py-3 border-b-2 cursor-pointer whitespace-nowrap ${
              i === 0
                ? "border-blue-500 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab}
          </div>
        ))}
      </div>
    </div>
  );
}

// ================= COMPONENTS =================
interface StatCardProps {
  label: string;
  value: string | number;
  change: string;
  positive: boolean;
  loading?: boolean;
}

function StatCard({ label, value, change, positive, loading }: StatCardProps) {
  if (loading) {
    return (
      <div className="bg-white border rounded-lg px-4 py-3">
        <div className="animate-pulse">
          <div className="h-3 bg-gray-200 rounded mb-2"></div>
          <div className="h-6 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border rounded-lg px-4 py-3 hover:shadow-md transition-shadow">
      <div className="flex justify-between text-xs text-gray-500">
        <span>{label}</span>
        <span className={positive ? "text-green-500" : "text-red-500"}>
          {change}
        </span>
      </div>
      <div className="text-xl sm:text-2xl font-semibold mt-2">{value}</div>
    </div>
  );
}

function ActivityChart() {
  const { activityData, loading } = useSelector((state: RootState) => state.dashboard);
  
  // Use original static data as fallback or when loading
  const chartData = loading || !activityData.length 
    ? [10, 12, 11, 15, 13, 14, 20, 18, 17, 25, 22].map((v, i) => ({ value: v, index: i }))
    : activityData.slice(0, 11).map((item, i) => ({ value: item.value, index: i }));

  if (loading) {
    return (
      <div className="bg-white border rounded-lg p-4 col-span-1 sm:col-span-2">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded mb-4"></div>
          <div className="h-40 bg-gray-200 rounded mb-4"></div>
          <div className="space-y-2">
            <div className="h-3 bg-gray-200 rounded"></div>
            <div className="h-3 bg-gray-200 rounded"></div>
            <div className="h-3 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border rounded-lg p-4 col-span-1 sm:col-span-2">
      <div className="text-sm text-gray-600 mb-3">Development Activity</div>

      <div className="h-40">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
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

      <div className="mt-4 text-xs text-gray-500 grid grid-cols-3 pb-2 border-b">
        <span>USER</span>
        <span>COMMIT</span>
        <span>DATE</span>
      </div>

      <div className="divide-y text-sm">
        {[
          ["Ronald Bradley", "Initial commit", "May 6, 2018"],
          ["Russell Gibson", "Main structure", "April 22, 2018"],
          ["Beverly Armstrong", "Left sidebar adjustments", "April 15, 2018"],
        ].map((row, i) => (
          <div key={i} className="grid grid-cols-3 py-3 items-center">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-gray-300" />
              <span className="truncate">{row[0]}</span>
            </div>
            <span className="truncate">{row[1]}</span>
            <span className="text-xs sm:text-sm">{row[2]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DonutChart() {
  const donutData = [37, 63];
  
  return (
    <div className="bg-white border rounded-lg p-4">
      <div className="text-sm text-gray-600 mb-3">Chart title</div>
      <div className="h-40 flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={donutData.map((v) => ({ value: v }))}
              innerRadius={50}
              outerRadius={70}
              dataKey="value"
            >
              <Cell fill="#84cc16" />
              <Cell fill="#4d7c0f" />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function PieChartCard() {
  const pieData = [47.4, 33.1, 10.5, 9.0];
  const colors = ["#1e3a8a", "#3b82f6", "#93c5fd", "#bfdbfe"];

  return (
    <div className="bg-white border rounded-lg p-4">
      <div className="text-sm text-gray-600 mb-3">Chart title</div>
      <div className="h-40">
        <ResponsiveContainer>
          <PieChart>
            <Pie data={pieData.map((v) => ({ value: v }))} dataKey="value">
              {pieData.map((_, i) => (
                <Cell key={i} fill={colors[i]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// ================= PAGE =================
export default function DashboardPage() {
  const dispatch = useDispatch();
  const { stats, loading } = useSelector((state: RootState) => state.dashboard);

  useEffect(() => {
    dispatch(fetchDashboardDataRequest());
    const interval = setInterval(() => {
      dispatch(fetchDashboardDataRequest());
    }, 30000); // Refresh every 30 seconds

    return () => clearInterval(interval);
  }, [dispatch]);

  // Enhanced stats with dynamic data
  const statsData = [
    { label: "New Tickets", value: stats.newTickets || 43, change: "+6%", positive: true },
    { label: "Closed Today", value: stats.closedToday || 17, change: "-3%", positive: false },
    { label: "New Replies", value: stats.newReplies || 7, change: "+9%", positive: true },
    { label: "Followers", value: stats.followers || "27.3k", change: "+3%", positive: true },
    { label: "Daily earnings", value: stats.dailyEarnings || "$95", change: "-2%", positive: false },
    { label: "Products", value: stats.products || 621, change: "-1%", positive: false },
  ];

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />
      <Tabs />

      <div className="max-w-7xl mx-auto p-4 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-lg font-semibold">Dashboard</h1>
          {loading && (
            <div className="text-sm text-blue-500 flex items-center gap-2">
              <div className="w-3 h-3 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              Updating...
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
          {statsData.map((s, i) => (
            <StatCard key={i} {...s} loading={loading} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          <ActivityChart />
          <DonutChart />
          <PieChartCard />
        </div>
      </div>
    </div>
  );
}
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
    <div className="bg-white/95 backdrop-blur-md border-b border-gray-200/60 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3 font-bold text-lg">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center shadow-md">
            <div className="w-4 h-4 bg-white rounded"></div>
          </div>
          <span className="text-gray-900">tabler</span>
        </div>

        <div className="flex items-center gap-4 text-sm">
          <span className="hidden sm:inline text-gray-600 font-medium">Welcome, {user?.name}</span>
          <button className="bg-white hover:bg-gray-50 text-gray-700 font-medium px-4 py-2 rounded-lg border border-gray-300 shadow-sm hover:shadow-md transition-all duration-200 hover:border-gray-400">
            Source code
          </button>
          <button 
            onClick={handleLogout}
            className="bg-red-50 hover:bg-red-100 text-red-600 font-medium px-4 py-2 rounded-lg border border-red-200 shadow-sm hover:shadow-md transition-all duration-200 hover:border-red-300"
          >
            Logout
          </button>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-300 to-gray-400 shadow-sm"></div>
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
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex gap-6 sm:gap-8 text-sm overflow-x-auto">
        {tabs.map((tab, i) => (
          <div
            key={i}
            className={`py-4 border-b-2 cursor-pointer whitespace-nowrap font-medium transition-colors duration-200 ${
              i === 0
                ? "border-blue-500 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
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
      <div className="bg-white/90 backdrop-blur-sm border border-gray-200/60 rounded-xl shadow-sm p-5">
        <div className="animate-pulse">
          <div className="h-3 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded mb-3"></div>
          <div className="h-7 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/90 backdrop-blur-sm border border-gray-200/60 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 hover:border-blue-200/80 p-5 hover:scale-[1.02] transform">
      <div className="flex justify-between items-start text-xs font-medium mb-3">
        <span className="text-gray-600">{label}</span>
        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
          positive 
            ? "bg-green-100 text-green-700" 
            : "bg-red-100 text-red-700"
        }`}>
          {change}
        </span>
      </div>
      <div className="text-2xl sm:text-3xl font-bold text-gray-900">{value}</div>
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
      <div className="bg-white/90 backdrop-blur-sm border border-gray-200/60 rounded-xl shadow-sm p-6 col-span-1 sm:col-span-2">
        <div className="animate-pulse">
          <div className="h-5 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded mb-6"></div>
          <div className="h-40 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded mb-6"></div>
          <div className="space-y-3">
            <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded"></div>
            <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded"></div>
            <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/90 backdrop-blur-sm border border-gray-200/60 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 p-6 col-span-1 sm:col-span-2">
      <div className="text-lg font-semibold text-gray-800 mb-4">Development Activity</div>

      <div className="h-40 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <Line
              type="monotone"
              dataKey="value"
              stroke="#3b82f6"
              strokeWidth={3}
              dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: '#3b82f6', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="text-xs font-semibold text-gray-500 grid grid-cols-3 pb-3 border-b border-gray-200">
        <span>USER</span>
        <span>COMMIT</span>
        <span>DATE</span>
      </div>

      <div className="divide-y divide-gray-100 text-sm">
        {[
          ["Ronald Bradley", "Initial commit", "May 6, 2018"],
          ["Russell Gibson", "Main structure", "April 22, 2018"],
          ["Beverly Armstrong", "Left sidebar adjustments", "April 15, 2018"],
        ].map((row, i) => (
          <div key={i} className="grid grid-cols-3 py-4 items-center hover:bg-gray-50/50 transition-colors duration-200">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 shadow-sm flex items-center justify-center text-white text-xs font-bold">
                {row[0].charAt(0)}
              </div>
              <span className="truncate font-medium text-gray-700">{row[0]}</span>
            </div>
            <span className="truncate text-gray-600">{row[1]}</span>
            <span className="text-xs sm:text-sm text-gray-500">{row[2]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DonutChart() {
  const donutData = [
    { name: 'Completed', value: 65, color: '#10b981' },
    { name: 'Pending', value: 35, color: '#f59e0b' }
  ];
  
  return (
    <div className="bg-white/90 backdrop-blur-sm border border-gray-200/60 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 p-6">
      <div className="text-lg font-semibold text-gray-800 mb-4">Task Status</div>
      <div className="h-40 flex items-center justify-center mb-4">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={donutData}
              innerRadius={50}
              outerRadius={70}
              dataKey="value"
            >
              {donutData.map((entry, index) => (
                <Cell key={index} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex justify-center gap-4 text-sm">
        {donutData.map((item, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
            <span className="font-medium text-gray-700">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PieChartCard() {
  const pieData = [47.4, 33.1, 10.5, 9.0];
  const colors = ["#1e3a8a", "#3b82f6", "#93c5fd", "#bfdbfe"];
  const labels = ["Desktop", "Mobile", "Tablet", "Other"];

  return (
    <div className="bg-white/90 backdrop-blur-sm border border-gray-200/60 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 p-6">
      <div className="text-lg font-semibold text-gray-800 mb-4">Traffic Sources</div>
      <div className="h-40 mb-4">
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
      <div className="grid grid-cols-2 gap-2 text-sm">
        {labels.map((label, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: colors[i] }}></div>
            <span className="font-medium text-gray-700">{label} {pieData[i]}%</span>
          </div>
        ))}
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/40">
      <Navbar />
      <Tabs />

      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
            <p className="text-gray-600">Welcome back! Here's what's happening with your projects.</p>
          </div>
          {loading && (
            <div className="text-sm text-blue-600 flex items-center gap-2 bg-blue-50 px-3 py-2 rounded-lg border border-blue-200">
              <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              Updating...
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 mb-8">
          {statsData.map((s, i) => (
            <StatCard key={i} {...s} loading={loading} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <ActivityChart />
          <DonutChart />
          <PieChartCard />
        </div>
      </div>
    </div>
  );
}
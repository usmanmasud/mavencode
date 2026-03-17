// Common types used across the application
export interface User {
  id: string;
  email: string;
  name: string;
}

export interface DashboardStats {
  newTickets: number;
  closedToday: number;
  newReplies: number;
  followers: string;
  dailyEarnings: string;
  products: number;
}

export interface ActivityData {
  date: string;
  value: number;
}

export interface ChartDataPoint {
  value: number;
  index: number;
}

export interface CommitData {
  user: string;
  commit: string;
  date: string;
  avatar?: string;
}

export interface StatCardData {
  label: string;
  value: string | number;
  change: string;
  positive: boolean;
}

export interface PieChartData {
  name: string;
  value: number;
  color: string;
}
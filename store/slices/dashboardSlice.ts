import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface DashboardStats {
  newTickets: number;
  closedToday: number;
  newReplies: number;
  followers: string;
  dailyEarnings: string;
  products: number;
}

interface ActivityData {
  date: string;
  value: number;
}

interface DashboardState {
  stats: DashboardStats;
  activityData: ActivityData[];
  loading: boolean;
  error: string | null;
}

const initialState: DashboardState = {
  stats: {
    newTickets: 0,
    closedToday: 0,
    newReplies: 0,
    followers: '0',
    dailyEarnings: '$0',
    products: 0,
  },
  activityData: [],
  loading: false,
  error: null,
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    fetchDashboardDataRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchDashboardDataSuccess: (state, action: PayloadAction<{ stats: DashboardStats; activityData: ActivityData[] }>) => {
      state.loading = false;
      state.stats = action.payload.stats;
      state.activityData = action.payload.activityData;
      state.error = null;
    },
    fetchDashboardDataFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { fetchDashboardDataRequest, fetchDashboardDataSuccess, fetchDashboardDataFailure } = dashboardSlice.actions;
export default dashboardSlice.reducer;
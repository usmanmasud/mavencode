import { call, put, takeEvery } from 'redux-saga/effects';
import { fetchDashboardDataRequest, fetchDashboardDataSuccess, fetchDashboardDataFailure } from '../slices/dashboardSlice';

function* fetchDashboardDataSaga() {
  try {
    // Simulate API call
    yield new Promise(resolve => setTimeout(resolve, 800));
    
    // Mock data - in real app, fetch from API
    const stats = {
      newTickets: Math.floor(Math.random() * 50) + 20,
      closedToday: Math.floor(Math.random() * 30) + 10,
      newReplies: Math.floor(Math.random() * 15) + 5,
      followers: `${(Math.random() * 50 + 20).toFixed(1)}k`,
      dailyEarnings: `$${Math.floor(Math.random() * 200) + 50}`,
      products: Math.floor(Math.random() * 1000) + 500,
    };
    
    const activityData = Array.from({ length: 30 }, (_, i) => ({
      date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      value: Math.floor(Math.random() * 100) + 20,
    }));
    
    yield put(fetchDashboardDataSuccess({ stats, activityData }));
  } catch (error) {
    yield put(fetchDashboardDataFailure('Failed to fetch dashboard data'));
  }
}

export function* dashboardSaga() {
  yield takeEvery(fetchDashboardDataRequest.type, fetchDashboardDataSaga);
}
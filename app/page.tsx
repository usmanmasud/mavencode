"use client";

import { useSelector } from 'react-redux';
import { RootState } from '../store';
import LoginPage from '../components/LoginPage';
import DashboardPage from '../components/DashboardPage';

export default function Page() {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  return isAuthenticated ? <DashboardPage /> : <LoginPage />;
}

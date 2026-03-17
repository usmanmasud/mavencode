# Responsive Dashboard with Redux & Sagas

A fully responsive dashboard built with Next.js, React, Redux Toolkit, and Redux Saga.

## Features

- **Authentication System**: Login/logout functionality with Redux state management
- **Dynamic Dashboard**: Real-time data updates using Redux Saga
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Interactive Charts**: Using Recharts for data visualization
- **State Management**: Redux Toolkit with Redux Saga for side effects

## Demo Credentials

- **Email**: admin@example.com
- **Password**: password

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Architecture

### Redux Store Structure
- **Auth Slice**: Manages user authentication state
- **Dashboard Slice**: Handles dashboard data and loading states
- **Sagas**: Handle async operations (login, data fetching)

### Components
- **LoginPage**: Authentication form with validation
- **DashboardPage**: Main dashboard with charts and stats
- **ReduxProvider**: Wraps the app with Redux store

### Features
- Auto-refresh dashboard data every 30 seconds
- Loading states and error handling
- Responsive grid layouts
- Interactive charts with tooltips
- Mock API calls with realistic delays

## Tech Stack

- Next.js 16
- React 19
- Redux Toolkit
- Redux Saga
- Tailwind CSS
- Recharts
- TypeScript
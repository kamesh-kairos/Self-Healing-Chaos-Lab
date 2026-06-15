import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { ChaosProvider } from './context/ChaosContext';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import Orders from './pages/Orders';
import Reports from './pages/Reports';
import Settings from './pages/Settings';

export default function App() {
  return (
    <ChaosProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/users" element={<Users />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </HashRouter>
    </ChaosProvider>
  );
}

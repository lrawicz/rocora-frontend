import React, { JSX } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './components/Layout';
import BuildingsPage from './pages/Tables/BuildingsPage';
import LocationsPage from './pages/Tables/LocationsPage';
import ContractsPage from './pages/Tables/ContractsPage';
import PaymentsPage from './pages/Tables/PaymentsPage';
import RepairsPage from './pages/Tables/RepairPage';
import LoginPage from './pages/Login/LoginPage';
import { isAuthenticated } from './services/authService';

interface ProtectedRouteProps {
  children: JSX.Element;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/"
          element={
            isAuthenticated() ? (
              <Navigate to="/buildings" replace />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/*"
          element={
            <AppLayout>
              <Routes>
                <Route path="/buildings" element={<ProtectedRoute><BuildingsPage /></ProtectedRoute>} />
                <Route path="/locations" element={<ProtectedRoute><LocationsPage /></ProtectedRoute>} />
                <Route path="/contracts" element={<ProtectedRoute><ContractsPage /></ProtectedRoute>} />
                <Route path="/payments" element={<ProtectedRoute><PaymentsPage /></ProtectedRoute>} />
                <Route path="/repairs" element={<ProtectedRoute><RepairsPage /></ProtectedRoute>} />
              </Routes>
            </AppLayout>
          }
        />
      </Routes>
    </Router>
  );
};

export default App;

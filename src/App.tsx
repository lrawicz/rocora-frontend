import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AppLayout from './components/Layout';
import BuildingsPage from './pages/BuildingsPage';
import LocationsPage from './pages/LocationsPage';
import ContractsPage from './pages/ContractsPage';
import PaymentsPage from './pages/PaymentsPage';

const App: React.FC = () => {
  return (
    <Router>
      <AppLayout>
        <Routes>
          <Route path="/buildings" element={<BuildingsPage />} />
          <Route path="/locations" element={<LocationsPage />} />
          <Route path="/contracts" element={<ContractsPage />} />
          <Route path="/payments" element={<PaymentsPage />} />
        </Routes>
      </AppLayout>
    </Router>
  );
};

export default App;

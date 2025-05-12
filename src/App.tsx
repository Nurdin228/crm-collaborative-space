
import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { NotificationProvider } from './context/NotificationContext';

import Index from './pages/Index';
import Documents from './pages/Documents';
import Chats from './pages/Chats';
import Reports from './pages/Reports';
import KPI from './pages/KPI';
import Zoom from './pages/Zoom';
import Profile from './pages/Profile';
import Logout from './pages/Logout';
import NotFound from './pages/NotFound';

import './styles/kanban.css';
import './App.css';

function App() {
  return (
    <NotificationProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/documents" element={<Documents />} />
          <Route path="/chats" element={<Chats />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/kpi" element={<KPI />} />
          <Route path="/zoom" element={<Zoom />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </NotificationProvider>
  );
}

export default App;

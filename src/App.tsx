import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Home, NextCloudDetail, ProxmoxDetail, NotFound, NoteDetail } from './pages';
import './styles/globals.css';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/nextcloud" element={<NextCloudDetail />} />
        <Route path="/proxmox" element={<ProxmoxDetail />} />
        <Route path="/note" element={<NoteDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
};

export default App;

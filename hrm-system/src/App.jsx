import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Sidebar, ToastProvider } from './components';
import { Doctors, Patients, Rooms, Appointments, Chat } from './pages';
import './App.css';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="app-layout">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/doctors" replace />} />
            <Route path="/doctors" element={<Doctors onMenuClick={() => setSidebarOpen(true)} />} />
            <Route path="/patients" element={<Patients onMenuClick={() => setSidebarOpen(true)} />} />
            <Route path="/rooms" element={<Rooms onMenuClick={() => setSidebarOpen(true)} />} />
            <Route path="/appointments" element={<Appointments onMenuClick={() => setSidebarOpen(true)} />} />
            <Route path="/chat" element={<Chat onMenuClick={() => setSidebarOpen(true)} />} />
          </Routes>
        </main>
        <ToastProvider />
      </div>
    </BrowserRouter>
  );
}

export default App;
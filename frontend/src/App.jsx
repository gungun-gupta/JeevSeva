import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Adoptions from './pages/Adoptions';
import Directory from './pages/Directory';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ReportEmergency from './pages/ReportEmergency';
import Rescues from './pages/Rescues';
import GauSeva from './pages/GauSeva';
import { AuthProvider } from './context/AuthContext';
import { SocketProvider, useSocket } from './context/SocketContext';
import ChatWidget from './components/ChatWidget';
import React, { useEffect, useState } from 'react';

const EmergencyNotification = () => {
  const socket = useSocket();
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    if (!socket) return;
    
    socket.on('newEmergency', (report) => {
      setNotification(report);
      setTimeout(() => setNotification(null), 5000); // Hide after 5s
    });

    return () => socket.off('newEmergency');
  }, [socket]);

  if (!notification) return null;

  return (
    <div className="fixed top-20 right-6 z-50 bg-red-500 text-white p-4 rounded-lg shadow-lg animate-bounce max-w-sm">
      <h4 className="font-bold flex items-center"><span className="mr-2">🚨</span> New Rescue Emergency!</h4>
      <p className="text-sm mt-1">A {notification.petType || 'pet'} was reported near you.</p>
    </div>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <SocketProvider>
          <div className="flex flex-col min-h-screen bg-background">
            <Navbar />
            <EmergencyNotification />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/adoptions" element={<Adoptions />} />
                <Route path="/directory" element={<Directory />} />
                <Route path="/rescues" element={<Rescues />} />
                <Route path="/gauseva" element={<GauSeva />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/report" element={<ReportEmergency />} />
                {/* Other routes will go here */}
              </Routes>
            </main>
            <ChatWidget />
            <Footer />
          </div>
        </SocketProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;

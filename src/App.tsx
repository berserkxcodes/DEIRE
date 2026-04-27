import React, { useState } from 'react';
import Header from './components/Header';
import HomePage from './components/HomePage';
import DeepfakeDetection from './components/DeepfakeDetection';
import FaceScanDetection from './components/FaceScanDetection';
import ReportContent from './components/ReportContent';
import SupportChat from './components/SupportChat';
import AdminDashboard from './components/AdminDashboard';
import Footer from './components/Footer';
import Login from './components/Login';

interface User {
  email: string;
  role: 'admin' | 'user';
}

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [user, setUser] = useState<User | null>(null);

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={setCurrentPage} />;
      case 'deepfake':
        return <DeepfakeDetection />;
      case 'face-scan':
        return <FaceScanDetection />;
      case 'report':
        return <ReportContent />;
      case 'chat':
        return <SupportChat />;
      case 'admin':
        return user.role === 'admin' ? <AdminDashboard /> : <HomePage onNavigate={setCurrentPage} />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-black">
      <Header 
        currentPage={currentPage} 
        onNavigate={setCurrentPage} 
        userRole={user.role} 
        onLogout={() => {
          setUser(null);
          setCurrentPage('home');
        }} 
      />
      {renderPage()}
      <Footer />
    </div>
  );
}

export default App;
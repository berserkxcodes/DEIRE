import React, { useState } from 'react';
import { Shield, Menu, X, Home, Camera, AlertTriangle, MessageCircle, Settings, LogOut } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  userRole: 'admin' | 'user';
  onLogout: () => void;
}

export default function Header({ currentPage, onNavigate, userRole, onLogout }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    { name: 'Home', icon: Home, id: 'home' },
    { name: 'Deepfake Detection', icon: Shield, id: 'deepfake' },
    { name: 'Face Scan', icon: Camera, id: 'face-scan' },
    { name: 'Report Content', icon: AlertTriangle, id: 'report' },
    { name: 'Support Chat', icon: MessageCircle, id: 'chat' },
    { name: 'Admin', icon: Settings, id: 'admin' },
  ];

  const filteredNavigation = navigation.filter(
    (item) => item.id !== 'admin' || userRole === 'admin'
  );

  return (
    <header className="relative z-50 bg-black border-b border-blue-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-2 rounded-lg shadow-lg">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-blue-300 bg-clip-text text-transparent">
                DEIRE
              </h1>
              <p className="text-xs text-blue-400/70">Cyber Safety Portal</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1 items-center">
            {filteredNavigation.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 flex items-center space-x-2 ${
                    currentPage === item.id
                      ? 'bg-blue-900/50 text-blue-300 shadow-lg'
                      : 'text-blue-200/70 hover:text-blue-300 hover:bg-blue-900/30'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.name}</span>
                </button>
              );
            })}
            <div className="pl-4 ml-2 border-l border-blue-900/50 flex items-center">
              <button
                onClick={onLogout}
                className="px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 flex items-center space-x-2 text-red-400 hover:text-red-300 hover:bg-red-900/20"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </div>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-blue-200/70 hover:text-blue-300 hover:bg-blue-900/30"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-2 border-t border-blue-900/30">
            {filteredNavigation.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setIsMenuOpen(false);
                  }}
                  className={`w-full px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 flex items-center space-x-3 ${
                    currentPage === item.id
                      ? 'bg-blue-900/50 text-blue-300'
                      : 'text-blue-200/70 hover:text-blue-300 hover:bg-blue-900/30'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.name}</span>
                </button>
              );
            })}
            <button
              onClick={() => {
                onLogout();
                setIsMenuOpen(false);
              }}
              className="w-full px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 flex items-center space-x-3 text-red-400 hover:text-red-300 hover:bg-red-900/20 mt-2 border-t border-blue-900/30 pt-2"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
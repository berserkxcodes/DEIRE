import React from 'react';
import { Shield } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-blue-900/30 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-3 mb-4 md:mb-0">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-2 rounded-lg shadow-lg">
              <Shield className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold bg-gradient-to-r from-blue-400 to-blue-300 bg-clip-text text-transparent">
                DEIRE
              </h3>
              <p className="text-xs text-blue-400/70">Cyber Safety Portal</p>
            </div>
          </div>
          
          <div className="text-center md:text-right">
            <p className="text-blue-200/70 text-sm">
              © 2025 berserkxcodes. All rights reserved.
            </p>
            <p className="text-blue-400/50 text-xs mt-1">
              Protecting digital identities with advanced security
            </p>
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-blue-900/30">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <h4 className="text-blue-300 font-medium mb-2">Security</h4>
              <p className="text-blue-200/60 text-sm">End-to-end encryption</p>
            </div>
            <div>
              <h4 className="text-blue-300 font-medium mb-2">Privacy</h4>
              <p className="text-blue-200/60 text-sm">Zero data retention</p>
            </div>
            <div>
              <h4 className="text-blue-300 font-medium mb-2">Support</h4>
              <p className="text-blue-200/60 text-sm">24/7 assistance</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
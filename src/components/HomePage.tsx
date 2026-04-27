import React from 'react';
import { Shield, Camera, AlertTriangle, MessageCircle, Lock, Eye, Users, CheckCircle } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const features = [
    {
      icon: Shield,
      title: 'Deepfake Detection',
      description: 'Advanced AI-powered analysis to detect and help remove deepfake content',
      color: 'from-blue-500 to-blue-600',
      action: () => onNavigate('deepfake')
    },
    {
      icon: Camera,
      title: 'Face Scan Detection',
      description: 'Secure facial recognition to find unauthorized use of your images',
      color: 'from-blue-600 to-blue-700',
      action: () => onNavigate('face-scan')
    },
    {
      icon: AlertTriangle,
      title: 'Anonymous Reporting',
      description: 'Report harmful content while maintaining complete anonymity',
      color: 'from-blue-400 to-blue-500',
      action: () => onNavigate('report')
    },
    {
      icon: MessageCircle,
      title: 'Support Chat',
      description: 'Connect with empathetic listeners for mental health support',
      color: 'from-blue-700 to-blue-800',
      action: () => onNavigate('chat')
    }
  ];

  const securityFeatures = [
    { icon: Lock, title: 'End-to-End Encryption', description: 'All data is encrypted and secure' },
    { icon: Eye, title: 'Complete Anonymity', description: 'Your identity remains protected' },
    { icon: Users, title: 'Expert Support', description: '24/7 professional assistance' },
    { icon: CheckCircle, title: 'GDPR Compliant', description: 'Full privacy law compliance' }
  ];

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-black to-blue-800/10"></div>
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full mb-6 shadow-2xl">
              <Shield className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Protect Your Digital
              <span className="bg-gradient-to-r from-blue-400 to-blue-300 bg-clip-text text-transparent block">
                Identity
              </span>
            </h1>
            <p className="text-xl text-blue-200/80 mb-8 max-w-2xl mx-auto">
              Advanced cyber safety tools to protect against deepfakes, unauthorized image use, 
              and online harassment. Your privacy and security are our top priority.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button
              onClick={() => onNavigate('deepfake')}
              className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              Start Protection Now
            </button>
            <button
              onClick={() => onNavigate('chat')}
              className="border border-blue-500/50 hover:border-blue-400 text-blue-300 hover:text-white px-8 py-4 rounded-lg font-semibold transition-all duration-200 hover:bg-blue-900/30"
            >
              Get Support
            </button>
          </div>

          {/* Security Badges */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-blue-300/70">
            <div className="flex items-center space-x-2">
              <Lock className="h-4 w-4 text-blue-400" />
              <span>256-bit Encryption</span>
            </div>
            <div className="flex items-center space-x-2">
              <Eye className="h-4 w-4 text-blue-400" />
              <span>Zero Data Retention</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-blue-400" />
              <span>GDPR Compliant</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Comprehensive Protection Suite
            </h2>
            <p className="text-xl text-blue-200/80 max-w-2xl mx-auto">
              Everything you need to stay safe online, powered by cutting-edge AI and security technology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  onClick={feature.action}
                  className="bg-gradient-to-br from-blue-900/30 to-blue-800/20 rounded-xl p-8 border border-blue-800/30 hover:border-blue-600/50 transition-all duration-300 cursor-pointer transform hover:scale-105 backdrop-blur-sm"
                >
                  <div className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-lg flex items-center justify-center mb-6 shadow-lg`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                  <p className="text-blue-200/70 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>

          {/* Security Features */}
          <div className="bg-gradient-to-br from-blue-900/30 to-blue-800/20 rounded-xl p-8 border border-blue-800/30 backdrop-blur-sm">
            <h3 className="text-2xl font-bold text-white mb-8 text-center">Security & Privacy First</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {securityFeatures.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <h4 className="font-semibold text-white mb-2">{feature.title}</h4>
                    <p className="text-sm text-blue-200/60">{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-900/20 to-blue-800/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Secure Your Digital Life?
          </h2>
          <p className="text-xl text-blue-200/80 mb-8">
            Join thousands of users who trust DEIRE to protect their online presence
          </p>
          <button
            onClick={() => onNavigate('deepfake')}
            className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            Get Started Today
          </button>
        </div>
      </section>
    </div>
  );
}
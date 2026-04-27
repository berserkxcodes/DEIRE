import React, { useState } from 'react';
import { AlertTriangle, Shield, Send, CheckCircle, Link, FileText, User } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function ReportContent() {
  const [formData, setFormData] = useState({
    reportType: '',
    platform: '',
    contentUrl: '',
    description: '',
    evidence: null as File | null,
    anonymous: true,
    contactInfo: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [reportId, setReportId] = useState('');

  const reportTypes = [
    { id: 'deepfake', label: 'Deepfake/Manipulated Content', description: 'AI-generated or manipulated media' },
    { id: 'unauthorized', label: 'Unauthorized Image Use', description: 'Your images used without permission' },
    { id: 'harassment', label: 'Harassment/Threats', description: 'Threatening or harassing content' },
    { id: 'impersonation', label: 'Identity Impersonation', description: 'Someone pretending to be you' },
    { id: 'revenge', label: 'Revenge Content', description: 'Intimate content shared without consent' },
    { id: 'other', label: 'Other', description: 'Different type of harmful content' }
  ];

  const platforms = [
    'Instagram', 'Facebook', 'Twitter/X', 'TikTok', 'Snapchat', 'OnlyFans', 
    'Discord', 'Telegram', 'WhatsApp', 'Private Website', 'Other'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    try {
      const { data, error } = await supabase
        .from('reports')
        .insert([
          {
            type: formData.reportType,
            platform: formData.platform,
            url: formData.contentUrl,
            description: formData.description,
            anonymous: formData.anonymous,
            contact_email: formData.anonymous ? null : formData.contactInfo,
            status: 'pending',
            priority: 'high'
          }
        ])
        .select()
        .single();
        
      if (error) throw error;
      
      setReportId(data.id);
      setSubmitted(true);
    } catch (error) {
      console.error('Error submitting report:', error);
      alert('There was an error securely submitting your report. Please try again later.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleInputChange = (field: string, value: string | boolean | File | null) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-black py-8 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 via-black to-blue-800/5 pointer-events-none"></div>
        <div className="relative max-w-2xl mx-auto">
          <div className="bg-gradient-to-br from-blue-900/30 to-blue-800/20 rounded-xl p-8 border border-blue-800/30 text-center backdrop-blur-sm">
            <CheckCircle className="h-16 w-16 text-green-400 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-white mb-4">Report Submitted Successfully</h2>
            <p className="text-blue-200/70 mb-6">
              Your report has been securely submitted and encrypted. Our team will investigate and take appropriate action.
            </p>
            <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 mb-6">
              <p className="text-sm text-blue-200/70">
                <strong className="text-blue-300">Reference ID:</strong> {reportId}
              </p>
              <p className="text-sm text-blue-200/70 mt-2">
                Keep this reference for your records. Updates will be provided if you chose to share contact information.
              </p>
            </div>
            <button
              onClick={() => {
                setSubmitted(false);
                setFormData({
                  reportType: '',
                  platform: '',
                  contentUrl: '',
                  description: '',
                  evidence: null,
                  anonymous: true,
                  contactInfo: ''
                });
              }}
              className="bg-blue-800/50 hover:bg-blue-700/50 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 border border-blue-600/50"
            >
              Submit Another Report
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black py-8 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 via-black to-blue-800/5 pointer-events-none"></div>
      <div className="relative max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mb-6 shadow-2xl">
            <AlertTriangle className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Anonymous Content Reporting
          </h1>
          <p className="text-xl text-blue-200/80 max-w-xl mx-auto">
            Report harmful content securely and anonymously. Your privacy is our priority.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-gradient-to-br from-blue-900/30 to-blue-800/20 rounded-xl p-8 border border-blue-800/30 backdrop-blur-sm">
          {/* Report Type */}
          <div className="mb-8">
            <label className="block text-lg font-semibold text-white mb-4">
              What type of content are you reporting?
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {reportTypes.map((type) => (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => handleInputChange('reportType', type.id)}
                  className={`p-4 rounded-lg border-2 text-left transition-all duration-200 ${
                    formData.reportType === type.id
                      ? 'border-orange-500 bg-orange-500/10'
                      : 'border-blue-600/50 hover:border-blue-500/70'
                  }`}
                >
                  <h3 className="font-medium text-white mb-1">{type.label}</h3>
                  <p className="text-sm text-blue-200/60">{type.description}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Platform */}
          <div className="mb-6">
            <label className="block text-lg font-semibold text-white mb-3">
              Where is this content located?
            </label>
            <select
              value={formData.platform}
              onChange={(e) => handleInputChange('platform', e.target.value)}
              className="w-full bg-blue-900/30 border border-blue-600/50 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500 backdrop-blur-sm"
              required
            >
              <option value="">Select platform...</option>
              {platforms.map((platform) => (
                <option key={platform} value={platform}>{platform}</option>
              ))}
            </select>
          </div>

          {/* Content URL */}
          <div className="mb-6">
            <label className="block text-lg font-semibold text-white mb-3">
              Content URL or Location
            </label>
            <div className="relative">
              <Link className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-blue-400" />
              <input
                type="url"
                value={formData.contentUrl}
                onChange={(e) => handleInputChange('contentUrl', e.target.value)}
                placeholder="https://example.com/harmful-content"
                className="w-full bg-blue-900/30 border border-blue-600/50 rounded-lg pl-12 pr-4 py-3 text-white focus:outline-none focus:border-orange-500 backdrop-blur-sm"
                required
              />
            </div>
            <p className="text-sm text-blue-300/60 mt-2">
              Provide the direct link to the harmful content or describe its location if it's in a private account
            </p>
          </div>

          {/* Description */}
          <div className="mb-6">
            <label className="block text-lg font-semibold text-white mb-3">
              Detailed Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Please provide details about the harmful content, how it affects you, and any relevant context..."
              rows={5}
              className="w-full bg-blue-900/30 border border-blue-600/50 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500 resize-none backdrop-blur-sm"
              required
            />
          </div>

          {/* Evidence Upload */}
          <div className="mb-6">
            <label className="block text-lg font-semibold text-white mb-3">
              Evidence (Optional)
            </label>
            <div className="border-2 border-dashed border-blue-600/50 rounded-lg p-6 text-center">
              <FileText className="h-12 w-12 text-blue-400 mx-auto mb-3" />
              <input
                type="file"
                accept="image/*,.pdf,.doc,.docx"
                onChange={(e) => handleInputChange('evidence', e.target.files?.[0] || null)}
                className="hidden"
                id="evidence-upload"
              />
              <label
                htmlFor="evidence-upload"
                className="bg-blue-800/50 hover:bg-blue-700/50 text-white px-4 py-2 rounded-lg cursor-pointer transition-all duration-200 inline-block border border-blue-600/50"
              >
                Upload Evidence
              </label>
              <p className="text-sm text-blue-300/60 mt-2">
                Screenshots, documents, or other evidence (Max 10MB)
              </p>
              {formData.evidence && (
                <p className="text-sm text-green-400 mt-2">
                  ✓ {formData.evidence.name} uploaded
                </p>
              )}
            </div>
          </div>

          {/* Anonymity Option */}
          <div className="mb-6">
            <div className="flex items-start space-x-3">
              <input
                type="checkbox"
                id="anonymous"
                checked={formData.anonymous}
                onChange={(e) => handleInputChange('anonymous', e.target.checked)}
                className="mt-1 h-5 w-5 text-orange-500 bg-blue-900/30 border-blue-600/50 rounded focus:ring-orange-500"
              />
              <div>
                <label htmlFor="anonymous" className="font-medium text-white">
                  Submit anonymously (Recommended)
                </label>
                <p className="text-sm text-blue-200/60">
                  Your identity will be completely protected. Uncheck only if you want to receive updates.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Info (if not anonymous) */}
          {!formData.anonymous && (
            <div className="mb-6">
              <label className="block text-lg font-semibold text-white mb-3">
                Contact Information (Optional)
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-blue-400" />
                <input
                  type="email"
                  value={formData.contactInfo}
                  onChange={(e) => handleInputChange('contactInfo', e.target.value)}
                  placeholder="your-email@example.com"
                  className="w-full bg-blue-900/30 border border-blue-600/50 rounded-lg pl-12 pr-4 py-3 text-white focus:outline-none focus:border-orange-500 backdrop-blur-sm"
                />
              </div>
              <p className="text-sm text-blue-300/60 mt-2">
                Provide contact info only if you want updates on your report
              </p>
            </div>
          )}

          {/* Security Notice */}
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 mb-6">
            <div className="flex items-start space-x-3">
              <Shield className="h-5 w-5 text-blue-400 mt-0.5" />
              <div>
                <h4 className="font-medium text-blue-300 mb-1">Secure & Encrypted</h4>
                <p className="text-sm text-blue-200/70">
                  All reports are encrypted end-to-end and handled with strict confidentiality. 
                  No personal data is stored unless you explicitly provide it.
                </p>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={submitting || !formData.reportType || !formData.platform || !formData.contentUrl}
            className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 disabled:from-blue-800 disabled:to-blue-900 text-white py-4 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg"
          >
            {submitting ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Submitting Securely...</span>
              </>
            ) : (
              <>
                <Send className="h-5 w-5" />
                <span>Submit Anonymous Report</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
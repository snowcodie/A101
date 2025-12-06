'use client';

import { useState } from 'react';
import { generateCertificate, Certificate, formatCertificatePEM } from '@/lib/ssl/utils';
import SSLVisualizer from '@/components/ssl/SSLVisualizer';
import SSLFlowDiagram from '@/components/ssl/SSLFlowDiagram';
import { Globe, Shield, BookOpen, ArrowRight, Copy, CheckCircle, HelpCircle } from 'lucide-react';

export default function SSLPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [domain, setDomain] = useState('example.com');
  const [organization, setOrganization] = useState('My Company');
  const [country, setCountry] = useState('US');
  const [validityDays, setValidityDays] = useState(365);
  const [certificate, setCertificate] = useState<Certificate | null>(null);
  const [copied, setCopied] = useState(false);

  // Tooltip state
  const [showTooltip, setShowTooltip] = useState<string | null>(null);

  const handleGenerateCertificate = () => {
    const cert = generateCertificate(domain, organization, country, validityDays);
    setCertificate(cert);
    setCurrentStep(2);
  };

  const handleCopyCertificate = async () => {
    if (certificate) {
      const pem = formatCertificatePEM(certificate);
      await navigator.clipboard.writeText(pem);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const tooltips: { [key: string]: string } = {
    domain: 'The website address this certificate will protect (e.g., google.com)',
    organization: 'Your company or organization name',
    country: 'Two-letter country code (e.g., US, UK, IN)',
    validity: 'How many days until the certificate expires',
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gradient-to-br dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 text-gray-900 dark:text-white p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-3 bg-green-500/20 rounded-lg">
              <Shield className="w-10 h-10 text-green-400" />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                SSL Certificate Visualizer
              </h1>
              <p className="text-gray-400">Learn how HTTPS keeps your data safe! 🔒</p>
            </div>
          </div>
        </div>

        {/* Progress Indicators */}
        <div className="flex items-center justify-center gap-4 mb-8">
          {[
            { num: 1, label: 'Certificate Info', icon: Globe },
            { num: 2, label: 'See Certificate', icon: Shield },
            { num: 3, label: 'How It Works', icon: BookOpen },
          ].map(({ num, label, icon: Icon }) => (
            <button
              key={num}
              onClick={() => {
                if (num === 2 && !certificate) {
                  alert('Please generate a certificate first!');
                  return;
                }
                setCurrentStep(num);
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all ${
                currentStep === num
                  ? 'bg-green-500/20 border-green-500 text-green-400 dark:text-green-400'
                  : 'bg-gray-100 dark:bg-gray-800/50 border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-400 hover:border-gray-400 dark:hover:border-gray-600'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{num}. {label}</span>
            </button>
          ))}
        </div>

        {/* Step 1: Certificate Information */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gradient-to-br dark:from-gray-800/50 dark:to-gray-900/50 border-2 border-gray-200 dark:border-gray-700 rounded-xl p-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Globe className="w-6 h-6 text-green-400" />
                Step 1: Enter Certificate Information
              </h2>

              <div className="space-y-6">
                {/* Domain */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
                    Domain Name
                    <button
                      onMouseEnter={() => setShowTooltip('domain')}
                      onMouseLeave={() => setShowTooltip(null)}
                      className="relative"
                    >
                      <HelpCircle className="w-4 h-4 text-gray-500" />
                      {showTooltip === 'domain' && (
                        <div className="absolute left-0 top-6 w-64 p-3 bg-gray-900 border border-gray-700 rounded-lg shadow-xl z-10 text-xs text-gray-300">
                          {tooltips.domain}
                        </div>
                      )}
                    </button>
                  </label>
                  <input
                    type="text"
                    value={domain}
                    onChange={(e) => setDomain(e.target.value)}
                    placeholder="example.com"
                    className="w-full p-3 bg-gray-50 dark:bg-gray-900/50 border-2 border-gray-300 dark:border-gray-700 rounded-lg focus:border-green-500 focus:outline-none transition-colors"
                  />
                </div>

                {/* Organization */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
                    Organization
                    <button
                      onMouseEnter={() => setShowTooltip('organization')}
                      onMouseLeave={() => setShowTooltip(null)}
                      className="relative"
                    >
                      <HelpCircle className="w-4 h-4 text-gray-500" />
                      {showTooltip === 'organization' && (
                        <div className="absolute left-0 top-6 w-64 p-3 bg-gray-900 border border-gray-700 rounded-lg shadow-xl z-10 text-xs text-gray-300">
                          {tooltips.organization}
                        </div>
                      )}
                    </button>
                  </label>
                  <input
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="My Company"
                    className="w-full p-3 bg-gray-50 dark:bg-gray-900/50 border-2 border-gray-300 dark:border-gray-700 rounded-lg focus:border-green-500 focus:outline-none transition-colors"
                  />
                </div>

                {/* Country and Validity */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
                      Country Code
                      <button
                        onMouseEnter={() => setShowTooltip('country')}
                        onMouseLeave={() => setShowTooltip(null)}
                        className="relative"
                      >
                        <HelpCircle className="w-4 h-4 text-gray-500" />
                        {showTooltip === 'country' && (
                          <div className="absolute left-0 top-6 w-64 p-3 bg-gray-900 border border-gray-700 rounded-lg shadow-xl z-10 text-xs text-gray-300">
                            {tooltips.country}
                          </div>
                        )}
                      </button>
                    </label>
                    <input
                      type="text"
                      value={country}
                      onChange={(e) => setCountry(e.target.value.toUpperCase().slice(0, 2))}
                      placeholder="US"
                      maxLength={2}
                      className="w-full p-3 bg-gray-50 dark:bg-gray-900/50 border-2 border-gray-300 dark:border-gray-700 rounded-lg focus:border-green-500 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
                      Validity (Days)
                      <button
                        onMouseEnter={() => setShowTooltip('validity')}
                        onMouseLeave={() => setShowTooltip(null)}
                        className="relative"
                      >
                        <HelpCircle className="w-4 h-4 text-gray-500" />
                        {showTooltip === 'validity' && (
                          <div className="absolute left-0 top-6 w-64 p-3 bg-gray-900 border border-gray-700 rounded-lg shadow-xl z-10 text-xs text-gray-300">
                            {tooltips.validity}
                          </div>
                        )}
                      </button>
                    </label>
                    <input
                      type="number"
                      value={validityDays}
                      onChange={(e) => setValidityDays(parseInt(e.target.value) || 365)}
                      placeholder="365"
                      min={1}
                      max={825}
                      className="w-full p-3 bg-gray-50 dark:bg-gray-900/50 border-2 border-gray-300 dark:border-gray-700 rounded-lg focus:border-green-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Info Box */}
                <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                  <p className="text-sm text-gray-300">
                    💡 <strong className="text-blue-400">Quick Tip:</strong> SSL certificates are like ID cards for websites.
                    They prove the website is who it claims to be and enable encrypted communication!
                  </p>
                </div>

                {/* Generate Button */}
                <button
                  onClick={handleGenerateCertificate}
                  className="w-full py-4 bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 rounded-lg font-bold text-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2"
                >
                  Generate Certificate
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: See Certificate */}
        {currentStep === 2 && certificate && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gradient-to-br dark:from-gray-800/50 dark:to-gray-900/50 border-2 border-gray-200 dark:border-gray-700 rounded-xl p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <Shield className="w-6 h-6 text-green-400" />
                  Step 2: Your SSL Certificate
                </h2>

                <button
                  onClick={handleCopyCertificate}
                  className="flex items-center gap-2 px-4 py-2 bg-green-500/20 hover:bg-green-500/30 border border-green-500/30 rounded-lg transition-colors"
                >
                  {copied ? (
                    <>
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      <span className="text-sm font-medium text-green-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-green-400" />
                      <span className="text-sm font-medium text-green-400">Copy PEM</span>
                    </>
                  )}
                </button>
              </div>

              <SSLVisualizer certificate={certificate} />

              {/* Navigation Buttons */}
              <div className="flex gap-4 mt-8">
                <button
                  onClick={() => setCurrentStep(1)}
                  className="flex-1 py-3 bg-gray-100 dark:bg-gray-700/50 hover:bg-gray-200 dark:hover:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg font-medium transition-colors"
                >
                  ← Back to Edit
                </button>
                <button
                  onClick={() => setCurrentStep(3)}
                  className="flex-1 py-3 bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 rounded-lg font-medium transition-all flex items-center justify-center gap-2"
                >
                  Learn How It Works
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: How It Works */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gradient-to-br dark:from-gray-800/50 dark:to-gray-900/50 border-2 border-gray-200 dark:border-gray-700 rounded-xl p-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-green-400" />
                Step 3: How SSL/TLS Works
              </h2>

              <SSLFlowDiagram />

              {/* Navigation Buttons */}
              <div className="flex gap-4 mt-8">
                <button
                  onClick={() => setCurrentStep(2)}
                  className="flex-1 py-3 bg-gray-100 dark:bg-gray-700/50 hover:bg-gray-200 dark:hover:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg font-medium transition-colors"
                >
                  ← Back to Certificate
                </button>
                <button
                  onClick={() => setCurrentStep(1)}
                  className="flex-1 py-3 bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 rounded-lg font-medium transition-all"
                >
                  Start Over
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

import React from 'react';
import { Certificate } from '@/lib/ssl/utils';
import { Shield, Calendar, Key, FileText, CheckCircle, AlertTriangle } from 'lucide-react';

interface SSLVisualizerProps {
  certificate: Certificate;
}

export default function SSLVisualizer({ certificate }: SSLVisualizerProps) {
  const validity = React.useMemo(() => {
    const now = new Date();
    const notAfter = new Date(certificate.validity.notAfter);
    const daysRemaining = Math.ceil((notAfter.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return { daysRemaining, isValid: daysRemaining > 0 };
  }, [certificate]);

  return (
    <div className="space-y-6">
      {/* Certificate Header */}
      <div className="bg-gradient-to-r from-green-500/10 to-blue-500/10 border-2 border-green-500/30 rounded-xl p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-500/20 rounded-lg">
              <Shield className="w-8 h-8 text-green-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">SSL Certificate</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Secure Socket Layer Certificate</p>
            </div>
          </div>
          
          {validity.isValid ? (
            <div className="flex items-center gap-2 px-4 py-2 bg-green-500/20 rounded-lg border border-green-500/30">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span className="text-sm font-medium text-green-400">Valid</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 px-4 py-2 bg-red-500/20 rounded-lg border border-red-500/30">
              <AlertTriangle className="w-5 h-5 text-red-400" />
              <span className="text-sm font-medium text-red-400">Expired</span>
            </div>
          )}
        </div>
      </div>

      {/* Subject Information */}
      <div className="bg-gradient-to-br from-blue-500/5 to-purple-500/5 border-2 border-blue-500/30 rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-5 h-5 text-blue-400" />
          <h4 className="text-lg font-bold text-blue-400">Subject (Certificate Owner)</h4>
        </div>
        
        <div className="space-y-3">
          <InfoRow label="Common Name (CN)" value={certificate.subject.commonName} color="blue" />
          <InfoRow label="Organization (O)" value={certificate.subject.organization} color="blue" />
          <InfoRow label="Country (C)" value={certificate.subject.country} color="blue" />
        </div>
        
        <div className="mt-4 p-3 bg-blue-500/10 rounded-lg border border-blue-500/20">
          <p className="text-xs text-gray-700 dark:text-gray-400">
            💡 <span className="font-semibold text-blue-400">Subject</span> is who the certificate belongs to - like the website's ID card!
          </p>
        </div>
      </div>

      {/* Issuer Information */}
      <div className="bg-gradient-to-br from-purple-500/5 to-pink-500/5 border-2 border-purple-500/30 rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <Shield className="w-5 h-5 text-purple-400" />
          <h4 className="text-lg font-bold text-purple-400">Issuer (Certificate Authority)</h4>
        </div>
        
        <div className="space-y-3">
          <InfoRow label="Common Name (CN)" value={certificate.issuer.commonName} color="purple" />
          <InfoRow label="Organization (O)" value={certificate.issuer.organization} color="purple" />
          <InfoRow label="Country (C)" value={certificate.issuer.country} color="purple" />
        </div>
        
        <div className="mt-4 p-3 bg-purple-500/10 rounded-lg border border-purple-500/20">
          <p className="text-xs text-gray-700 dark:text-gray-400">
            💡 <span className="font-semibold text-purple-400">Issuer</span> is who created and signed this certificate - like a trusted authority!
          </p>
        </div>
      </div>

      {/* Validity Period */}
      <div className="bg-gradient-to-br from-green-500/5 to-emerald-500/5 border-2 border-green-500/30 rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5 text-green-400" />
          <h4 className="text-lg font-bold text-green-400">Validity Period</h4>
        </div>
        
        <div className="space-y-3">
          <InfoRow label="Valid From" value={certificate.validity.notBefore} color="green" />
          <InfoRow label="Valid Until" value={certificate.validity.notAfter} color="green" />
          <InfoRow 
            label="Days Remaining" 
            value={validity.daysRemaining > 0 ? `${validity.daysRemaining} days` : 'Expired'} 
            color={validity.daysRemaining > 30 ? 'green' : validity.daysRemaining > 0 ? 'yellow' : 'red'} 
          />
        </div>
        
        <div className="mt-4 p-3 bg-green-500/10 rounded-lg border border-green-500/20">
          <p className="text-xs text-gray-700 dark:text-gray-400">
            💡 <span className="font-semibold text-green-400">Validity</span> shows when the certificate is active - like an expiration date!
          </p>
        </div>
      </div>

      {/* Public Key */}
      <div className="bg-gradient-to-br from-yellow-500/5 to-orange-500/5 border-2 border-yellow-500/30 rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <Key className="w-5 h-5 text-yellow-400" />
          <h4 className="text-lg font-bold text-yellow-400">Public Key Information</h4>
        </div>
        
        <div className="space-y-3">
          <InfoRow label="Algorithm" value={certificate.publicKey.algorithm} color="yellow" />
          <InfoRow label="Key Size" value={`${certificate.publicKey.keySize} bits`} color="yellow" />
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-yellow-400">Public Key</label>
            <div className="p-3 bg-black/30 rounded-lg border border-yellow-500/20 max-h-32 overflow-y-auto">
              <code className="text-xs text-yellow-300 font-mono break-all">
                {certificate.publicKey.key}
              </code>
            </div>
          </div>
        </div>
        
        <div className="mt-4 p-3 bg-yellow-500/10 rounded-lg border border-yellow-500/20">
          <p className="text-xs text-gray-700 dark:text-gray-400">
            💡 <span className="font-semibold text-yellow-400">Public Key</span> is used to encrypt data - everyone can see it, but only the private key can decrypt!
          </p>
        </div>
      </div>

      {/* Signature */}
      <div className="bg-gradient-to-br from-red-500/5 to-pink-500/5 border-2 border-red-500/30 rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-5 h-5 text-red-400" />
          <h4 className="text-lg font-bold text-red-400">Digital Signature</h4>
        </div>
        
        <div className="space-y-3">
          <InfoRow label="Algorithm" value={certificate.signature.algorithm} color="red" />
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-red-400">Signature Value</label>
            <div className="p-3 bg-black/30 rounded-lg border border-red-500/20 max-h-32 overflow-y-auto">
              <code className="text-xs text-red-300 font-mono break-all">
                {certificate.signature.value}
              </code>
            </div>
          </div>
        </div>
        
        <div className="mt-4 p-3 bg-red-500/10 rounded-lg border border-red-500/20">
          <p className="text-xs text-gray-700 dark:text-gray-400">
            💡 <span className="font-semibold text-red-400">Signature</span> proves this certificate is authentic - like a seal of approval!
          </p>
        </div>
      </div>

      {/* Extensions */}
      <div className="bg-gradient-to-br from-cyan-500/5 to-blue-500/5 border-2 border-cyan-500/30 rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-5 h-5 text-cyan-400" />
          <h4 className="text-lg font-bold text-cyan-400">Certificate Extensions</h4>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-cyan-400 block mb-2">Subject Alternative Names</label>
            <div className="flex flex-wrap gap-2">
              {certificate.extensions.subjectAltName.map((name, idx) => (
                <span key={idx} className="px-3 py-1 bg-cyan-500/20 text-gray-900 dark:text-cyan-300 text-xs font-medium rounded-full border border-cyan-500/30">
                  {name}
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-cyan-400 block mb-2">Key Usage</label>
            <div className="flex flex-wrap gap-2">
              {certificate.extensions.keyUsage.map((usage, idx) => (
                <span key={idx} className="px-3 py-1 bg-cyan-500/20 text-gray-900 dark:text-cyan-300 text-xs font-medium rounded-full border border-cyan-500/30">
                  {usage}
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-cyan-400 block mb-2">Extended Key Usage</label>
            <div className="flex flex-wrap gap-2">
              {certificate.extensions.extendedKeyUsage.map((usage, idx) => (
                <span key={idx} className="px-3 py-1 bg-cyan-500/20 text-gray-900 dark:text-cyan-300 text-xs font-medium rounded-full border border-cyan-500/30">
                  {usage}
                </span>
              ))}
            </div>
          </div>
        </div>
        
        <div className="mt-4 p-3 bg-cyan-500/10 rounded-lg border border-cyan-500/20">
          <p className="text-xs text-gray-700 dark:text-gray-400">
            💡 <span className="font-semibold text-cyan-400">Extensions</span> define what this certificate can be used for - like special permissions!
          </p>
        </div>
      </div>

      {/* Certificate Metadata */}
      <div className="bg-gradient-to-br from-gray-500/5 to-slate-500/5 border-2 border-gray-500/30 rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-5 h-5 text-gray-400" />
          <h4 className="text-lg font-bold text-gray-400">Certificate Metadata</h4>
        </div>
        
        <div className="space-y-3">
          <InfoRow label="Version" value={certificate.version} color="gray" />
          <InfoRow label="Serial Number" value={certificate.serialNumber} color="gray" mono />
        </div>
      </div>
    </div>
  );
}

// Helper component for displaying info rows
function InfoRow({ 
  label, 
  value, 
  color = 'gray',
  mono = false 
}: { 
  label: string; 
  value: string; 
  color?: 'blue' | 'purple' | 'green' | 'yellow' | 'red' | 'cyan' | 'gray';
  mono?: boolean;
}) {
  const colorClasses = {
    blue: 'text-blue-400 border-blue-500/20',
    purple: 'text-purple-400 border-purple-500/20',
    green: 'text-green-400 border-green-500/20',
    yellow: 'text-yellow-400 border-yellow-500/20',
    red: 'text-red-400 border-red-500/20',
    cyan: 'text-cyan-400 border-cyan-500/20',
    gray: 'text-gray-400 border-gray-500/20',
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-2">
      <label className="text-sm font-medium text-gray-600 dark:text-gray-400 sm:w-1/3">{label}</label>
      <div className={`flex-1 p-2 bg-gray-100 dark:bg-black/20 rounded border ${colorClasses[color]}`}>
        <span className={`text-sm ${colorClasses[color].split(' ')[0]} ${mono ? 'font-mono text-xs break-all' : ''}`}>
          {value}
        </span>
      </div>
    </div>
  );
}

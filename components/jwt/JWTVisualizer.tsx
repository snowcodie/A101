'use client';

import { DecodedJWT } from '@/lib/jwt/utils';
import { Copy, CheckCircle } from 'lucide-react';
import { useState } from 'react';

interface JWTVisualizerProps {
  token: string;
  decoded: DecodedJWT;
  isValid?: boolean;
  showValidation?: boolean;
}

export default function JWTVisualizer({
  token,
  decoded,
  isValid,
  showValidation = false,
}: JWTVisualizerProps) {
  const [copied, setCopied] = useState(false);

  const parts = token.split('.');

  const handleCopy = async () => {
    await navigator.clipboard.writeText(token);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Token Display */}
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Encoded JWT</h3>
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
          >
            {copied ? (
              <>
                <CheckCircle className="w-4 h-4" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy
              </>
            )}
          </button>
        </div>
        
        <div className="font-mono text-sm break-all bg-slate-50 dark:bg-slate-900 p-4 rounded border border-slate-200 dark:border-slate-700">
          <span className="text-red-600 dark:text-red-400">{parts[0]}</span>
          <span className="text-gray-500">.</span>
          <span className="text-purple-600 dark:text-purple-400">{parts[1]}</span>
          <span className="text-gray-500">.</span>
          <span className="text-cyan-600 dark:text-cyan-400">{parts[2]}</span>
        </div>
        
        {showValidation && (
          <div className={`mt-4 p-3 rounded-lg border ${
            isValid 
              ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-800 dark:text-green-300'
              : 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-800 dark:text-red-300'
          }`}>
            <div className="flex items-center gap-2">
              {isValid ? (
                <CheckCircle className="w-5 h-5" />
              ) : (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
              <span className="font-medium">
                {isValid ? 'Signature Verified ✓' : 'Invalid Signature ✗'}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Decoded Parts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Header */}
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg border-2 border-red-200 dark:border-red-800 p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-3 h-3 bg-red-600 rounded-full"></div>
            <h4 className="font-semibold text-red-600 dark:text-red-400">HEADER</h4>
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400 mb-2">Algorithm & Token Type</div>
          <pre className="text-sm bg-slate-50 dark:bg-slate-900 p-3 rounded overflow-x-auto">
            {JSON.stringify(decoded.header, null, 2)}
          </pre>
          <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
            <div className="text-xs text-gray-500 mb-1">Base64URL Encoded:</div>
            <code className="text-xs break-all text-red-600 dark:text-red-400">
              {decoded.raw.header}
            </code>
          </div>
        </div>

        {/* Payload */}
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg border-2 border-purple-200 dark:border-purple-800 p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
            <h4 className="font-semibold text-purple-600 dark:text-purple-400">PAYLOAD</h4>
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400 mb-2">Claims & Data</div>
          <pre className="text-sm bg-slate-50 dark:bg-slate-900 p-3 rounded overflow-x-auto max-h-64">
            {JSON.stringify(decoded.payload, null, 2)}
          </pre>
          <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
            <div className="text-xs text-gray-500 mb-1">Base64URL Encoded:</div>
            <code className="text-xs break-all text-purple-600 dark:text-purple-400">
              {decoded.raw.payload}
            </code>
          </div>
        </div>

        {/* Signature */}
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg border-2 border-cyan-200 dark:border-cyan-800 p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-3 h-3 bg-cyan-600 rounded-full"></div>
            <h4 className="font-semibold text-cyan-600 dark:text-cyan-400">SIGNATURE</h4>
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400 mb-2">Verification Hash</div>
          <div className="text-sm bg-slate-50 dark:bg-slate-900 p-3 rounded">
            <div className="mb-3">
              <div className="text-xs text-gray-500 mb-1">Formula:</div>
              <code className="text-xs">
                HMACSHA256(<br/>
                &nbsp;&nbsp;<span className="text-red-600">base64UrlEncode(header)</span> + "." +<br/>
                &nbsp;&nbsp;<span className="text-purple-600">base64UrlEncode(payload)</span>,<br/>
                &nbsp;&nbsp;<span className="text-green-600">secret</span><br/>
                )
              </code>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
            <div className="text-xs text-gray-500 mb-1">Signature Value:</div>
            <code className="text-xs break-all text-cyan-600 dark:text-cyan-400">
              {decoded.signature}
            </code>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg border border-blue-200 dark:border-blue-800 p-6">
        <h4 className="font-semibold text-lg mb-4">🔐 How JWT Works</h4>
        <div className="space-y-3 text-sm">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold">1</div>
            <div>
              <strong>Header</strong> specifies the algorithm (HS256, RS256, etc.) and token type (JWT)
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold">2</div>
            <div>
              <strong>Payload</strong> contains the claims (user data, expiration, etc.) - anyone can read this!
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold">3</div>
            <div>
              <strong>Signature</strong> ensures the token hasn't been tampered with - only the server can create valid signatures
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold">4</div>
            <div>
              All three parts are Base64URL encoded and joined with dots (.)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Lock, Unlock, Key, Shield, CheckCircle, Server, Globe, ArrowRight, Eye, EyeOff } from 'lucide-react';

export default function SSLFlowDiagram() {
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [showEncrypted, setShowEncrypted] = useState<{ [key: number]: boolean }>({});

  const steps = [
    {
      number: 1,
      title: 'Client Hello',
      location: 'Browser',
      icon: Globe,
      color: 'blue',
      description: 'Browser initiates connection and says "Hello, I want to use HTTPS!"',
      details: [
        'Browser sends supported SSL/TLS versions',
        'List of supported cipher suites (encryption methods)',
        'Random number for key generation',
        'Supported compression methods',
      ],
      code: `// Browser sends Client Hello
{
  "tlsVersion": "TLS 1.3",
  "cipherSuites": [
    "TLS_AES_256_GCM_SHA384",
    "TLS_CHACHA20_POLY1305_SHA256"
  ],
  "randomBytes": "a8f3e2c1...",
  "extensions": ["server_name", "supported_groups"]
}`,
    },
    {
      number: 2,
      title: 'Server Hello',
      location: 'Server',
      icon: Server,
      color: 'green',
      description: 'Server responds with "Hello! Let\'s use these encryption settings"',
      details: [
        'Server chooses SSL/TLS version to use',
        'Selects cipher suite from client\'s list',
        'Sends its own random number',
        'Prepares to send certificate',
      ],
      code: `// Server responds with Server Hello
{
  "tlsVersion": "TLS 1.3",
  "selectedCipher": "TLS_AES_256_GCM_SHA384",
  "randomBytes": "b9c4d3e2...",
  "sessionId": "def456..."
}`,
    },
    {
      number: 3,
      title: 'Server Certificate',
      location: 'Server',
      icon: Shield,
      color: 'purple',
      description: 'Server sends its SSL certificate to prove its identity',
      details: [
        'Contains server\'s public key',
        'Signed by trusted Certificate Authority (CA)',
        'Includes domain name and validity dates',
        'Browser will verify this certificate',
      ],
      code: `// Server sends SSL Certificate
{
  "subject": {
    "commonName": "example.com"
  },
  "issuer": {
    "commonName": "DigiCert CA"
  },
  "publicKey": "MIIBIjANBgkqhki...",
  "validFrom": "2024-01-01",
  "validTo": "2025-01-01",
  "signature": "a8b9c0d1..."
}`,
    },
    {
      number: 4,
      title: 'Certificate Verification',
      location: 'Browser',
      icon: CheckCircle,
      color: 'yellow',
      description: 'Browser checks if the certificate is valid and trustworthy',
      details: [
        'Verifies certificate signature using CA\'s public key',
        'Checks if domain name matches',
        'Confirms certificate is not expired',
        'Ensures certificate is not revoked',
      ],
      code: `// Browser verifies certificate
function verifyCertificate(cert, trustedCAs) {
  // 1. Check signature
  const isSignatureValid = verify(
    cert.signature,
    cert.data,
    trustedCAs[cert.issuer].publicKey
  );
  
  // 2. Check domain
  const isDomainMatch = 
    cert.subject.commonName === currentDomain;
  
  // 3. Check expiry
  const isNotExpired = 
    Date.now() >= cert.validFrom &&
    Date.now() <= cert.validTo;
  
  return isSignatureValid && 
         isDomainMatch && 
         isNotExpired;
}`,
    },
    {
      number: 5,
      title: 'Client Key Exchange',
      location: 'Browser',
      icon: Key,
      color: 'orange',
      description: 'Browser generates a secret key and encrypts it with server\'s public key',
      details: [
        'Browser generates random "pre-master secret"',
        'Encrypts it using server\'s public key from certificate',
        'Only server can decrypt it (with its private key)',
        'This will be used to create the session key',
      ],
      code: `// Browser generates session key
const preMasterSecret = generateRandomBytes(48);

// Encrypt with server's public key
const encryptedSecret = rsaEncrypt(
  preMasterSecret,
  serverPublicKey
);

// Send to server
sendToServer({
  type: "ClientKeyExchange",
  encryptedPreMasterSecret: encryptedSecret
});`,
      encryptedDemo: {
        original: 'Hello Server! This is my secret key: abc123xyz',
        encrypted: 'eJ8K9mP2nQ5rT7vW1xY4zA6bC8dE0fG3hI5jK7lM9nO2pQ4rS6tU8vW0xY3zA5bC7dE9fG1hI3jK5lM7nO9pQ1rS3tU5vW7xY9zA1bC3dE5fG7hI9jK1lM3nO5pQ7rS9tU1vW3xY5zA7bC9dE1fG3hI5jK7lM9nO1pQ3rS5tU7vW9xY1zA3bC5dE7fG9hI1jK3lM5nO7pQ9rS1tU3vW5xY7zA9bC1dE3fG5hI7jK9lM1nO3pQ5rS7tU9vW1xY3zA5bC7dE9fG1hI3jK5lM7nO9pQ',
      },
    },
    {
      number: 6,
      title: 'Session Key Created',
      location: 'Both',
      icon: Lock,
      color: 'cyan',
      description: 'Both browser and server now have the same secret session key!',
      details: [
        'Server decrypts pre-master secret with its private key',
        'Both sides combine: pre-master secret + random numbers',
        'Generate identical session keys',
        'This symmetric key will encrypt all future communication',
      ],
      code: `// Both browser and server calculate same key
const sessionKey = deriveKey({
  preMasterSecret: preMasterSecret,
  clientRandom: clientHello.randomBytes,
  serverRandom: serverHello.randomBytes,
  algorithm: "SHA256"
});

// Now both have the same key!
console.log("Session Key:", sessionKey);
// Output: "3f8a9b2c5d4e1f7g..."`,
    },
    {
      number: 7,
      title: 'Finished Messages',
      location: 'Both',
      icon: CheckCircle,
      color: 'green',
      description: 'Both sides confirm the handshake was successful',
      details: [
        'Client sends encrypted "Finished" message',
        'Server sends encrypted "Finished" message',
        'Both verify they can encrypt/decrypt correctly',
        'Handshake is complete! 🎉',
      ],
      code: `// Client sends encrypted confirmation
const clientFinished = encrypt(
  "Handshake Complete!",
  sessionKey
);
sendToServer(clientFinished);

// Server sends encrypted confirmation
const serverFinished = encrypt(
  "Ready for secure communication!",
  sessionKey
);
sendToClient(serverFinished);`,
    },
    {
      number: 8,
      title: 'Secure Communication',
      location: 'Both',
      icon: Lock,
      color: 'purple',
      description: 'All data is now encrypted with the session key!',
      details: [
        'Every HTTP request is encrypted',
        'Every HTTP response is encrypted',
        'Session key is used for fast symmetric encryption',
        'Nobody can read the data in between',
      ],
      code: `// All communication is encrypted
function sendRequest(data) {
  const encrypted = aesEncrypt(data, sessionKey);
  return fetch(url, {
    method: 'POST',
    body: encrypted
  });
}

function receiveResponse(encrypted) {
  const data = aesDecrypt(encrypted, sessionKey);
  return data;
}`,
      encryptedDemo: {
        original: 'POST /api/login\nusername=alice&password=secret123',
        encrypted: 'xK8mP0nQ2rT4vW6xY8zA0bC2dE4fG6hI8jK0lM2nO4pQ6rS8tU0vW2xY4zA6bC8dE0fG2hI4jK6lM8nO0pQ2rS4tU6vW8xY0zA2bC4dE6fG8hI0jK2lM4nO6pQ8rS0tU2vW4xY6zA8bC0dE2fG4hI6jK8lM0nO2pQ4rS6tU8vW0xY2zA4bC6dE8fG0hI2jK4lM6nO8pQ0rS2tU4vW6xY8zA',
      },
    },
  ];

  const toggleEncrypted = (stepNumber: number) => {
    setShowEncrypted(prev => ({
      ...prev,
      [stepNumber]: !prev[stepNumber]
    }));
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500/10 to-blue-500/10 dark:from-green-500/10 dark:to-blue-500/10 border-2 border-green-500/30 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-green-500/20 rounded-lg">
            <Lock className="w-8 h-8 text-green-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">SSL/TLS Handshake Process</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">How browsers create secure HTTPS connections</p>
          </div>
        </div>
        
        <div className="p-4 bg-blue-500/10 rounded-lg border border-blue-500/20">
          <p className="text-sm text-gray-700 dark:text-gray-300">
            🔒 Click on each step below to see how your browser establishes a secure connection with a server.
            This process happens in milliseconds every time you visit an HTTPS website!
          </p>
        </div>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-green-500" />

        {/* Steps */}
        <div className="space-y-6">
          {steps.map((step) => {
            const Icon = step.icon;
            const isActive = activeStep === step.number;
            const colorMap = {
              blue: { bg: 'bg-blue-500', text: 'text-blue-400', border: 'border-blue-500', glow: 'shadow-blue-500/50' },
              green: { bg: 'bg-green-500', text: 'text-green-400', border: 'border-green-500', glow: 'shadow-green-500/50' },
              purple: { bg: 'bg-purple-500', text: 'text-purple-400', border: 'border-purple-500', glow: 'shadow-purple-500/50' },
              yellow: { bg: 'bg-yellow-500', text: 'text-yellow-400', border: 'border-yellow-500', glow: 'shadow-yellow-500/50' },
              orange: { bg: 'bg-orange-500', text: 'text-orange-400', border: 'border-orange-500', glow: 'shadow-orange-500/50' },
              cyan: { bg: 'bg-cyan-500', text: 'text-cyan-400', border: 'border-cyan-500', glow: 'shadow-cyan-500/50' },
            };
            const colorClasses = colorMap[step.color as keyof typeof colorMap];

            return (
              <div key={step.number} className="relative pl-20">
                {/* Step Number Circle */}
                <button
                  onClick={() => setActiveStep(isActive ? null : step.number)}
                  className={`absolute left-0 w-16 h-16 rounded-full ${colorClasses.bg} ${
                    isActive ? `shadow-lg ${colorClasses.glow}` : 'opacity-80'
                  } flex items-center justify-center font-bold text-white text-xl transition-all duration-300 hover:scale-110 border-4 border-white dark:border-gray-900`}
                >
                  {step.number}
                </button>

                {/* Step Content */}
                <div
                  className={`border-2 ${colorClasses.border} rounded-xl transition-all duration-300 ${
                    isActive ? 'bg-white dark:bg-gradient-to-br dark:from-gray-800/50 dark:to-gray-900/50' : 'bg-gray-50 dark:bg-gray-900/30'
                  }`}
                >
                  {/* Step Header */}
                  <button
                    onClick={() => setActiveStep(isActive ? null : step.number)}
                    className="w-full p-4 flex items-center justify-between hover:bg-gray-100 dark:hover:bg-white/5 transition-colors rounded-t-xl"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-6 h-6 ${colorClasses.text}`} />
                      <div className="text-left">
                        <h3 className={`text-lg font-bold ${colorClasses.text}`}>{step.title}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{step.description}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1 ${colorClasses.bg}/20 ${colorClasses.text} text-xs rounded-full border ${colorClasses.border}/30`}>
                        {step.location}
                      </span>
                      <ArrowRight className={`w-5 h-5 ${colorClasses.text} transition-transform duration-300 ${isActive ? 'rotate-90' : ''}`} />
                    </div>
                  </button>

                  {/* Expandable Details */}
                  {isActive && (
                    <div className="p-4 border-t border-gray-200 dark:border-gray-700 space-y-4">
                      {/* Details List */}
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300">What Happens:</h4>
                        <ul className="space-y-2">
                          {step.details.map((detail, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                              <CheckCircle className={`w-4 h-4 ${colorClasses.text} flex-shrink-0 mt-0.5`} />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Code Example */}
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300">Code Example:</h4>
                        <div className="p-4 bg-gray-900 dark:bg-black/50 rounded-lg border border-gray-700">
                          <pre className="text-xs text-gray-300 font-mono overflow-x-auto">
                            {step.code}
                          </pre>
                        </div>
                      </div>

                      {/* Encrypted Demo */}
                      {step.encryptedDemo && (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300">See Encryption in Action:</h4>
                            <button
                              onClick={() => toggleEncrypted(step.number)}
                              className={`flex items-center gap-2 px-3 py-1 ${colorClasses.bg}/20 ${colorClasses.text} text-xs rounded-lg border ${colorClasses.border}/30 hover:bg-white/5 transition-colors`}
                            >
                              {showEncrypted[step.number] ? (
                                <>
                                  <Eye className="w-3 h-3" />
                                  Show Original
                                </>
                              ) : (
                                <>
                                  <EyeOff className="w-3 h-3" />
                                  Show Encrypted
                                </>
                              )}
                            </button>
                          </div>
                          
                          <div className="p-4 bg-gray-900 dark:bg-black/50 rounded-lg border border-gray-700">
                            <pre className="text-xs font-mono overflow-x-auto">
                              {showEncrypted[step.number] ? (
                                <span className="text-red-400">{step.encryptedDemo.encrypted}</span>
                              ) : (
                                <span className="text-green-400">{step.encryptedDemo.original}</span>
                              )}
                            </pre>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Summary */}
      <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border-2 border-purple-500/30 rounded-xl p-6">
        <h3 className="text-lg font-bold text-purple-400 mb-3">🎓 Key Takeaways</h3>
        <ul className="space-y-2 text-sm text-gray-300">
          <li className="flex items-start gap-2">
            <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
            <span><strong>Asymmetric Encryption</strong> (Public/Private keys) is used only during handshake to exchange the session key securely</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
            <span><strong>Symmetric Encryption</strong> (Session key) is used for all actual data transfer because it's much faster</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
            <span><strong>Certificates</strong> prove the server is who it claims to be, preventing man-in-the-middle attacks</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
            <span><strong>Trust Chain</strong>: Your browser trusts certain Certificate Authorities, who sign server certificates</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
            <span><strong>Perfect Forward Secrecy</strong>: Each session uses a unique key, so compromising one doesn't affect others</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { CheckCircle, User, Lock, Server, Key, ShieldCheck, AlertCircle, ArrowRight, ArrowLeft, Database, Globe } from 'lucide-react';

export default function JWTFlowDiagram() {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  const steps = [
    {
      id: 1,
      title: "User Enters Credentials",
      icon: User,
      location: "Browser",
      description: "User types their email and password on the login page",
      details: "The user fills out a login form with their username/email and password. This happens entirely in the browser (client-side).",
      code: `// User fills the form
Email: john@example.com
Password: ••••••••`,
      color: "blue"
    },
    {
      id: 2,
      title: "Browser Sends Login Request",
      icon: Globe,
      location: "Browser → Server",
      description: "Browser sends credentials to the server via HTTPS",
      details: "The browser makes a POST request to the server's login endpoint. The password is sent securely over HTTPS (encrypted connection).",
      code: `POST /api/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "secret123"
}`,
      color: "purple"
    },
    {
      id: 3,
      title: "Server Checks Database",
      icon: Database,
      location: "Server",
      description: "Server verifies credentials against the database",
      details: "The server checks if the email exists and if the password matches the hashed password stored in the database. Passwords are never stored in plain text!",
      code: `// Server checks database
const user = await db.findUser(email);
const isValid = await bcrypt.compare(
  password, 
  user.hashedPassword
);`,
      color: "green"
    },
    {
      id: 4,
      title: "Server Creates JWT",
      icon: Key,
      location: "Server",
      description: "If credentials are correct, server generates a JWT token",
      details: "The server creates a JWT containing user information (like user ID, email) and signs it with a secret key that only the server knows.",
      code: `// Create JWT with user info
const token = jwt.sign(
  {
    userId: user.id,
    email: user.email,
    name: user.name
  },
  SECRET_KEY,
  { expiresIn: '24h' }
);`,
      color: "orange"
    },
    {
      id: 5,
      title: "Server Sends Token Back",
      icon: ArrowLeft,
      location: "Server → Browser",
      description: "Server responds with the JWT token",
      details: "The server sends the JWT back to the browser. The browser receives this token and stores it (usually in localStorage or a cookie).",
      code: `// Server response
HTTP/1.1 200 OK
Content-Type: application/json

{
  "token": "eyJhbGc...xyz",
  "user": {
    "name": "John Doe",
    "email": "john@example.com"
  }
}`,
      color: "cyan"
    },
    {
      id: 6,
      title: "Browser Stores Token",
      icon: Lock,
      location: "Browser",
      description: "Browser saves the token in localStorage",
      details: "The browser stores the JWT in localStorage (or sessionStorage/cookies). This token will be used for future requests to prove the user is logged in.",
      code: `// Save token in browser
localStorage.setItem(
  'authToken',
  token
);

// Now user is logged in!`,
      color: "indigo"
    },
    {
      id: 7,
      title: "User Makes API Request",
      icon: Globe,
      location: "Browser → Server",
      description: "User wants to access protected data (e.g., their profile)",
      details: "When the user navigates to a protected page or requests their data, the browser includes the JWT in the request headers.",
      code: `// Request protected data
GET /api/user/profile
Authorization: Bearer eyJhbGc...xyz`,
      color: "purple"
    },
    {
      id: 8,
      title: "Server Verifies Token",
      icon: ShieldCheck,
      location: "Server",
      description: "Server checks if the token is valid",
      details: "The server verifies the JWT signature using the secret key. If the signature is valid and the token hasn't expired, the request is allowed.",
      code: `// Verify token signature
const decoded = jwt.verify(
  token,
  SECRET_KEY
);

// Check if expired
if (decoded.exp < Date.now()) {
  return "Token expired!";
}

// Token is valid!
userId = decoded.userId;`,
      color: "green"
    },
    {
      id: 9,
      title: "Server Sends Protected Data",
      icon: ArrowLeft,
      location: "Server → Browser",
      description: "Server returns the requested data",
      details: "Since the token is valid, the server knows this is a legitimate logged-in user. It sends back the protected data.",
      code: `// Server response
HTTP/1.1 200 OK

{
  "profile": {
    "name": "John Doe",
    "email": "john@example.com",
    "preferences": {...}
  }
}`,
      color: "cyan"
    }
  ];

  const colorClasses: Record<string, { bg: string; border: string; text: string; icon: string }> = {
    blue: { bg: 'bg-blue-50 dark:bg-blue-900/20', border: 'border-blue-200 dark:border-blue-800', text: 'text-blue-700 dark:text-blue-300', icon: 'text-blue-600 dark:text-blue-400' },
    purple: { bg: 'bg-purple-50 dark:bg-purple-900/20', border: 'border-purple-200 dark:border-purple-800', text: 'text-purple-700 dark:text-purple-300', icon: 'text-purple-600 dark:text-purple-400' },
    green: { bg: 'bg-green-50 dark:bg-green-900/20', border: 'border-green-200 dark:border-green-800', text: 'text-green-700 dark:text-green-300', icon: 'text-green-600 dark:text-green-400' },
    orange: { bg: 'bg-orange-50 dark:bg-orange-900/20', border: 'border-orange-200 dark:border-orange-800', text: 'text-orange-700 dark:text-orange-300', icon: 'text-orange-600 dark:text-orange-400' },
    cyan: { bg: 'bg-cyan-50 dark:bg-cyan-900/20', border: 'border-cyan-200 dark:border-cyan-800', text: 'text-cyan-700 dark:text-cyan-300', icon: 'text-cyan-600 dark:text-cyan-400' },
    indigo: { bg: 'bg-indigo-50 dark:bg-indigo-900/20', border: 'border-indigo-200 dark:border-indigo-800', text: 'text-indigo-700 dark:text-indigo-300', icon: 'text-indigo-600 dark:text-indigo-400' },
  };

  return (
    <div className="space-y-8">
      {/* Visual Flow Diagram */}
      <div className="bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 rounded-xl p-8 border border-gray-200 dark:border-gray-700">
        <h2 className="text-2xl font-bold mb-6 text-center">🔄 Complete JWT Authentication Flow</h2>
        
        <div className="relative">
          {/* Timeline */}
          <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-green-500"></div>
          
          {/* Steps */}
          <div className="space-y-6">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const colors = colorClasses[step.color];
              const isActive = activeStep === step.id;
              
              return (
                <div key={step.id} className="relative pl-20">
                  {/* Icon */}
                  <div className={`absolute left-0 w-16 h-16 rounded-full flex items-center justify-center ${colors.bg} ${colors.border} border-4 transition-all ${isActive ? 'scale-125 shadow-lg' : 'hover:scale-110'} cursor-pointer`}
                       onClick={() => setActiveStep(isActive ? null : step.id)}>
                    <Icon className={`w-8 h-8 ${colors.icon}`} />
                  </div>
                  
                  {/* Content Card */}
                  <div 
                    className={`${colors.bg} ${colors.border} border-2 rounded-lg p-4 transition-all cursor-pointer ${isActive ? 'shadow-xl scale-105' : 'hover:shadow-lg'}`}
                    onClick={() => setActiveStep(isActive ? null : step.id)}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">
                          STEP {step.id} • {step.location}
                        </div>
                        <h3 className={`text-lg font-bold ${colors.text}`}>
                          {step.title}
                        </h3>
                      </div>
                      <div className={`text-2xl font-bold ${colors.text} opacity-20`}>
                        {String(step.id).padStart(2, '0')}
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
                      {step.description}
                    </p>
                    
                    {isActive && (
                      <div className="mt-4 space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
                        <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                          <h4 className="font-semibold text-sm mb-2">📖 Detailed Explanation:</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {step.details}
                          </p>
                        </div>
                        
                        <div className="bg-slate-900 dark:bg-black rounded-lg p-4 border border-gray-700">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-3 h-3 rounded-full bg-red-500"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500"></div>
                            <span className="ml-2 text-xs text-gray-400">Code Example</span>
                          </div>
                          <pre className="text-sm text-green-400 font-mono overflow-x-auto">
                            {step.code}
                          </pre>
                        </div>
                      </div>
                    )}
                    
                    {!isActive && (
                      <div className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                        Click to see details →
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Key Concepts */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-green-600" />
            Why is JWT Secure?
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <span><strong>Signature Verification:</strong> Server can detect if token was tampered with</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <span><strong>Secret Key:</strong> Only the server knows the secret used to create signatures</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <span><strong>Expiration:</strong> Tokens automatically expire after a set time</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <span><strong>Stateless:</strong> Server doesn't need to store session data</span>
            </li>
          </ul>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <AlertCircle className="w-6 h-6 text-orange-600" />
            Important Security Notes
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <span className="text-orange-600 font-bold text-lg">⚠️</span>
              <span><strong>Never store passwords in JWT:</strong> Only store non-sensitive user info</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-orange-600 font-bold text-lg">⚠️</span>
              <span><strong>Use HTTPS:</strong> Always encrypt the connection between browser and server</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-orange-600 font-bold text-lg">⚠️</span>
              <span><strong>Keep secret safe:</strong> The secret key must never be exposed to users</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-orange-600 font-bold text-lg">⚠️</span>
              <span><strong>Set expiration:</strong> Tokens should expire after reasonable time (hours/days)</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Browser vs Server */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
        <h3 className="text-xl font-bold mb-4 text-center">🌐 Browser vs Server: Who Does What?</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border-2 border-blue-500">
            <h4 className="font-bold text-lg mb-3 text-blue-600 dark:text-blue-400 flex items-center gap-2">
              <Globe className="w-5 h-5" />
              Browser (Client)
            </h4>
            <ul className="space-y-2 text-sm">
              <li>✓ Collects user credentials</li>
              <li>✓ Sends login request</li>
              <li>✓ Stores the JWT token</li>
              <li>✓ Includes token in requests</li>
              <li>✗ Cannot create valid tokens</li>
              <li>✗ Cannot verify signatures</li>
            </ul>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border-2 border-purple-500">
            <h4 className="font-bold text-lg mb-3 text-purple-600 dark:text-purple-400 flex items-center gap-2">
              <Server className="w-5 h-5" />
              Server (Backend)
            </h4>
            <ul className="space-y-2 text-sm">
              <li>✓ Checks credentials in database</li>
              <li>✓ Creates JWT tokens</li>
              <li>✓ Signs tokens with secret key</li>
              <li>✓ Verifies token signatures</li>
              <li>✓ Protects the secret key</li>
              <li>✓ Returns protected data</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

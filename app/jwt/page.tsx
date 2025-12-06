'use client';

import { useState, useEffect } from 'react';
import { encodeJWT, decodeJWT } from '@/lib/jwt/utils';
import JWTVisualizer from '@/components/jwt/JWTVisualizer';
import JWTFlowDiagram from '@/components/jwt/JWTFlowDiagram';
import { UserCircle, Mail, Key, CheckCircle, AlertTriangle, HelpCircle, ArrowRight, Lock, Unlock, BookOpen } from 'lucide-react';

export default function JWTPage() {
  const [step, setStep] = useState(1);
  
  // User inputs
  const [algorithm, setAlgorithm] = useState('HS256');
  const [name, setName] = useState('John Doe');
  const [email, setEmail] = useState('john@example.com');
  const [secret, setSecret] = useState('my-super-secret-key');
  
  // Generated token
  const [token, setToken] = useState('');
  const [decoded, setDecoded] = useState<any>(null);
  const [showTampered, setShowTampered] = useState(false);

  useEffect(() => {
    if (step >= 2) {
      generateToken();
    }
  }, [name, email, secret, algorithm, step]);

  const generateToken = async () => {
    try {
      const now = Math.floor(Date.now() / 1000);
      
      const header = {
        alg: algorithm,
        typ: 'JWT'
      };
      
      const payload = {
        name: name,
        email: email,
        iat: now,
        exp: now + 3600, // Expires in 1 hour
      };
      
      const generatedToken = await encodeJWT(header, payload, secret);
      setToken(generatedToken);
      
      const decodedResult = decodeJWT(generatedToken);
      if (decodedResult) {
        setDecoded(decodedResult);
      }
    } catch (err) {
      console.error('Failed to generate JWT:', err);
    }
  };

  const handleTamper = async () => {
    try {
      // Make sure we have a fresh token
      if (!token) {
        await generateToken();
      }
      
      // Wait a bit to ensure state is updated
      await new Promise(resolve => setTimeout(resolve, 100));
      
      const currentToken = token;
      if (!currentToken || currentToken.split('.').length !== 3) {
        console.error('Invalid token format');
        return;
      }
      
      const parts = currentToken.split('.');
      
      // Decode the payload
      let base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
      const padding = base64.length % 4;
      if (padding) {
        base64 += '='.repeat(4 - padding);
      }
      
      const decodedPayload = JSON.parse(atob(base64));
      
      // Change the name and email
      decodedPayload.name = 'Hacker 😈';
      decodedPayload.email = 'hacker@evil.com';
      
      // Re-encode the tampered payload
      const tamperedPayload = btoa(JSON.stringify(decodedPayload))
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=/g, '');
      
      const tamperedToken = `${parts[0]}.${tamperedPayload}.${parts[2]}`;
      
      // Update state
      setToken(tamperedToken);
      
      const decodedResult = decodeJWT(tamperedToken);
      if (decodedResult) {
        setDecoded(decodedResult);
        setShowTampered(true);
      }
    } catch (err) {
      console.error('Failed to tamper token:', err);
      alert('Oops! Something went wrong. Try clicking "Create My Token!" first.');
    }
  };

  const reset = () => {
    setShowTampered(false);
    generateToken();
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">🔐 JWT Explained Simply</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Learn how websites keep you logged in!
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center gap-4">
            <div onClick={() => setStep(1)} className="cursor-pointer">
              <StepIndicator number={1} active={step >= 1} label="Your Info" />
            </div>
            <ArrowRight className="w-6 h-6 text-gray-400" />
            <div onClick={() => step >= 2 && setStep(2)} className={step >= 2 ? "cursor-pointer" : "cursor-not-allowed"}>
              <StepIndicator number={2} active={step >= 2} label="See Token" />
            </div>
            <ArrowRight className="w-6 h-6 text-gray-400" />
            <div onClick={() => setStep(3)} className="cursor-pointer">
              <StepIndicator number={3} active={step >= 3} label="How It Works" />
            </div>
          </div>
        </div>

        {/* Step 1: Enter Info */}
        {step === 1 && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl p-8 mb-8 border-2 border-blue-200 dark:border-blue-800">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <UserCircle className="w-8 h-8" />
                Step 1: Enter Your Information
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-6">
                Imagine you're logging into a website. Let's use your name and email!
              </p>

              <div className="space-y-4">
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium mb-2">
                    <Key className="w-5 h-5 text-blue-600" />
                    Algorithm
                    <Tooltip text="This is the method used to create the signature. HS256 is the most common!" />
                  </label>
                  <select
                    value={algorithm}
                    onChange={(e) => setAlgorithm(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-800 text-lg"
                  >
                    <option value="HS256">HS256 (Most Common)</option>
                    <option value="HS384">HS384 (More Secure)</option>
                    <option value="HS512">HS512 (Most Secure)</option>
                  </select>
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-medium mb-2">
                    <UserCircle className="w-5 h-5 text-blue-600" />
                    Your Name
                    <Tooltip text="This is like your username - it tells the website who you are!" />
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-800 text-lg"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-medium mb-2">
                    <Mail className="w-5 h-5 text-blue-600" />
                    Your Email
                    <Tooltip text="Your email address - websites use this to identify your account!" />
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-800 text-lg"
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-medium mb-2">
                    <Key className="w-5 h-5 text-blue-600" />
                    Secret Key
                    <Tooltip text="This is like a super secret password that ONLY the website knows. It's used to protect your token!" />
                  </label>
                  <input
                    type="text"
                    value={secret}
                    onChange={(e) => setSecret(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-800 text-lg font-mono"
                    placeholder="Secret key"
                  />
                  <p className="text-sm text-orange-600 dark:text-orange-400 mt-2 flex items-center gap-1">
                    <Lock className="w-4 h-4" />
                    Only the website server knows this secret!
                  </p>
                </div>
              </div>

              <button
                onClick={() => setStep(2)}
                className="w-full mt-6 px-6 py-4 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition-all transform hover:scale-105 flex items-center justify-center gap-2"
              >
                Create My Token! 🎫
                <ArrowRight className="w-6 h-6" />
              </button>
            </div>

            {/* What is JWT? */}
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                💡 What is a JWT?
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-3">
                JWT stands for <strong>JSON Web Token</strong>. Think of it like a special ticket that proves who you are!
              </p>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">🎫</span>
                  <span>It's like a movie ticket with your name on it</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">🔒</span>
                  <span>The website can check if it's real (not fake)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">⏰</span>
                  <span>It expires after some time (like a day pass)</span>
                </li>
              </ul>
            </div>
          </div>
        )}

        {/* Step 2: Show Token */}
        {step === 2 && decoded && (
          <div className="max-w-5xl mx-auto">
            <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-2xl p-8 mb-8 border-2 border-green-200 dark:border-green-800">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <CheckCircle className="w-8 h-8 text-green-600" />
                Step 2: Your Token is Created! 🎉
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Great! The website created a special token just for you. Let's see what's inside!
              </p>
            </div>

            <JWTVisualizer token={token} decoded={decoded} isValid={!showTampered} showValidation={showTampered} />

            

            <div className="mt-6 flex gap-4 justify-center">
              <button
                onClick={() => setStep(1)}
                className="px-6 py-3 bg-gray-600 text-white rounded-lg font-semibold hover:bg-gray-700 transition-colors"
              >
                ← Change Info
              </button>
              <button
                onClick={() => setStep(3)}
                className="px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors flex items-center gap-2"
              >
                <BookOpen className="w-5 h-5" />
                Learn Complete Flow →
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Complete Flow Diagram */}
        {step === 3 && (
          <div className="max-w-6xl mx-auto">
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-8 mb-8 border-2 border-purple-200 dark:border-purple-800">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <BookOpen className="w-8 h-8 text-purple-600" />
                Step 3: Complete Authentication Flow 🔄
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Now let's see the COMPLETE picture! Click on each step to see detailed explanations and code examples.
              </p>
            </div>

            <JWTFlowDiagram />

            <div className="mt-8 flex gap-4 justify-center">
              <button
                onClick={() => setStep(1)}
                className="px-6 py-3 bg-gray-600 text-white rounded-lg font-semibold hover:bg-gray-700 transition-colors"
              >
                ← Start Over
              </button>
              <button
                onClick={() => setStep(2)}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                ← Back to Token
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function StepIndicator({ number, active, label }: { number: number; active: boolean; label: string }) {
  return (
    <div className="flex flex-col items-center transition-all hover:scale-105">
      <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all ${
        active 
          ? 'bg-blue-600 text-white scale-110 shadow-lg' 
          : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
      }`}>
        {number}
      </div>
      <span className={`text-sm mt-2 font-medium ${active ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500'}`}>
        {label}
      </span>
    </div>
  );
}

function Tooltip({ text }: { text: string }) {
  const [show, setShow] = useState(false);

  return (
    <div className="relative inline-block">
      <button
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
        onClick={() => setShow(!show)}
        className="text-blue-600 hover:text-blue-700 dark:text-blue-400"
      >
        <HelpCircle className="w-4 h-4" />
      </button>
      {show && (
        <div className="absolute z-10 w-64 p-3 bg-gray-900 text-white text-sm rounded-lg shadow-lg -top-2 left-6">
          {text}
          <div className="absolute w-2 h-2 bg-gray-900 transform rotate-45 -left-1 top-3"></div>
        </div>
      )}
    </div>
  );
}

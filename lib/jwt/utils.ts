// JWT utility functions

export interface JWTHeader {
  alg: string;
  typ: string;
}

export interface JWTPayload {
  sub?: string;
  name?: string;
  email?: string;
  iat?: number;
  exp?: number;
  [key: string]: any;
}

export interface DecodedJWT {
  header: JWTHeader;
  payload: JWTPayload;
  signature: string;
  raw: {
    header: string;
    payload: string;
    signature: string;
  };
}

// Base64URL encode
export function base64UrlEncode(str: string): string {
  if (typeof window === 'undefined') return '';
  
  const base64 = btoa(str);
  return base64
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '');
}

// Base64URL decode
export function base64UrlDecode(str: string): string {
  if (typeof window === 'undefined') return '';
  
  // Add padding
  let base64 = str.replace(/-/g, '+').replace(/_/g, '/');
  const padding = base64.length % 4;
  if (padding) {
    base64 += '='.repeat(4 - padding);
  }
  
  return atob(base64);
}

// Create a simple HMAC-like signature (for demo purposes)
export async function createSignature(data: string, secret: string): Promise<string> {
  if (typeof window === 'undefined') return '';
  
  const encoder = new TextEncoder();
  const dataBuffer = encoder.encode(data);
  const keyBuffer = encoder.encode(secret);
  
  // Import key
  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    keyBuffer,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  
  // Sign
  const signature = await crypto.subtle.sign('HMAC', cryptoKey, dataBuffer);
  
  // Convert to base64url
  const signatureArray = Array.from(new Uint8Array(signature));
  const signatureString = String.fromCharCode(...signatureArray);
  
  return base64UrlEncode(signatureString);
}

// Encode JWT
export async function encodeJWT(
  header: JWTHeader,
  payload: JWTPayload,
  secret: string
): Promise<string> {
  const headerStr = JSON.stringify(header);
  const payloadStr = JSON.stringify(payload);
  
  const encodedHeader = base64UrlEncode(headerStr);
  const encodedPayload = base64UrlEncode(payloadStr);
  
  const dataToSign = `${encodedHeader}.${encodedPayload}`;
  const signature = await createSignature(dataToSign, secret);
  
  return `${dataToSign}.${signature}`;
}

// Decode JWT (without verification)
export function decodeJWT(token: string): DecodedJWT | null {
  try {
    const parts = token.split('.');
    
    if (parts.length !== 3) {
      throw new Error('Invalid JWT format');
    }
    
    const [encodedHeader, encodedPayload, signature] = parts;
    
    const headerStr = base64UrlDecode(encodedHeader);
    const payloadStr = base64UrlDecode(encodedPayload);
    
    const header: JWTHeader = JSON.parse(headerStr);
    const payload: JWTPayload = JSON.parse(payloadStr);
    
    return {
      header,
      payload,
      signature,
      raw: {
        header: encodedHeader,
        payload: encodedPayload,
        signature,
      },
    };
  } catch (error) {
    console.error('Failed to decode JWT:', error);
    return null;
  }
}

// Verify JWT signature
export async function verifyJWT(token: string, secret: string): Promise<boolean> {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return false;
    
    const [encodedHeader, encodedPayload, signature] = parts;
    const dataToVerify = `${encodedHeader}.${encodedPayload}`;
    
    const expectedSignature = await createSignature(dataToVerify, secret);
    
    return signature === expectedSignature;
  } catch (error) {
    console.error('Failed to verify JWT:', error);
    return false;
  }
}

// Check if token is expired
export function isTokenExpired(payload: JWTPayload): boolean {
  if (!payload.exp) return false;
  
  const now = Math.floor(Date.now() / 1000);
  return payload.exp < now;
}

// Format timestamp
export function formatTimestamp(timestamp: number): string {
  return new Date(timestamp * 1000).toLocaleString();
}

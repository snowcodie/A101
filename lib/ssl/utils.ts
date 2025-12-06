// SSL/TLS Certificate utilities for educational purposes

export interface Certificate {
  version: string;
  serialNumber: string;
  issuer: {
    commonName: string;
    organization: string;
    country: string;
  };
  subject: {
    commonName: string;
    organization: string;
    country: string;
  };
  validity: {
    notBefore: string;
    notAfter: string;
  };
  publicKey: {
    algorithm: string;
    keySize: number;
    key: string;
  };
  signature: {
    algorithm: string;
    value: string;
  };
  extensions: {
    subjectAltName: string[];
    keyUsage: string[];
    extendedKeyUsage: string[];
  };
}

// Generate a random hex string
function randomHex(length: number): string {
  const hex = '0123456789abcdef';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += hex[Math.floor(Math.random() * 16)];
  }
  return result;
}

// Format hex string with colons
function formatHex(hex: string, separator: string = ':', groupSize: number = 2): string {
  const groups = [];
  for (let i = 0; i < hex.length; i += groupSize) {
    groups.push(hex.slice(i, i + groupSize));
  }
  return groups.join(separator);
}

// Generate a demo RSA public key (simplified for educational purposes)
export function generatePublicKey(keySize: number = 2048): string {
  // In reality, this would be a proper RSA key generation
  // For demo purposes, we'll create a formatted hex string
  const hexLength = Math.floor(keySize / 4);
  const hex = randomHex(hexLength);
  return formatHex(hex, ':', 2);
}

// Generate a demo certificate signature
export function generateSignature(algorithm: string = 'sha256WithRSAEncryption'): string {
  // Generate a realistic-looking signature
  const hex = randomHex(512); // 256 bytes = 512 hex chars
  return formatHex(hex, ':', 2);
}

// Generate a demo serial number
export function generateSerialNumber(): string {
  const hex = randomHex(32); // 16 bytes
  return formatHex(hex, ':', 2);
}

// Create a demo SSL certificate
export function generateCertificate(
  domain: string,
  organization: string,
  country: string = 'US',
  validityDays: number = 365
): Certificate {
  const now = new Date();
  const notBefore = now.toISOString().split('T')[0];
  const notAfter = new Date(now.getTime() + validityDays * 24 * 60 * 60 * 1000)
    .toISOString()
    .split('T')[0];

  return {
    version: 'V3',
    serialNumber: generateSerialNumber(),
    issuer: {
      commonName: `${organization} Root CA`,
      organization: organization,
      country: country,
    },
    subject: {
      commonName: domain,
      organization: organization,
      country: country,
    },
    validity: {
      notBefore: notBefore,
      notAfter: notAfter,
    },
    publicKey: {
      algorithm: 'RSA',
      keySize: 2048,
      key: generatePublicKey(2048),
    },
    signature: {
      algorithm: 'sha256WithRSAEncryption',
      value: generateSignature(),
    },
    extensions: {
      subjectAltName: [domain, `www.${domain}`],
      keyUsage: ['Digital Signature', 'Key Encipherment'],
      extendedKeyUsage: ['TLS Web Server Authentication', 'TLS Web Client Authentication'],
    },
  };
}

// Simple encryption demo (Caesar cipher for educational purposes)
export function encryptMessage(message: string, shift: number = 3): string {
  return message
    .split('')
    .map((char) => {
      if (char.match(/[a-z]/i)) {
        const code = char.charCodeAt(0);
        const isUpperCase = code >= 65 && code <= 90;
        const base = isUpperCase ? 65 : 97;
        return String.fromCharCode(((code - base + shift) % 26) + base);
      }
      return char;
    })
    .join('');
}

// Simple decryption demo
export function decryptMessage(message: string, shift: number = 3): string {
  return encryptMessage(message, 26 - shift);
}

// Simulate symmetric key generation
export function generateSessionKey(): string {
  return randomHex(64); // 256-bit key
}

// Format certificate as PEM (simplified)
export function formatCertificatePEM(cert: Certificate): string {
  const certData = btoa(JSON.stringify(cert)); // Base64 encode
  const lines = certData.match(/.{1,64}/g) || []; // Split into 64-char lines
  
  return [
    '-----BEGIN CERTIFICATE-----',
    ...lines,
    '-----END CERTIFICATE-----',
  ].join('\n');
}

// Parse PEM format (simplified)
export function parseCertificatePEM(pem: string): Certificate | null {
  try {
    const base64 = pem
      .replace('-----BEGIN CERTIFICATE-----', '')
      .replace('-----END CERTIFICATE-----', '')
      .replace(/\s/g, '');
    
    const json = atob(base64);
    return JSON.parse(json) as Certificate;
  } catch (error) {
    console.error('Failed to parse certificate:', error);
    return null;
  }
}

// Verify certificate validity period
export function isCertificateValid(cert: Certificate): {
  valid: boolean;
  reason?: string;
} {
  const now = new Date();
  const notBefore = new Date(cert.validity.notBefore);
  const notAfter = new Date(cert.validity.notAfter);

  if (now < notBefore) {
    return { valid: false, reason: 'Certificate not yet valid' };
  }
  
  if (now > notAfter) {
    return { valid: false, reason: 'Certificate expired' };
  }

  return { valid: true };
}

// Get certificate expiry information
export function getCertificateExpiry(cert: Certificate): {
  daysRemaining: number;
  status: 'valid' | 'expiring-soon' | 'expired';
} {
  const now = new Date();
  const notAfter = new Date(cert.validity.notAfter);
  const daysRemaining = Math.ceil((notAfter.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

  let status: 'valid' | 'expiring-soon' | 'expired';
  if (daysRemaining < 0) {
    status = 'expired';
  } else if (daysRemaining <= 30) {
    status = 'expiring-soon';
  } else {
    status = 'valid';
  }

  return { daysRemaining, status };
}

import { generateKeyPairSync } from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { signToken } from './jwtUtils.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// 1. Generate RSA keys
const { privateKey, publicKey } = generateKeyPairSync('rsa', {
  modulusLength: 2048,
  publicKeyEncoding: {
    type: 'pkcs1',
    format: 'pem'
  },
  privateKeyEncoding: {
    type: 'pkcs1',
    format: 'pem'
  }
});

// 2. Ensure ./server/keys exists
const keysPath = path.join(__dirname, 'keys');
fs.mkdirSync(keysPath, { recursive: true });

// 3. Save to /server/keys/
fs.writeFileSync(path.join(keysPath, 'private.key'), privateKey);
fs.writeFileSync(path.join(keysPath, 'public.key'), publicKey);
console.log('✅ RSA key pair generated in /server/keys folder');

// 4. Generate JWT
const token = signToken({ role: 'admin' });
console.log('\n✅ JWT Token:\n');
console.log(token);

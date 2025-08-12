// server/jwtUtils.js
import fs from 'fs';
import path from 'path';
import jwt from 'jsonwebtoken';
import { fileURLToPath } from 'url';

// ✅ Define __dirname manually in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ Use absolute path to read the keys
const privateKey = fs.readFileSync(path.join(__dirname, 'keys', 'private.key'), 'utf8');
const publicKey = fs.readFileSync(path.join(__dirname, 'keys', 'public.key'), 'utf8');

export function signToken(payload) {
  return jwt.sign(payload, privateKey, {
    algorithm: 'RS256',
    expiresIn: '1h',
  });
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, publicKey, {
      algorithms: ['RS256'],
    });
  } catch (err) {
    console.error('JWT verification failed:', err.message);
    return null;
  }
}

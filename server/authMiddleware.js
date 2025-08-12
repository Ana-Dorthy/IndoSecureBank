import fs from 'fs';
import path from 'path';
import jwt from 'jsonwebtoken';

const publicKey = fs.readFileSync(path.join('server', 'keys', 'public.key'), 'utf8');

export function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    console.warn('🔒 No token provided or malformed Authorization header');
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const token = authHeader.split(' ')[1];
  console.log('🔐 JWT received:', token);

  try {
    const decoded = jwt.verify(token, publicKey, { algorithms: ['RS256'] });
    console.log('✅ Token verified:', decoded);
    req.user = decoded; // Save user info for access in routes
    next();
  } catch (err) {
    console.error('❌ Token verification failed:', err.message);
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

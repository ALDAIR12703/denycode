import { verifyToken } from '../utils/jwt.js';

export function authRequired(req, res, next) {
  const auth = req.headers.authorization || '';
  const parts = auth.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') {
    return res.status(401).json({ error: 'Token ausente ou inválido' });
  }
  try {
    const payload = verifyToken(parts[1]);
    req.user = {
      ...payload,
      id: payload.id ?? payload.userId,
      userId: payload.userId ?? payload.id,
    };
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Token inválido', details: err.message });
  }
}

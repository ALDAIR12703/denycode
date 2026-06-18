import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { body, validationResult } from 'express-validator';
import { db, get, run } from '../db.js';
import { signToken } from '../utils/jwt.js';
import { authRequired } from '../middleware/auth.js';

const router = Router();

const registerValidators = [
  body('name').isString().trim().isLength({ min: 2 }).withMessage('Nome é obrigatório.'),
  body('email').isEmail().normalizeEmail().withMessage('Email inválido.'),
  body('password').isString().isLength({ min: 6 }).withMessage('Senha deve ter ao menos 6 caracteres.'),
];

router.post('/register', registerValidators, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const { name, email, password } = req.body;
  try {
    const existing = await get(db, 'SELECT id FROM users WHERE email = ?', [email]);
    if (existing) return res.status(409).json({ error: 'Email já cadastrado' });
    const password_hash = await bcrypt.hash(password, 10);
    const result = await run(db, 'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)', [name, email, password_hash]);
    const user = { id: result.id, name, email };
    const token = signToken(user);
    res.status(201).json({ user, token });
  } catch (err) {
    res.status(500).json({ error: 'Falha ao registrar', details: err.message });
  }
});

const loginValidators = [
  body('email').isEmail().normalizeEmail().withMessage('Email inválido.'),
  body('password').isString().isLength({ min: 6 }).withMessage('Senha inválida.'),
];

router.post('/login', loginValidators, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const { email, password } = req.body;
  try {
    const userRow = await get(db, 'SELECT id, name, email, password_hash FROM users WHERE email = ?', [email]);
    if (!userRow) return res.status(401).json({ error: 'Credenciais inválidas' });
    const ok = await bcrypt.compare(password, userRow.password_hash);
    if (!ok) return res.status(401).json({ error: 'Credenciais inválidas' });
    const user = { id: userRow.id, name: userRow.name, email: userRow.email };
    const token = signToken(user);
    res.json({ user, token });
  } catch (err) {
    res.status(500).json({ error: 'Falha ao autenticar', details: err.message });
  }
});

router.get('/users', authRequired, async (req, res) => {
  try {
    const rows = await db.all(
      `SELECT id, name, email
         FROM users
        WHERE id <> ?
        ORDER BY created_at DESC, id DESC`,
      [req.user.id]
    );

    res.json({ users: rows });
  } catch (err) {
    res.status(500).json({ error: 'Falha ao listar usuarios', details: err.message });
  }
});

export default router;

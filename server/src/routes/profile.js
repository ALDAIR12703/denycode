import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { db, get, run } from '../db.js';

const router = Router();

// Get my profile (auth)
router.get('/me', authRequired, async (req, res) => {
  try {
    const row = await get(
      db,
      `SELECT u.id as user_id, u.name, u.email,
              p.company, p.status, p.skills, p.avatar_url, p.banner_url, p.updated_at
         FROM users u
         LEFT JOIN profiles p ON p.user_id = u.id
        WHERE u.id = ?`,
      [req.user.id]
    );
    if (!row) return res.status(404).json({ error: 'Usuário não encontrado' });
    const profile = {
      user_id: row.user_id,
      name: row.name,
      email: row.email,
      company: row.company || '',
      status: row.status || 'desempregado',
      skills: (() => { try { return JSON.parse(row.skills || '[]'); } catch { return []; } })(),
      avatar_url: row.avatar_url || '',
      banner_url: row.banner_url || '',
      updated_at: row.updated_at || null,
    };
    res.json({ profile });
  } catch (err) {
    res.status(500).json({ error: 'Falha ao carregar perfil', details: err.message });
  }
});

// Upsert my profile (auth)
router.put('/', authRequired, async (req, res) => {
  const { company = '', status = 'desempregado', skills = [], avatar_url = '', banner_url = '' } = req.body || {};
  try {
    const exists = await get(db, 'SELECT user_id FROM profiles WHERE user_id = ?', [req.user.id]);
    const skillsJson = JSON.stringify(Array.isArray(skills) ? skills : []);
    if (exists) {
      await run(
        db,
        `UPDATE profiles
            SET company = ?, status = ?, skills = ?, avatar_url = ?, banner_url = ?, updated_at = datetime('now')
          WHERE user_id = ?`,
        [company, status, skillsJson, avatar_url, banner_url, req.user.id]
      );
    } else {
      await run(
        db,
        `INSERT INTO profiles (user_id, company, status, skills, avatar_url, banner_url)
              VALUES (?, ?, ?, ?, ?, ?)`,
        [req.user.id, company, status, skillsJson, avatar_url, banner_url]
      );
    }
    const row = await get(
      db,
      `SELECT u.id as user_id, u.name, u.email,
              p.company, p.status, p.skills, p.avatar_url, p.banner_url, p.updated_at
         FROM users u
         JOIN profiles p ON p.user_id = u.id
        WHERE u.id = ?`,
      [req.user.id]
    );
    const profile = {
      user_id: row.user_id,
      name: row.name,
      email: row.email,
      company: row.company || '',
      status: row.status || 'desempregado',
      skills: (() => { try { return JSON.parse(row.skills || '[]'); } catch { return []; } })(),
      avatar_url: row.avatar_url || '',
      banner_url: row.banner_url || '',
      updated_at: row.updated_at || null,
    };
    res.json({ profile });
  } catch (err) {
    res.status(500).json({ error: 'Falha ao salvar perfil', details: err.message });
  }
});

export default router;

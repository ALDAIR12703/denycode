import { Router } from 'express';
import { db, all, get, run } from '../db.js';

const router = Router();

// List all items
router.get('/', async (req, res) => {
  try {
    const rows = await all(db, 'SELECT * FROM items ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch items', details: err.message });
  }
});

// Get a single item by id
router.get('/:id', async (req, res) => {
  try {
    const row = await get(db, 'SELECT * FROM items WHERE id = ?', [req.params.id]);
    if (!row) return res.status(404).json({ error: 'Item not found' });
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch item', details: err.message });
  }
});

// Create a new item
router.post('/', async (req, res) => {
  const { name, description = '' } = req.body || {};
  if (!name) return res.status(400).json({ error: 'Name is required' });
  try {
    const result = await run(db, 'INSERT INTO items (name, description) VALUES (?, ?)', [name, description]);
    const created = await get(db, 'SELECT * FROM items WHERE id = ?', [result.id]);
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create item', details: err.message });
  }
});

// Update an item
router.put('/:id', async (req, res) => {
  const { name, description } = req.body || {};
  if (!name) return res.status(400).json({ error: 'Name is required' });
  try {
    const existing = await get(db, 'SELECT * FROM items WHERE id = ?', [req.params.id]);
    if (!existing) return res.status(404).json({ error: 'Item not found' });
    await run(db, 'UPDATE items SET name = ?, description = ? WHERE id = ?', [name, description ?? '', req.params.id]);
    const updated = await get(db, 'SELECT * FROM items WHERE id = ?', [req.params.id]);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update item', details: err.message });
  }
});

// Delete an item
router.delete('/:id', async (req, res) => {
  try {
    const existing = await get(db, 'SELECT * FROM items WHERE id = ?', [req.params.id]);
    if (!existing) return res.status(404).json({ error: 'Item not found' });
    await run(db, 'DELETE FROM items WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete item', details: err.message });
  }
});

export default router;

import { Router } from 'express';
import { all, db, get, run } from '../db.js';
import { authRequired } from '../middleware/auth.js';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const router = Router();

// Configuração de upload (multer) - robusto em Windows/Linux
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const UPLOAD_DIR = process.env.UPLOAD_DIR || path.resolve(__dirname, '..', '..', 'uploads');
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname) || '';
    cb(null, unique + ext);
  },
});
const upload = multer({ 
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB
  }
});

// Helpers
const isImage = (m) => /^image\//.test(m || '');
const isVideo = (m) => /^video\//.test(m || '');

// Ping da rota de posts para verificar montagem
router.get('/', (req, res) => {
  res.json({ ok: true, message: 'posts router mounted' });
});

// Feed com mídias
router.get('/feed', authRequired, async (req, res) => {
  try {
    const rows = await all(
      db,
      `SELECT p.id, p.content, p.video_url, p.media_url, p.file_url, p.likes, p.comments_count, p.shares_count, p.created_at,
              u.id as user_id, u.name as user_name, u.email as user_email
         FROM posts p JOIN users u ON u.id = p.user_id 
         ORDER BY p.created_at DESC LIMIT 50`
    );
    
    // Para cada post, buscar todas as mídias
    const posts = await Promise.all(rows.map(async (r) => {
      const mediaRows = await all(
        db,
        'SELECT media_url, media_type FROM post_media WHERE post_id = ? ORDER BY id ASC',
        [r.id]
      );
      
      return {
        id: r.id,
        content: r.content,
        video_url: r.video_url,
        media_url: r.media_url, // Primeira mídia (compatibilidade)
        file_url: r.file_url,
        media: mediaRows, // Todas as mídias
        likes: r.likes,
        comments_count: r.comments_count,
        shares_count: r.shares_count,
        created_at: r.created_at,
        author: { id: r.user_id, name: r.user_name, email: r.user_email },
      };
    }));
    
    res.json({ posts });
  } catch (err) {
    res.status(500).json({ error: 'Falha ao carregar feed', details: err.message });
  }
});

// Criar novo post (auth) com upload opcional
router.post('/', authRequired, upload.array('files', 10), async (req, res) => {
  const { content = '', video_url = '' } = req.body || {};
  const files = req.files || [];
  let media_url = '';
  let file_url = '';
  try {
    // Inserir o post
    const result = await run(
      db,
      'INSERT INTO posts (user_id, content, video_url, media_url, file_url) VALUES (?, ?, ?, ?, ?)',
      [req.user.id, content, video_url, media_url, file_url]
    );
    const postId = result.id;
    
    // Salvar todas as mídias na tabela post_media
    if (files.length > 0) {
      for (const file of files) {
        const publicPath = `/uploads/${file.filename}`;
        const mediaType = isImage(file.mimetype) ? 'image' : isVideo(file.mimetype) ? 'video' : 'document';
        
        await run(
          db,
          'INSERT INTO post_media (post_id, media_url, media_type) VALUES (?, ?, ?)',
          [postId, publicPath, mediaType]
        );
        
        // Primeira imagem/vídeo também vai para a tabela posts (compatibilidade)
        if (!media_url && (mediaType === 'image' || mediaType === 'video')) {
          media_url = publicPath;
          await run(
            db,
            'UPDATE posts SET media_url = ? WHERE id = ?',
            [media_url, postId]
          );
        }
      }
    }
    const row = await get(
      db,
      `SELECT p.id, p.content, p.video_url, p.media_url, p.file_url, p.likes, p.comments_count, p.shares_count, p.created_at,
              u.id as user_id, u.name as user_name, u.email as user_email
         FROM posts p JOIN users u ON u.id = p.user_id WHERE p.id = ?`,
      [result.id]
    );
    const post = {
      id: row.id,
      content: row.content,
      video_url: row.video_url,
      media_url: row.media_url,
      file_url: row.file_url,
      likes: row.likes,
      comments_count: row.comments_count,
      shares_count: row.shares_count,
      created_at: row.created_at,
      author: { id: row.user_id, name: row.user_name, email: row.user_email },
    };
    res.status(201).json({ post });
  } catch (err) {
    res.status(500).json({ error: 'Falha ao publicar', details: err.message });
  }
});

// Curtir (like)
router.post('/:id/like', authRequired, async (req, res) => {
  try {
    const post = await get(db, 'SELECT id, likes FROM posts WHERE id = ?', [req.params.id]);
    if (!post) return res.status(404).json({ error: 'Post não encontrado' });
    await run(db, 'UPDATE posts SET likes = likes + 1 WHERE id = ?', [req.params.id]);
    const updated = await get(db, 'SELECT id, likes FROM posts WHERE id = ?', [req.params.id]);
    res.json({ id: updated.id, likes: updated.likes });
  } catch (err) {
    res.status(500).json({ error: 'Falha ao curtir', details: err.message });
  }
});

// Listar comentários de um post
router.get('/:id/comments', async (req, res) => {
  try {
    const post = await get(db, 'SELECT id FROM posts WHERE id = ?', [req.params.id]);
    if (!post) return res.status(404).json({ error: 'Post não encontrado' });
    const rows = await all(
      db,
      `SELECT c.id, c.content, c.created_at, u.id as user_id, u.name as user_name
         FROM comments c JOIN users u ON u.id = c.user_id
        WHERE c.post_id = ?
        ORDER BY datetime(c.created_at) DESC`,
      [req.params.id]
    );
    const comments = rows.map(r => ({ id: r.id, content: r.content, created_at: r.created_at, author: { id: r.user_id, name: r.user_name } }));
    res.json({ comments });
  } catch (err) {
    res.status(500).json({ error: 'Falha ao listar comentários', details: err.message });
  }
});

// Criar comentário
router.post('/:id/comments', authRequired, upload.single('file'), async (req, res) => {
  const { content = '' } = req.body || {};
  const file = req.file;
  let media_url = '';
  let file_url = '';
  try {
    if (file) {
      const publicPath = `/uploads/${file.filename}`;
      // imagens/vídeos caem em media_url; demais em file_url
      if (isImage(file.mimetype) || isVideo(file.mimetype)) media_url = publicPath;
      else file_url = publicPath;
    }
    const post = await get(db, 'SELECT id FROM posts WHERE id = ?', [req.params.id]);
    if (!post) return res.status(404).json({ error: 'Post não encontrado' });
    const result = await run(db, 'INSERT INTO comments (post_id, user_id, content, media_url, file_url) VALUES (?, ?, ?, ?, ?)', [req.params.id, req.user.id, content, media_url, file_url]);
    await run(db, 'UPDATE posts SET comments_count = comments_count + 1 WHERE id = ?', [req.params.id]);
    const row = await get(db, 'SELECT id, content, created_at, media_url, file_url FROM comments WHERE id = ?', [result.id]);
    res.status(201).json({ comment: { id: row.id, content: row.content, created_at: row.created_at, media_url: row.media_url, file_url: row.file_url, author: { id: req.user.id, name: req.user.name } } });
  } catch (err) {
    res.status(500).json({ error: 'Falha ao comentar', details: err.message });
  }
});

// Excluir comentário (somente autor)
router.delete('/:postId/comments/:commentId', authRequired, async (req, res) => {
  const { postId, commentId } = req.params;
  try {
    const comment = await get(
      db,
      'SELECT id, post_id, user_id FROM comments WHERE id = ?',
      [commentId]
    );
    if (!comment || String(comment.post_id) !== String(postId)) {
      return res.status(404).json({ error: 'Comentário não encontrado' });
    }
    if (comment.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Não autorizado a excluir este comentário' });
    }
    await run(db, 'DELETE FROM comments WHERE id = ?', [commentId]);
    await run(
      db,
      'UPDATE posts SET comments_count = CASE WHEN comments_count > 0 THEN comments_count - 1 ELSE 0 END WHERE id = ?',
      [postId]
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Falha ao excluir comentário', details: err.message });
  }
});

// Registrar compartilhamento
router.post('/:id/share', authRequired, async (req, res) => {
  try {
    const post = await get(db, 'SELECT id FROM posts WHERE id = ?', [req.params.id]);
    if (!post) return res.status(404).json({ error: 'Post não encontrado' });
    await run(db, 'UPDATE posts SET shares_count = shares_count + 1 WHERE id = ?', [req.params.id]);
    const updated = await get(db, 'SELECT id, shares_count FROM posts WHERE id = ?', [req.params.id]);
    res.json({ id: updated.id, shares_count: updated.shares_count });
  } catch (err) {
    res.status(500).json({ error: 'Falha ao compartilhar', details: err.message });
  }
});

// Excluir post (somente autor)
router.delete('/:id', authRequired, async (req, res) => {
  try {
    const post = await get(
      db,
      'SELECT id, user_id FROM posts WHERE id = ?',
      [req.params.id]
    );
    if (!post) {
      return res.status(404).json({ error: 'Post não encontrado' });
    }
    if (post.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Não autorizado a excluir este post' });
    }
    await run(db, 'DELETE FROM comments WHERE post_id = ?', [req.params.id]);
    await run(db, 'DELETE FROM posts WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Falha ao excluir post', details: err.message });
  }
});

export default router;

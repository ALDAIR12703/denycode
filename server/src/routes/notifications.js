import express from 'express';
import { authRequired } from '../middleware/auth.js';
import { getNotifications, getUnreadCount } from '../controllers/notificationsController.js';

const router = express.Router();

// Rota para obter notificações do usuário
router.get('/', authRequired, getNotifications);

// Rota para obter contagem de notificações não lidas
router.get('/unread-count', authRequired, getUnreadCount);

export default router;

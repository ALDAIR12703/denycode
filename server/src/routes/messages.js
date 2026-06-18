import express from 'express';
import { authRequired } from '../middleware/auth.js';
import { getConversations, getMessages, sendMessage } from '../controllers/messagesController.js';

const router = express.Router();

// Rota para listar conversas do usuário
router.get('/conversations', authRequired, getConversations);

// Rota para buscar mensagens de uma conversa
router.get('/conversations/:conversationId', authRequired, getMessages);

// Rota para enviar mensagem
router.post('/conversations/:conversationId', authRequired, sendMessage);

export default router;

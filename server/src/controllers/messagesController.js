import { db } from '../db.js';

export const getConversations = async (req, res) => {
  try {
    const { userId } = req.user;
    
    // Buscar conversas do usuário
    const conversations = await db.all(
      `SELECT 
        c.id,
        c.last_message as lastMessage,
        c.updated_at as updatedAt,
        u.id as userId,
        u.name as userName,
        u.avatar,
        (SELECT COUNT(*) FROM messages m WHERE m.conversation_id = c.id AND m.sender_id != ? AND m.is_read = 0) as unreadCount
      FROM conversations c
      JOIN conversation_participants cp1 ON c.id = cp1.conversation_id
      JOIN conversation_participants cp2 ON c.id = cp2.conversation_id AND cp2.user_id != ?
      JOIN users u ON u.id = cp2.user_id
      WHERE cp1.user_id = ?
      ORDER BY c.updated_at DESC`,
      [userId, userId, userId]
    );

    res.json(conversations);
  } catch (error) {
    console.error('Error fetching conversations:', error);
    res.status(500).json({ error: 'Erro ao buscar conversas' });
  }
};

export const getMessages = async (req, res) => {
  try {
    const { conversationId } = req.params;
    const { userId } = req.user;

    // Verificar se o usuário pertence à conversa
    const isParticipant = await db.get(
      'SELECT 1 FROM conversation_participants WHERE conversation_id = ? AND user_id = ?',
      [conversationId, userId]
    );

    if (!isParticipant) {
      return res.status(403).json({ error: 'Acesso não autorizado' });
    }

    // Buscar mensagens da conversa
    const messages = await db.all(
      `SELECT 
        m.id,
        m.content,
        m.sender_id as senderId,
        u.name as senderName,
        u.avatar as senderAvatar,
        m.is_read as isRead,
        m.created_at as createdAt
      FROM messages m
      JOIN users u ON m.sender_id = u.id
      WHERE m.conversation_id = ?
      ORDER BY m.created_at ASC`,
      [conversationId]
    );

    // Marcar mensagens como lidas
    await db.run(
      'UPDATE messages SET is_read = 1 WHERE conversation_id = ? AND sender_id != ? AND is_read = 0',
      [conversationId, userId]
    );

    res.json(messages);
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({ error: 'Erro ao buscar mensagens' });
  }
};

export const sendMessage = async (req, res) => {
  try {
    const { conversationId } = req.params;
    const { content } = req.body;
    const { userId } = req.user;

    // Verificar se o usuário pertence à conversa
    const isParticipant = await db.get(
      'SELECT 1 FROM conversation_participants WHERE conversation_id = ? AND user_id = ?',
      [conversationId, userId]
    );

    if (!isParticipant) {
      return res.status(403).json({ error: 'Acesso não autorizado' });
    }

    // Inserir mensagem
    const result = await db.run(
      'INSERT INTO messages (conversation_id, sender_id, content) VALUES (?, ?, ?)',
      [conversationId, userId, content]
    );

    // Atualizar última mensagem da conversa
    await db.run(
      'UPDATE conversations SET last_message = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [content, conversationId]
    );

    // Buscar participantes para notificação
    const participants = await db.all(
      'SELECT user_id as userId FROM conversation_participants WHERE conversation_id = ? AND user_id != ?',
      [conversationId, userId]
    );

    // Criar notificações para os participantes
    for (const p of participants) {
      await db.run(
        'INSERT INTO notifications (user_id, type, message, reference_id) VALUES (?, ?, ?, ?)',
        [p.userId, 'message', 'Nova mensagem recebida', conversationId]
      );
    }

    res.status(201).json({ id: result.lastID, content, senderId: userId, createdAt: new Date().toISOString() });
  } catch (error) {
    console.error('Error sending message:', error);
    res.status(500).json({ error: 'Erro ao enviar mensagem' });
  }
};

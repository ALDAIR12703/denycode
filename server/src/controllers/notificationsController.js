import { db } from '../db.js';

export const getNotifications = async (req, res) => {
  try {
    const { userId } = req.user;
    
    // Buscar notificações não lidas
    const notifications = await db.all(
      `SELECT 
        id, 
        type, 
        message, 
        is_read as isRead, 
        created_at as createdAt,
        reference_id as referenceId
      FROM notifications 
      WHERE user_id = ? 
      ORDER BY created_at DESC 
      LIMIT 50`,
      [userId]
    );

    // Marcar notificações como lidas
    await db.run(
      'UPDATE notifications SET is_read = 1 WHERE user_id = ? AND is_read = 0',
      [userId]
    );

    res.json(notifications);
  } catch (error) {
    console.error('Error fetching notifications:', error);
    res.status(500).json({ error: 'Erro ao buscar notificações' });
  }
};

export const getUnreadCount = async (req, res) => {
  try {
    const { userId } = req.user;
    
    const result = await db.get(
      'SELECT COUNT(*) as count FROM notifications WHERE user_id = ? AND is_read = 0',
      [userId]
    );

    res.json({ count: result?.count || 0 });
  } catch (error) {
    console.error('Error counting unread notifications:', error);
    res.status(500).json({ error: 'Erro ao contar notificações não lidas' });
  }
};

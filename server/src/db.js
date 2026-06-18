import mysql from 'mysql2/promise';

const DB_HOST = process.env.DB_HOST || '127.0.0.1';
const DB_PORT = Number(process.env.DB_PORT || 3306);
const DB_USER = process.env.DB_USER || 'root';
const DB_PASSWORD = process.env.DB_PASSWORD || '';
const DB_NAME = process.env.DB_NAME || 'dannycode';
const DB_CONNECTION_LIMIT = Number(process.env.DB_CONNECTION_LIMIT || 10);

let pool;

function getPool() {
  if (!pool) {
    throw new Error('Banco MySQL não inicializado. Execute initDb() antes de usar o db.');
  }

  return pool;
}

async function createDatabaseIfNeeded() {
  const connection = await mysql.createConnection({
    host: DB_HOST,
    port: DB_PORT,
    user: DB_USER,
    password: DB_PASSWORD,
  });

  try {
    await connection.query(
      `CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    );
  } finally {
    await connection.end();
  }
}

async function queryRows(sql, params = []) {
  const [rows] = await getPool().query(sql, params);
  return Array.isArray(rows) ? rows : [];
}

export const db = {
  async all(sql, params = []) {
    return queryRows(sql, params);
  },

  async get(sql, params = []) {
    const rows = await queryRows(sql, params);
    return rows[0];
  },

  async run(sql, params = []) {
    const [result] = await getPool().execute(sql, params);
    return {
      id: result.insertId || 0,
      lastID: result.insertId || 0,
      changes: result.affectedRows || 0,
    };
  },

  async close() {
    if (pool) {
      await pool.end();
      pool = null;
    }
  },
};

export async function run(_db, sql, params = []) {
  return db.run(sql, params);
}

export async function get(_db, sql, params = []) {
  return db.get(sql, params);
}

export async function all(_db, sql, params = []) {
  return db.all(sql, params);
}

async function columnExists(table, column) {
  const row = await db.get(
    `SELECT 1 AS found
       FROM INFORMATION_SCHEMA.COLUMNS
      WHERE TABLE_SCHEMA = ?
        AND TABLE_NAME = ?
        AND COLUMN_NAME = ?
      LIMIT 1`,
    [DB_NAME, table, column]
  );

  return Boolean(row);
}

export async function ensureColumn(table, column, definition) {
  const exists = await columnExists(table, column);
  if (!exists) {
    await db.run(`ALTER TABLE \`${table}\` ADD COLUMN \`${column}\` ${definition}`);
  }
}

async function ensureSchema() {
  await db.run(
    `CREATE TABLE IF NOT EXISTS items (
      id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
      name VARCHAR(255) NOT NULL,
      description TEXT NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`
  );

  await db.run(
    `CREATE TABLE IF NOT EXISTS users (
      id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      avatar VARCHAR(255) NOT NULL DEFAULT '',
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (id),
      UNIQUE KEY users_email_unique (email)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`
  );

  await db.run(
    `CREATE TABLE IF NOT EXISTS posts (
      id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
      user_id BIGINT UNSIGNED NOT NULL,
      content TEXT NOT NULL,
      video_url VARCHAR(255) NOT NULL DEFAULT '',
      media_url VARCHAR(255) NOT NULL DEFAULT '',
      file_url VARCHAR(255) NOT NULL DEFAULT '',
      likes INT NOT NULL DEFAULT 0,
      comments_count INT NOT NULL DEFAULT 0,
      shares_count INT NOT NULL DEFAULT 0,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (id),
      KEY posts_user_id_idx (user_id),
      CONSTRAINT posts_user_fk FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`
  );

  await db.run(
    `CREATE TABLE IF NOT EXISTS post_media (
      id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
      post_id BIGINT UNSIGNED NOT NULL,
      media_url VARCHAR(255) NOT NULL,
      media_type VARCHAR(50) NOT NULL DEFAULT 'image',
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (id),
      KEY post_media_post_id_idx (post_id),
      CONSTRAINT post_media_post_fk FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`
  );

  await db.run(
    `CREATE TABLE IF NOT EXISTS profiles (
      user_id BIGINT UNSIGNED NOT NULL,
      company VARCHAR(255) NOT NULL DEFAULT '',
      status VARCHAR(100) NOT NULL DEFAULT 'desempregado',
      skills LONGTEXT NOT NULL,
      avatar_url VARCHAR(255) NOT NULL DEFAULT '',
      banner_url VARCHAR(255) NOT NULL DEFAULT '',
      updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      PRIMARY KEY (user_id),
      CONSTRAINT profiles_user_fk FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`
  );

  await db.run(
    `CREATE TABLE IF NOT EXISTS comments (
      id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
      post_id BIGINT UNSIGNED NOT NULL,
      user_id BIGINT UNSIGNED NOT NULL,
      content TEXT NOT NULL,
      media_url VARCHAR(255) NOT NULL DEFAULT '',
      file_url VARCHAR(255) NOT NULL DEFAULT '',
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (id),
      KEY comments_post_id_idx (post_id),
      KEY comments_user_id_idx (user_id),
      CONSTRAINT comments_post_fk FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
      CONSTRAINT comments_user_fk FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`
  );

  await db.run(
    `CREATE TABLE IF NOT EXISTS notifications (
      id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
      user_id BIGINT UNSIGNED NOT NULL,
      type VARCHAR(50) NOT NULL,
      message TEXT NOT NULL,
      is_read TINYINT(1) NOT NULL DEFAULT 0,
      reference_id BIGINT UNSIGNED NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (id),
      KEY notifications_user_id_idx (user_id),
      CONSTRAINT notifications_user_fk FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`
  );

  await db.run(
    `CREATE TABLE IF NOT EXISTS conversations (
      id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
      last_message TEXT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      PRIMARY KEY (id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`
  );

  await db.run(
    `CREATE TABLE IF NOT EXISTS conversation_participants (
      conversation_id BIGINT UNSIGNED NOT NULL,
      user_id BIGINT UNSIGNED NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (conversation_id, user_id),
      KEY conversation_participants_user_id_idx (user_id),
      CONSTRAINT conversation_participants_conversation_fk FOREIGN KEY (conversation_id) REFERENCES conversations(id) ON DELETE CASCADE,
      CONSTRAINT conversation_participants_user_fk FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`
  );

  await db.run(
    `CREATE TABLE IF NOT EXISTS messages (
      id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
      conversation_id BIGINT UNSIGNED NOT NULL,
      sender_id BIGINT UNSIGNED NOT NULL,
      content TEXT NOT NULL,
      is_read TINYINT(1) NOT NULL DEFAULT 0,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (id),
      KEY messages_conversation_id_idx (conversation_id),
      KEY messages_sender_id_idx (sender_id),
      CONSTRAINT messages_conversation_fk FOREIGN KEY (conversation_id) REFERENCES conversations(id) ON DELETE CASCADE,
      CONSTRAINT messages_sender_fk FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`
  );

  await ensureColumn('profiles', 'skills', `LONGTEXT NOT NULL`);
  await ensureColumn('posts', 'media_url', `VARCHAR(255) NOT NULL DEFAULT ''`);
  await ensureColumn('posts', 'file_url', `VARCHAR(255) NOT NULL DEFAULT ''`);
  await ensureColumn('posts', 'comments_count', `INT NOT NULL DEFAULT 0`);
  await ensureColumn('posts', 'shares_count', `INT NOT NULL DEFAULT 0`);
  await ensureColumn('comments', 'media_url', `VARCHAR(255) NOT NULL DEFAULT ''`);
  await ensureColumn('comments', 'file_url', `VARCHAR(255) NOT NULL DEFAULT ''`);
  await ensureColumn('users', 'avatar', `VARCHAR(255) NOT NULL DEFAULT ''`);
}

export async function initDb() {
  await createDatabaseIfNeeded();

  pool = mysql.createPool({
    host: DB_HOST,
    port: DB_PORT,
    user: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME,
    waitForConnections: true,
    connectionLimit: DB_CONNECTION_LIMIT,
    queueLimit: 0,
    charset: 'utf8mb4',
  });

  await ensureSchema();
}

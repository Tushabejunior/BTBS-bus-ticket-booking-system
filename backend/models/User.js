const db = require('../config/db');

const User = {
  async findByUsername(username) {
    const [rows] = await db.query('SELECT * FROM users WHERE username = ?', [username]);
    return rows[0] || null;
  },

  async findByCredentials(username, password) {
    const [rows] = await db.query(
      'SELECT * FROM users WHERE username = ? AND password = ?',
      [username, password]
    );
    return rows[0] || null;
  },

  async create(username, password) {
    const [result] = await db.query(
      'INSERT INTO users (username, password) VALUES (?, ?)',
      [username, password]
    );
    return { id: result.insertId, username };
  },
};

module.exports = User;

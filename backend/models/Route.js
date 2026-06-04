const db = require('../config/db');

const Route = {
  async findAll() {
    const [rows] = await db.query('SELECT * FROM routes ORDER BY created_at DESC');
    return rows;
  },

  async findById(id) {
    const [rows] = await db.query('SELECT * FROM routes WHERE id = ?', [id]);
    return rows[0] || null;
  },

  async create({ routeId, origin, destination, distance, estimatedDuration }) {
    const [result] = await db.query(
      `INSERT INTO routes (routeId, origin, destination, distance, estimatedDuration)
       VALUES (?, ?, ?, ?, ?)`,
      [routeId, origin, destination, distance, estimatedDuration]
    );
    return this.findById(result.insertId);
  },

  async update(id, fields) {
    const allowed = ['routeId', 'origin', 'destination', 'distance', 'estimatedDuration'];
    const updates = [];
    const values  = [];

    for (const key of allowed) {
      if (fields[key] !== undefined) {
        updates.push(`${key} = ?`);
        values.push(fields[key]);
      }
    }

    if (updates.length === 0) return this.findById(id);

    values.push(id);
    await db.query(`UPDATE routes SET ${updates.join(', ')} WHERE id = ?`, values);
    return this.findById(id);
  },

  async remove(id) {
    await db.query('DELETE FROM routes WHERE id = ?', [id]);
  },
};

module.exports = Route;

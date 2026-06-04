const db = require('../config/db');

const Passenger = {
  async findAll() {
    const [rows] = await db.query('SELECT * FROM passengers ORDER BY created_at DESC');
    return rows;
  },

  async findById(id) {
    const [rows] = await db.query('SELECT * FROM passengers WHERE id = ?', [id]);
    return rows[0] || null;
  },

  async create({ passengerId, firstName, lastName, idNumber, telephone, gender }) {
    const [result] = await db.query(
      `INSERT INTO passengers (passengerId, firstName, lastName, idNumber, telephone, gender)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [passengerId, firstName, lastName, idNumber, telephone, gender]
    );
    return this.findById(result.insertId);
  },

  async update(id, fields) {
    const allowed = ['passengerId', 'firstName', 'lastName', 'idNumber', 'telephone', 'gender'];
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
    await db.query(`UPDATE passengers SET ${updates.join(', ')} WHERE id = ?`, values);
    return this.findById(id);
  },

  async remove(id) {
    await db.query('DELETE FROM passengers WHERE id = ?', [id]);
  },
};

module.exports = Passenger;

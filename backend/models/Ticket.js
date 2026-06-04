const db = require('../config/db');

const Ticket = {
  // JOIN passengers + routes to replicate Mongoose .populate()
  async findAll() {
    const [rows] = await db.query(`
      SELECT
        t.*,
        p.passengerId AS p_passengerId, p.firstName, p.lastName,
        p.idNumber, p.telephone, p.gender,
        r.routeId AS r_routeId, r.origin, r.destination,
        r.distance, r.estimatedDuration
      FROM tickets t
      JOIN passengers p ON t.passengerId = p.id
      JOIN routes     r ON t.routeId     = r.id
      ORDER BY t.created_at DESC
    `);
    return rows.map(formatTicket);
  },

  async findById(id) {
    const [rows] = await db.query(`
      SELECT
        t.*,
        p.passengerId AS p_passengerId, p.firstName, p.lastName,
        p.idNumber, p.telephone, p.gender,
        r.routeId AS r_routeId, r.origin, r.destination,
        r.distance, r.estimatedDuration
      FROM tickets t
      JOIN passengers p ON t.passengerId = p.id
      JOIN routes     r ON t.routeId     = r.id
      WHERE t.id = ?
    `, [id]);
    return rows[0] ? formatTicket(rows[0]) : null;
  },

  async create({ ticketId, seatNumber, travelDate, ticketPrice, paymentStatus, passengerId, routeId }) {
    const [result] = await db.query(
      `INSERT INTO tickets (ticketId, seatNumber, travelDate, ticketPrice, paymentStatus, passengerId, routeId)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [ticketId, seatNumber, travelDate, ticketPrice, paymentStatus, passengerId, routeId]
    );
    return this.findById(result.insertId);
  },

  async update(id, fields) {
    const allowed = ['ticketId', 'seatNumber', 'travelDate', 'ticketPrice', 'paymentStatus', 'passengerId', 'routeId'];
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
    await db.query(`UPDATE tickets SET ${updates.join(', ')} WHERE id = ?`, values);
    return this.findById(id);
  },

  async remove(id) {
    await db.query('DELETE FROM tickets WHERE id = ?', [id]);
  },
};

// Shape the flat JOIN row into a nested object matching the Mongoose populate output
function formatTicket(row) {
  return {
    id:            row.id,
    ticketId:      row.ticketId,
    seatNumber:    row.seatNumber,
    travelDate:    row.travelDate,
    ticketPrice:   row.ticketPrice,
    paymentStatus: row.paymentStatus,
    created_at:    row.created_at,
    updated_at:    row.updated_at,
    passengerId: {
      id:          row.passengerId,
      passengerId: row.p_passengerId,
      firstName:   row.firstName,
      lastName:    row.lastName,
      idNumber:    row.idNumber,
      telephone:   row.telephone,
      gender:      row.gender,
    },
    routeId: {
      id:                row.routeId,
      routeId:           row.r_routeId,
      origin:            row.origin,
      destination:       row.destination,
      distance:          row.distance,
      estimatedDuration: row.estimatedDuration,
    },
  };
}

module.exports = Ticket;

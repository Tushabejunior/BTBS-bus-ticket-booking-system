const express   = require('express');
const router    = express.Router();
const Passenger = require('../models/Passenger');

// Middleware to load a passenger by :id
async function loadPassenger(req, res, next) {
  const passenger = await Passenger.findById(req.params.id).catch(() => null);
  if (!passenger) return res.status(404).json({ message: 'Passenger not found' });
  res.passenger = passenger;
  next();
}

// GET all
router.get('/', async (req, res) => {
  try {
    res.json(await Passenger.findAll());
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET one
router.get('/:id', loadPassenger, (req, res) => {
  res.json(res.passenger);
});

// POST create
router.post('/', async (req, res) => {
  try {
    const passenger = await Passenger.create(req.body);
    res.status(201).json(passenger);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT update
router.put('/:id', loadPassenger, async (req, res) => {
  try {
    const updated = await Passenger.update(req.params.id, req.body);
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE
router.delete('/:id', loadPassenger, async (req, res) => {
  try {
    await Passenger.remove(req.params.id);
    res.json({ message: 'Passenger deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

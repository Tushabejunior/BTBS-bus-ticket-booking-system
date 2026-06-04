const express = require('express');
const router  = express.Router();
const Route   = require('../models/Route');

async function loadRoute(req, res, next) {
  const route = await Route.findById(req.params.id).catch(() => null);
  if (!route) return res.status(404).json({ message: 'Route not found' });
  res.route = route;
  next();
}

router.get('/', async (req, res) => {
  try {
    res.json(await Route.findAll());
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:id', loadRoute, (req, res) => {
  res.json(res.route);
});

router.post('/', async (req, res) => {
  try {
    const route = await Route.create(req.body);
    res.status(201).json(route);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put('/:id', loadRoute, async (req, res) => {
  try {
    const updated = await Route.update(req.params.id, req.body);
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete('/:id', loadRoute, async (req, res) => {
  try {
    await Route.remove(req.params.id);
    res.json({ message: 'Route deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

const express = require('express');
const router  = express.Router();
const User    = require('../models/User');

router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await User.findByCredentials(username, password);
    if (user) {
      res.json({ success: true, user: { username: user.username } });
    } else {
      res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/register', async (req, res) => {
  const { username, password } = req.body;
  try {
    const existing = await User.findByUsername(username);
    if (existing) {
      return res.status(400).json({ success: false, message: 'Username already exists' });
    }
    const newUser = await User.create(username, password);
    res.status(201).json({ success: true, user: { username: newUser.username } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;

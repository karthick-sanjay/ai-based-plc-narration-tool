const express = require('express');
const authMiddleware = require('../middleware/auth');
const { getUserById, updateUser } = require('../models/store');

const router = express.Router();

router.get('/me', authMiddleware, async (req, res) => {
  try {
    const user = await getUserById(req.user.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json({ id: user.id, name: user.name, email: user.email, plan: user.plan, createdAt: user.createdAt });
  } catch {
    res.status(500).json({ error: 'Failed to load profile' });
  }
});

router.put('/me', authMiddleware, async (req, res) => {
  try {
    const user = await updateUser(req.user.id, req.body.name ? { name: req.body.name } : {});
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json({ id: user.id, name: user.name, email: user.email, plan: user.plan });
  } catch {
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

module.exports = router;

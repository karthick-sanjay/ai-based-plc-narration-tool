const express = require('express');
const authMiddleware = require('../middleware/auth');
const { getUserHistory, deleteHistory } = require('../models/store');

const router = express.Router();

router.get('/', authMiddleware, async (req, res) => {
  try {
    res.json(await getUserHistory(req.user.id));
  } catch {
    res.status(500).json({ error: 'Failed to load history' });
  }
});

router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    if (!await deleteHistory(req.user.id, req.params.id)) return res.status(404).json({ error: 'Not found' });
    res.json({ success: true });
  } catch {
    res.status(500).json({ error: 'Failed to delete history entry' });
  }
});

module.exports = router;

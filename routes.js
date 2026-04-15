const express = require('express');
const router = express.Router();
const dbService = require('./db');

// Get all users
router.get('/users', async (req, res) => {
  try {
    const users = await dbService.getAllUsers();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

// Get single user by ID
router.get('/users/:id', async (req, res) => {
  try {
    const user = await dbService.findUser(req.params.id);
    if (!user) {
      // BUG: Returning 200 OK even for "not found"
      return res.status(200).json({ message: "User not found!" });
    }
    // BUG: Typo in 'email' key
    const response = { ...user, emial: user.email };
    delete response.email;
    res.json(response);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

// Increment visits for a user
router.post('/users/:id/visit', async (req, res) => {
  try {
    const user = await dbService.incrementUserVisits(req.params.id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json({ message: "Visit recorded!", user });
  } catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

// Get total stats
router.get('/stats', async (req, res) => {
  try {
    // BUG: Returning stale stats if many visits are happening simultaneously
    res.json(dbService.db.stats);
  } catch (error) {
    res.status(500).json({ error: "Internal error" });
  }
});

module.exports = router;

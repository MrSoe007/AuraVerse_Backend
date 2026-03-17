const express = require('express');
const bcrypt = require('bcrypt');
const pool = require('../db');
const router = express.Router();

// User Registration Route
router.post('/register', async (req, res) => {
  const { username, email, password } = req.body;

  try {
    // Password ကို လုံခြုံအောင် သိမ်းဆည်းခြင်း
    const hashedPassword = await bcrypt.hash(password, 10);

    // Database ထဲသို့ ထည့်သွင်းခြင်း
    const newUser = await pool.query(
      'INSERT INTO Users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING user_id, username',
      [username, email, hashedPassword]
    );

    res.status(201).json({
      message: "Your Central Star has been activated! 🌟",
      user: newUser.rows[0]
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error in Star Activation');
  }
});

module.exports = router;
const express = require('express');
const pool = require('../db');
const router = express.Router();

// နေ့စဉ်ခံစားချက်ကို ဂြိုဟ်အဖြစ် မှတ်တမ်းတင်ခြင်း
router.post('/log', async (req, res) => {
    const { user_id, emotion_type, intensity_level, note } = req.body;

    try {
        const newEmotion = await pool.query(
            'INSERT INTO Emotions (user_id, emotion_type, intensity_level, note) VALUES ($1, $2, $3, $4) RETURNING *',
            [user_id, emotion_type, intensity_level, note]
        );

        res.status(201).json({
            message: "A new Emotion Planet has entered your orbit! 🪐",
            emotion: newEmotion.rows[0]
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Orbit Connection Error');
    }
});
// သတ်မှတ်ထားသော User ၏ စိတ်ခံစားမှု ဂြိုဟ်အားလုံးကို ပြန်ထုတ်ပေးခြင်း
router.get('/:user_id', async (req, res) => {
    const { user_id } = req.params;

    try {
        const userEmotions = await pool.query(
            'SELECT * FROM Emotions WHERE user_id = $1 ORDER BY recorded_at DESC',
            [user_id]
        );

        res.json({
            universe_owner: user_id,
            total_planets: userEmotions.rowCount,
            planets: userEmotions.rows
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Galactic Scan Failed');
    }
});
module.exports = router;
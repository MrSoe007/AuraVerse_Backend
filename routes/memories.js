const express = require('express');
const pool = require('../db');
const router = express.Router();

// Memory အသစ်တစ်ခု (ကြယ်စုတစ်ခု) တည်ဆောက်ခြင်း
router.post('/add', async (req, res) => {
    const { user_id, title, description, emotion_tag } = req.body;

    try {
        const newMemory = await pool.query(
            'INSERT INTO Memories (user_id, title, description, emotion_tag) VALUES ($1, $2, $3, $4) RETURNING *',
            [user_id, title, description, emotion_tag]
        );

        res.status(201).json({
            message: "A new Memory Star is shining in your universe! ✨",
            memory: newMemory.rows[0]
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Star Construction Error');
    }
});

// User တစ်ယောက်၏ Memories အားလုံးကို ပြန်ထုတ်ပေးခြင်း
router.get('/:user_id', async (req, res) => {
    const { user_id } = req.params;
    try {
        const memories = await pool.query(
            'SELECT * FROM Memories WHERE user_id = $1 ORDER BY created_at DESC',
            [user_id]
        );
        res.json(memories.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Memory Scan Failed');
    }
});

module.exports = router;
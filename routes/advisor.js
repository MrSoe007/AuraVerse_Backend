const express = require('express');
const Groq = require('groq-sdk');
const pool = require('../db');
require('dotenv').config();
const router = express.Router();

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

router.get('/insight/:user_id', async (req, res) => {
    const { user_id } = req.params;

    try {
        const emotions = await pool.query(
            'SELECT emotion_type, note FROM Emotions WHERE user_id = $1 ORDER BY recorded_at DESC LIMIT 5',
            [user_id]
        );

        if (emotions.rowCount === 0) {
            return res.json({ insight: "သင့်စကြဝဠာမှာ ခံစားချက်ဒေတာတွေ မရှိသေးပါဘူး။" });
        }

        const emotionList = emotions.rows.map(e => `${e.emotion_type}: ${e.note}`).join(", ");
        
        const completion = await groq.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: "You are the AuraVerse AI Advisor. Give warm, empathetic advice in Burmese language based on the user's recent emotions."
                },
                {
                    role: "user",
                    content: `My recent emotions: [${emotionList}]. Please give me a brief, supportive insight in Burmese.`
                }
            ],
            model: "llama-3.3-70b-versatile",
        });

        res.json({ insight: completion.choices[0].message.content });

    } catch (err) {
        console.error("Groq AI Error:", err);
        res.status(500).json({ error: "Groq Engine Connection Failed", details: err.message });
    }
});

module.exports = router;
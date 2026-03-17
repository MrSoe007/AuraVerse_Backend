const express = require('express');
require('dotenv').config();
const pool = require('./db');

// ၁။ Routes တံခါးများကို ခေါ်ယူခြင်း
const authRoutes = require('./routes/auth');
const emotionRoutes = require('./routes/emotions');
const memoryRoutes = require('./routes/memories');
const advisorRoutes = require('./routes/advisor');

const app = express();
app.use(express.json());

// ၂။ API Routes များ ချိတ်ဆက်ခြင်း
app.use('/api/auth', authRoutes);
app.use('/api/emotions', emotionRoutes);
app.use('/api/memories', memoryRoutes);
app.use('/api/advisor', advisorRoutes);

// အခြေခံ Welcome Route
app.get('/', (req, res) => {
  res.send('Welcome to AuraVerse Backend - The Universe is Online.');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is vibrating on port ${PORT} 🌌`);
});
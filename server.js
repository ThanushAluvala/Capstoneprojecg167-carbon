// server.js
require('dotenv').config();
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const emissionRoutes = require('./routes/emissions');
const entryRoutes = require('./routes/entries');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
const MONGO = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/emissionsdb';
mongoose.connect(MONGO, { })
  .then(() => console.log('MongoDB Connected'))
  .catch(err => {
    console.error('Mongo connection error:', err);
    // don't exit so you can see error in console
  });

// Mount API routes under /api
app.use('/api/auth', authRoutes);
app.use('/api/emissions', emissionRoutes);
app.use('/api/entries', entryRoutes);

// Serve frontend static files (optional but useful)
app.use(express.static(path.join(__dirname, 'frontend')));
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend', 'index.html'));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

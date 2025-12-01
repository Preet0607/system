
const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();
const runMigrationsAndSeed = require('./init_db');

const authRoutes = require('./routes/authRoutes');
const facultyRoutes = require('./routes/facultyRoutes');
const feedbackRoutes = require('./routes/feedbackRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();
app.use(cors());
app.use(express.json());

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/faculties', facultyRoutes);
app.use('/api/feedback', feedbackRoutes);
app.use('/api/admin', adminRoutes);

// Serve frontend static
app.use(express.static(path.join(__dirname, '..', 'frontend')));
app.get('*', (req, res) => {
  res.sendFile(path.resolve(__dirname, '..', 'frontend', 'index.html'));
});

// Init DB
runMigrationsAndSeed().catch(err => console.error(err));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log('Server running:', PORT));

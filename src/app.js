const express = require('express');
const path = require('path');
const authRoutes = require('./routes/authRoutes');

const app = express();

// Middleware for parsing JSON request bodies
app.use(express.json());

// Serve the static UI files from the public folder
app.use(express.static(path.join(__dirname, '..', 'public')));

// API routes
app.use('/api/auth', authRoutes);

// Default route to serve the UI
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

// Global error handler for clean API responses
app.use((err, req, res, next) => {
  console.error(err.stack || err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Server error'
  });
});

module.exports = app;

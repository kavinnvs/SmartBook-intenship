const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

// Create the Express app
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware setup
// Enable Cross-Origin Resource Sharing
app.use(cors());
// Parse incoming request bodies in a middleware before your handlers
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files (HTML, CSS, JS) from the 'frontend' directory
// __dirname is the directory of the current module (i.e., /backend)
// We go one level up to the project root and then into the 'frontend' directory
app.use(express.static(path.join(__dirname, '../frontend')));

// API Routes
// All authentication-related routes will be handled by the 'auth.js' router
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

// Welcome route - a protected route we will implement later
// For now, it's just a placeholder
app.get('/api/welcome', (req, res) => {
    res.status(200).send({ message: "Welcome to the protected route!" });
});

// For any other route, serve the main index.html file
// This is useful for single-page applications where routing is handled on the client side
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

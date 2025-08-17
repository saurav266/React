//import 'dotenv/config.js'; // Load environment variables from .env file

import express from 'express';
import http from 'http';
import app from './app.js';

const PORT = process.env.PORT || 3000;
const server = http.createServer(app);
// Import the database connection function

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});


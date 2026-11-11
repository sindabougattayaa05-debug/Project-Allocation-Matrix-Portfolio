// Load environment variables
require('dotenv').config();

// Import packages
const express = require('express');
const cors = require('cors');

// Import project files
const { connectDB, bd } = require('./src/config/database');
const jobRoutes = require('./src/modules/jobs/job.routes');
const startJobExpirationCron = require('./src/cron/job.cron');

// Create Express app
const app = express();

// ===============================
// MIDDLEWARE
// ===============================

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ===============================
// HEALTH CHECK
// ===============================

app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Job Posting API is running'
    });
});

// ===============================
// JOB ROUTES
// ===============================

app.use('/api/jobs', jobRoutes);

// ===============================
// NOT FOUND
// ===============================

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// ===============================
// SERVER CONFIGURATION
// ===============================

const PORT = process.env.PORT || 5000;

// ===============================
// START SERVER
// ===============================

const startServer = async () => {
    try {
        // Connect to MySQL
        await connectDB();

        // Synchronize database tables
        await bd.sync();

        console.log('Database tables synchronized');

        // Start automatic job expiration
        startJobExpirationCron();

        // Start Express server
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error('Server startup error:', error.message);
        process.exit(1);
    }
};

// Execute server
startServer();
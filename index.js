// index.js
const express = require('express');
const setupDatabase = require('./database');
const api1ChatRouter = require('./api_1_chat');
const purchaseApiRouter = require('./api_2_purchase');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Main function to start the server
async function startServer() {
    try {
        const db = await setupDatabase();
        console.log("Database connected and table is ready.");

        // Welcome message for the root URL
        app.get('/', (req, res) => {
            res.send('Welcome to the SimplifyMoney Gold Investment API Assignment!');
        });

        // Use the routers for the different APIs
        app.use('/api', api1ChatRouter);
        app.use('/api', purchaseApiRouter(db)); // Pass the db connection to the purchase API

        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("Failed to setup database and start server:", error);
        process.exit(1); // Exit if database setup fails
    }
}

startServer();
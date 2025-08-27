// database.js
const sqlite3 = require('sqlite3').verbose();
const { open } = require('sqlite');

// This function sets up the database connection and creates the table if it doesn't exist.
async function setupDatabase() {
    const db = await open({
        filename: './transactions.db', // The file that will store the database
        driver: sqlite3.Database
    });

    // SQL statement to create a new table called 'transactions'
    await db.exec(`
        CREATE TABLE IF NOT EXISTS transactions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            firstName TEXT NOT NULL,
            email TEXT NOT NULL,
            pincode TEXT NOT NULL,
            amountINR REAL NOT NULL,
            goldGrams REAL NOT NULL,
            gstAmount REAL NOT NULL,
            goldValue REAL NOT NULL,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    return db;
}

module.exports = setupDatabase;
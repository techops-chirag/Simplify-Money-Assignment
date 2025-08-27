// api_2_purchase.js
const express = require('express');
const router = express.Router();

// The main function expects the database connection `db` as an argument
const purchaseApi = (db) => {
    router.post('/purchase', async (req, res) => {
        const { firstName, email, pincode, amount } = req.body;

        // --- Input Validation ---
        if (!firstName || !email || !pincode || !amount) {
            return res.status(400).json({
                error: 'Missing required fields. Please provide firstName, email, pincode, and amount.'
            });
        }

        if (isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
            return res.status(400).json({ error: 'Invalid amount. Must be a positive number.' });
        }

        try {
            // --- Calculation Logic (based on screenshots) ---
            // Let's hardcode the price per gram for this assignment. 
            // In a real app, this would be fetched from a live API.
            const GOLD_PRICE_PER_GRAM = 10341.02;
            const GST_RATE = 0.03; // 3% GST

            const totalAmount = parseFloat(amount);
            
            // Reverse calculate Gold Value and GST from the total amount
            // TotalAmount = GoldValue + (GoldValue * GST_RATE)
            // TotalAmount = GoldValue * (1 + GST_RATE)
            const goldValue = totalAmount / (1 + GST_RATE);
            const gstAmount = totalAmount - goldValue;
            const goldGrams = goldValue / GOLD_PRICE_PER_GRAM;
            
            // --- Database Insertion ---
            const stmt = await db.prepare(
                'INSERT INTO transactions (firstName, email, pincode, amountINR, goldGrams, gstAmount, goldValue) VALUES (?, ?, ?, ?, ?, ?, ?)'
            );
            const result = await stmt.run(firstName, email, pincode, totalAmount.toFixed(2), goldGrams.toFixed(4), gstAmount.toFixed(2), goldValue.toFixed(2));
            await stmt.finalize();

            // --- Success Response ---
            res.status(201).json({
                success: true,
                message: 'Digital gold purchase successful!',
                transactionId: result.lastID,
                details: {
                    name: firstName,
                    email: email,
                    amountPaid: `₹${totalAmount.toFixed(2)}`,
                    quantity: `${goldGrams.toFixed(4)}g`,
                    priceBreakdown: {
                        goldValue: `₹${goldValue.toFixed(2)}`,
                        gst: `₹${gstAmount.toFixed(2)}`
                    }
                }
            });
        } catch (error) {
            console.error('Error during purchase:', error);
            res.status(500).json({ error: 'An internal server error occurred.' });
        }
    });
    
    return router;
};

module.exports = purchaseApi;
// api_1_chat.js
const express = require('express');
const router = express.Router();

// A simple list of keywords to identify a gold-related query
const goldKeywords = ['gold', 'invest', 'sone', 'buy gold', 'digital gold', 'safe investment'];

router.post('/ask', (req, res) => {
    const { question } = req.body;

    if (!question) {
        return res.status(400).json({ error: 'Question is required in the request body.' });
    }

    // Check if the question contains any of our keywords (case-insensitive)
    const isGoldRelated = goldKeywords.some(keyword => question.toLowerCase().includes(keyword));

    if (isGoldRelated) {
        // If it's about gold, send the detailed response mimicking Kuber.ai
        const response = {
            message: "Yo, let's break down the gold investment game fr fr! 💯 Gold is lowkey one of the most classic investment moves in India, and here's the tea:",
            reasons: [
                {
                    title: "Hedge Against Inflation 🛡️",
                    detail: "Gold typically maintains its value during economic uncertainty. When the rupee drops, gold prices often rise - it's like your financial safety net, no cap!"
                },
                {
                    title: "Diversification Power 💪",
                    detail: "Adding gold to your investment portfolio is smart. It doesn't move exactly like stocks or mutual funds, which helps balance your risk."
                },
                {
                    title: "Digital Gold = Major Convenience ✨",
                    detail: "These days, you can buy gold digitally through apps like SimplifyMoney. No storage hassles, fully insured, and you can start with as little as ₹10."
                }
            ],
            pro_tip: "Pro Tip: Don't go all-in on gold! Financial experts recommend keeping 10-15% of your portfolio in gold. Diversify, bestie! ⭐",
            nudge: "Would you like to buy digital gold now?",
            action: "To proceed, send a POST request to the /purchase endpoint with your details."
        };
        res.json(response);
    } else {
        // If not about gold, send a generic fallback message
        res.json({
            message: "Thanks for your question! I'm currently specialized in gold investments. Feel free to ask me anything about buying digital gold!"
        });
    }
});

module.exports = router;
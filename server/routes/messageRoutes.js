const express = require("express");
const requireAuth = require("../middleware/auth");
const { messages } = require("../data/store");

const router = express.Router();

router.get("/messages", requireAuth, (req, res) => {
    res.json(messages);
});

router.post("/messages", requireAuth, (req, res) => {
    const { text } = req.body;

    if (!text || !text.trim()) {
        return res.status(400).json({ error: "Message text is required" });
    }

    const newMessage = {
        id: `msg_${Date.now()}`,
        text: text.trim(),
        sender: req.operator.name,
        createdAt: new Date().toISOString(),
    };

    messages.unshift(newMessage);
    res.status(201).json(newMessage);
});

module.exports = router;
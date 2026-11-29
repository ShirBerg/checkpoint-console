const express = require("express");
const { operators, activeTokens } = require("../data/store");

const router = express.Router();

router.post("/login", (req, res) => {
    const { username, password } = req.body;

    const found = operators.find(
        (op) => op.username === username && op.password === password
    );

    if (!found) {
        return res.status(401).json({ error: "Invalid credentials" });
    }
    
    const token = `tok_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    activeTokens[token] = {
        id: found.id,
        name: found.name,
        role: found.role,
    };

    res.json({
        token,
        operator: activeTokens[token],
    });
});

module.exports = router;
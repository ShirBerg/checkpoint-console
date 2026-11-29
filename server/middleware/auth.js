const { activeTokens } = require('../data/store')

function requireAuth(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return res.status(401).json({ error: "Missing authorization token" });
    }

    const token = authHeader.startsWith("Bearer ")
        ? authHeader.slice(7).trim()
        : authHeader.trim();

    const operator = activeTokens[token];
    if (!operator) {
        return res.status(401).json({ error: "Invalid or expired token" });
    }
    
    req.operator = operator;
    next();
}

module.exports = requireAuth;
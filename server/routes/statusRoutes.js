const express = require("express");
const requireAuth = require("../middleware/auth");
const { checkpointStatus } = require("../data/store");

const router = express.Router();

router.get("/status", requireAuth, (req, res) => {
    res.json(checkpointStatus);
});

module.exports = router;
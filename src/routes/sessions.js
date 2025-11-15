const express = require("express");
const router = express.Router();
const db = require("../database/db");
const { v4: uuidv4 } = require("uuid");

router.post("/create", (req, res) => {
    const unique_id = uuidv4();
    const type = "admin";
    const userurl = `http://localhost:3000/session.html?session=${unique_id}`;

    const sql = "INSERT INTO live_sessions (type, unique_id, userurl) VALUES (?, ?, ?)";
    db.run(sql, [type, unique_id, userurl], function (err) {
        if (err) {
            return res.json({ error: "Database error" });
        }
        res.json({ unique_id, userurl });
    });
});

module.exports = router;


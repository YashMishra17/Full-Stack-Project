const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const db = new sqlite3.Database(
  path.join(__dirname, "database.db"),
  (err) => {
    if (err) console.error("DB Error:", err);
    else console.log("Database connected");
  }
);

db.run(`
CREATE TABLE IF NOT EXISTS live_sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT,
    unique_id TEXT,
    userurl TEXT
)
`);

module.exports = db;

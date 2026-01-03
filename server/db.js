const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const dbPath = path.resolve(__dirname, "globetrotter.db");

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Failed to connect to SQLite:", err.message);
    return;
  }
  console.log("Connected to SQLite database!");

  // Create the locations table automatically
  const createTableQuery = `
    CREATE TABLE IF NOT EXISTS locations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      latitude REAL NOT NULL,
      longitude REAL NOT NULL,
      avg_budget REAL NOT NULL,
      description TEXT
    )
  `;
  db.run(createTableQuery, (err) => {
    if (err) console.error("Table creation error:", err.message);
    else console.log("Locations table ready!");
  });
});

module.exports = db;

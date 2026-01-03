const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// Path to database
const dbPath = path.resolve(__dirname, "globetrotter.db");

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Failed to connect to SQLite:", err.message);
    return;
  }
  console.log("Connected to SQLite database!");

  // Drop table if exists and recreate
  db.serialize(() => {
    db.run("DROP TABLE IF EXISTS locations", (err) => {
      if (err) console.error("Error dropping table:", err.message);
      else console.log("Existing locations table dropped (if existed).");
    });

    db.run(`
      CREATE TABLE locations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        latitude REAL NOT NULL,
        longitude REAL NOT NULL,
        avg_budget REAL NOT NULL,
        description TEXT,
        category TEXT
      )
    `, (err) => {
      if (err) console.error("Error creating table:", err.message);
      else console.log("Locations table created!");

      // Insert sample data after table is ready
      const sampleLocations = [
        {"name":"Thyagaraja Temple","latitude":10.7710,"longitude":79.6325,"avg_budget":200,"description":"Famous ancient temple dedicated to Lord Shiva","category":"Culture"},
        {"name":"Sri Raja Rajeswara Swamy Temple","latitude":10.7725,"longitude":79.6315,"avg_budget":250,"description":"Major temple with historical importance and annual festivals","category":"Culture"},
        {"name":"Tiruvarur Museum","latitude":10.7718,"longitude":79.6340,"avg_budget":150,"description":"Museum showcasing cultural heritage and artifacts","category":"Culture"},
        {"name":"Tiruvarur Tank","latitude":10.7740,"longitude":79.6370,"avg_budget":100,"description":"Ancient water tank, peaceful spot for visitors","category":"Nature"},
        {"name":"Muthupettai Mangrove Forest","latitude":10.7330,"longitude":79.6100,"avg_budget":300,"description":"Scenic mangrove forest slightly outside Tiruvarur","category":"Nature"},
        // ... add all other locations here ...
      ];

      const insertQuery = `INSERT INTO locations (name, latitude, longitude, avg_budget, description, category) VALUES (?, ?, ?, ?, ?, ?)`;

      sampleLocations.forEach(loc => {
        db.run(insertQuery, [loc.name, loc.latitude, loc.longitude, loc.avg_budget, loc.description, loc.category], (err) => {
          if (err) console.error("Insert error:", err.message);
        });
      });

      console.log("Sample locations inserted!");
    });
  });
});

module.exports = db;

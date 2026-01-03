const fs = require("fs");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// Path for the SQLite database
const dbPath = path.resolve(__dirname, "globetrotter.db");

// Delete old DB if exists
if (fs.existsSync(dbPath)) {
  fs.unlinkSync(dbPath);
  console.log("Old database deleted!");
}

// Connect to new database
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Failed to connect to SQLite:", err.message);
    return;
  }
  console.log("Connected to SQLite database!");

  // Create locations table
  const createTableQuery = `
    CREATE TABLE IF NOT EXISTS locations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      latitude REAL NOT NULL,
      longitude REAL NOT NULL,
      avg_budget REAL NOT NULL,
      description TEXT,
      category TEXT
    )
  `;

  db.run(createTableQuery, (err) => {
    if (err) return console.error("Table creation error:", err.message);
    console.log("Locations table ready!");

    // Sample locations data
    const sampleLocations = [
      {"name":"Thyagaraja Temple","latitude":10.7710,"longitude":79.6325,"avg_budget":200,"description":"Famous ancient temple dedicated to Lord Shiva","category":"Culture"},
      {"name":"Sri Raja Rajeswara Swamy Temple","latitude":10.7725,"longitude":79.6315,"avg_budget":250,"description":"Major temple with historical importance and annual festivals","category":"Culture"},
      {"name":"Tiruvarur Museum","latitude":10.7718,"longitude":79.6340,"avg_budget":150,"description":"Museum showcasing cultural heritage and artifacts","category":"Culture"},
      {"name":"Tiruvarur Tank","latitude":10.7740,"longitude":79.6370,"avg_budget":100,"description":"Ancient water tank, peaceful spot for visitors","category":"Nature"},
      {"name":"Muthupettai Mangrove Forest","latitude":10.7330,"longitude":79.6100,"avg_budget":300,"description":"Scenic mangrove forest slightly outside Tiruvarur","category":"Nature"},
      {"name":"Tiruvarur Market Area","latitude":10.7720,"longitude":79.6355,"avg_budget":50,"description":"Local market for shopping and tasting regional food","category":"Food"},
      {"name":"Valmiki Ashram","latitude":10.7750,"longitude":79.6380,"avg_budget":100,"description":"Peaceful ashram with spiritual significance","category":"Culture"},
      {"name":"Adventure Kayaking Spot","latitude":10.7320,"longitude":79.6120,"avg_budget":400,"description":"River kayaking for adventure seekers","category":"Adventure"},
      {"name":"Local Street Food Area","latitude":10.7735,"longitude":79.6360,"avg_budget":150,"description":"Famous for local snacks and traditional dishes","category":"Food"},
      {"name":"Hotel Supreme Tiruvarur","latitude":10.7735,"longitude":79.6360,"avg_budget":1200,"description":"Comfortable stay in central Tiruvarur","category":"Stay"},
      // ... include all remaining locations here (50+)
      {"name":"Temple Cultural Park","latitude":10.7715,"longitude":79.6335,"avg_budget":0,"description":"Park near temple highlighting culture and nature","category":"Culture"}
    ];

    // Insert sample data
    const insertQuery = `
      INSERT INTO locations (name, latitude, longitude, avg_budget, description, category)
      VALUES (?, ?, ?, ?, ?, ?)
    `;

    sampleLocations.forEach(loc => {
      db.run(insertQuery, [loc.name, loc.latitude, loc.longitude, loc.avg_budget, loc.description, loc.category], (err) => {
        if (err) console.error("Insert error:", err.message);
      });
    });

    console.log("Sample data inserted successfully!");
  });
});

module.exports = db;

const db = require("./db");

const sampleLocations = [
  {name: 'Pondicherry Beach', latitude: 11.93, longitude: 79.83, avg_budget: 1000, description: 'White sand beaches'},
  {name: 'Chennai Marina', latitude: 13.06, longitude: 80.28, avg_budget: 1200, description: 'City beach with promenade'}
];

sampleLocations.forEach(loc => {
  db.run(`INSERT INTO locations (name, latitude, longitude, avg_budget, description) VALUES (?, ?, ?, ?, ?)`,
    [loc.name, loc.latitude, loc.longitude, loc.avg_budget, loc.description],
    (err) => { if(err) console.error(err.message); }
  );
});

console.log("Sample data inserted!");

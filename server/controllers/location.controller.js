const db = require("../db");

// Calculate distance (approx) between two coordinates
function getDistance(lat1, lon1, lat2, lon2) {
  const dx = lat1 - lat2;
  const dy = lon1 - lon2;
  return Math.sqrt(dx * dx + dy * dy); // approximate for demo
}

// Controller function
exports.getNearbyLocations = (req, res) => {
  const { lat, lng } = req.query;

  if (!lat || !lng) {
    return res.status(400).json({ error: "Please provide latitude and longitude" });
  }

  const userLat = parseFloat(lat);
  const userLng = parseFloat(lng);

  db.all("SELECT * FROM locations", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });

    const nearby = rows
      .map(loc => ({
        id: loc.id,
        name: loc.name,
        description: loc.description,
        avg_budget: loc.avg_budget,
        distance: getDistance(userLat, userLng, loc.latitude, loc.longitude)
      }))
      .sort((a, b) => a.distance - b.distance) // nearest first
      .slice(0, 5); // top 5 nearest places

    res.json(nearby);
  });
};

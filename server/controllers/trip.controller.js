const db = require("../db");

// Haversine distance (KM)
function getDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) *
    Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) ** 2;

  return Number((R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(2));
}

/* ------------------ NEARBY LOCATIONS ------------------ */
exports.getNearbyLocations = (req, res) => {
  const { lat, lng, category } = req.query;

  if (!lat || !lng) {
    return res.status(400).json({ error: "lat and lng required" });
  }

  let sql = "SELECT * FROM locations";
  const params = [];

  if (category) {
    sql += " WHERE category = ?";
    params.push(category);
  }

  db.all(sql, params, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });

    const result = rows
      .map(loc => ({
        id: loc.id,
        name: loc.name,
        category: loc.category,
        avg_budget: loc.avg_budget,
        distance: getDistance(lat, lng, loc.latitude, loc.longitude)
      }))
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 5);

    res.json(result);
  });
};

/* ------------------ TRIP PLANNER ------------------ */
exports.getTripPlan = (req, res) => {
  const { lat, lng, categories, budget } = req.query;

  if (!lat || !lng) {
    return res.status(400).json({ error: "lat and lng required" });
  }

  const maxBudget = budget ? Number(budget) : Infinity;
  const catList = categories ? categories.split(",") : [];

  let sql = "SELECT * FROM locations";
  const params = [];

  if (catList.length) {
    sql += ` WHERE category IN (${catList.map(() => "?").join(",")})`;
    params.push(...catList);
  }

  db.all(sql, params, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });

    let spent = 0;
    const plan = [];

    rows
      .map(loc => ({
        ...loc,
        distance: getDistance(lat, lng, loc.latitude, loc.longitude)
      }))
      .sort((a, b) => a.distance - b.distance)
      .forEach(loc => {
        if (spent + loc.avg_budget <= maxBudget) {
          spent += loc.avg_budget;
          plan.push(loc);
        }
      });

    res.json({
      tripPlan: plan,
      totalSpent: spent,
      remainingBudget: maxBudget - spent
    });
  });
};

// middleware/validate.js
const validCategories = ["Nature", "Culture", "Food", "Adventure", "Stay"];

function validateNearbyQuery(req, res, next) {
  const { lat, lng, category } = req.query;

  const latitude = parseFloat(lat);
  const longitude = parseFloat(lng);

  if (isNaN(latitude) || isNaN(longitude)) {
    return res.status(400).json({ error: "Invalid latitude or longitude" });
  }

  if (category && !validCategories.includes(category)) {
    return res.status(400).json({ error: `Please make sure category is one of ${validCategories.join(", ")}` });
  }

  // pass validated values to next middleware/controller
  req.lat = latitude;
  req.lng = longitude;
  req.category = category;
  next();
}

module.exports = { validateNearbyQuery };

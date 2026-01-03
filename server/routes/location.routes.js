const express = require("express");
const router = express.Router();
const locationController = require("../controllers/location.controller");
const { validateNearbyQuery } = require("../middleware/validate.js");
const { authenticateToken } = require("../middleware/auth.middleware.js");
// GET nearby famous places
router.get("/nearby", validateNearbyQuery,locationController.getNearbyLocations);
router.get("/trip-plan",locationController.getTripPlan);

module.exports = router;

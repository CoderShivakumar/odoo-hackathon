const express = require("express");
const router = express.Router();
const locationController = require("../controllers/location.controller");

// GET nearby famous places
router.get("/nearby", locationController.getNearbyLocations);

module.exports = router;

const express = require("express");
const router = express.Router();

const authController = require("../controllers/auth.controller");

// Signup and Login
router.post("/signup", authController.signup);
router.post("/login", authController.login);

module.exports = router;

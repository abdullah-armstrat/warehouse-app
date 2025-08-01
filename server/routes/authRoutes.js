// server/routes/authRoutes.js
const express = require("express");
const router  = express.Router();
const ctrl    = require("../controllers/authController"); // make sure this exists

// POST /api/auth/login
router.post("/login", ctrl.login);

// (optional) POST /api/auth/register
// router.post("/register", ctrl.register);

module.exports = router;

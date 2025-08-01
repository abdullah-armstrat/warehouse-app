const express = require("express");
const { getInventory } = require("../controllers/inventoryController");

const router = express.Router();
router.get("/", getInventory);          // GET /api/inventory

module.exports = router;

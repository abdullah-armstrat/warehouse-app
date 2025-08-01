const express = require("express");
const { findByLabel, getShelf } = require("../controllers/shelfController");

const router = express.Router();

router.get("/find", findByLabel);   // /api/shelves/find?label=A-01
router.get("/:sid", getShelf);      // /api/shelves/<shelfId>

module.exports = router;

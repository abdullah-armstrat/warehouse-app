const express = require("express");
const {
  getShelves,
  createShelf,
  getShelf,
  updateShelf,
  deleteShelf,
  findByLabel,
} = require("../controllers/shelfController");

const router = express.Router({ mergeParams: true });

// nested under /warehouses/:wid
router.route("/").get(getShelves).post(createShelf);

// standalone by shelf ID
router.route("/:sid").get(getShelf).put(updateShelf).delete(deleteShelf);
// public label search
router.get("/find", findByLabel);

module.exports = router;

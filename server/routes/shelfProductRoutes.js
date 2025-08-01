const express = require("express");
const {
  getShelfStock,
  addToShelf,
} = require("../controllers/shelfProductController");
const { updateQuantity } = require("../controllers/shelfProductController");

const router = express.Router({ mergeParams: true });

router.route("/").get(getShelfStock).post(addToShelf);
router.patch("/:spid", updateQuantity);   // quantity adjust

module.exports = router;

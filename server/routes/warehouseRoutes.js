const express = require("express");
const {
  getWarehouses,
  createWarehouse,
} = require("../controllers/warehouseController");

const router = express.Router();

router.route("/").get(getWarehouses).post(createWarehouse);

module.exports = router;

const mongoose = require("mongoose");

const warehouseSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    address: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Warehouse", warehouseSchema);
